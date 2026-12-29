"""End-to-end replay and negative controls for the specification archive."""

import importlib.util
import json
import os
from pathlib import Path
import subprocess
import sys
import tempfile
import unittest
from unittest.mock import patch


CHECKER = Path(__file__).resolve().parents[1] / "scripts/check-header-prose-snapshots.py"
MANIFEST = Path("resources/snapshots/header-prose/1/manifest.json")


class SnapshotReplay(unittest.TestCase):
    def run_checker(self, option, directory, *, failure=None):
        result = subprocess.run(
            [sys.executable, str(CHECKER), option, str(directory)],
            cwd=directory.parent, text=True, capture_output=True, check=False, timeout=60,
        )
        if failure is None:
            self.assertEqual(result.returncode, 0, result.stderr)
        else:
            self.assertNotEqual(result.returncode, 0)
            self.assertIn(str(failure), result.stderr)

    def test_export_and_reject_changed_inputs(self):
        with tempfile.TemporaryDirectory() as scratch:
            output = Path(scratch) / "capture"
            self.run_checker("--export", output)
            self.run_checker("--verify-export", output)
            data = json.loads((output / MANIFEST).read_bytes())
            base = data["base_inputs"]
            new = data["snapshot_inputs"]
            self.assertEqual((len(base), len(new)), (58, 9))
            self.assertEqual(
                {p.relative_to(output) for p in output.rglob("*") if p.is_file()},
                {MANIFEST} | {Path(item["path"]) for item in (base | new).values()},
            )
            clauses = data["targets"]["aeos"]["clauses"]
            self.assertEqual(clauses["aeos-presence"], ["eligible-parents", "selector-expansion-order"])
            self.assertEqual(clauses["resolve"], ["ordering"])
            for name in (MANIFEST, base["events"]["path"], base["aeos-presence"]["path"],
                         new["selection"]["path"],
                         new["list-schema-03"]["path"], new["string-defaults-03"]["path"]):
                with self.subTest(name=name):
                    path = output / name
                    original = path.read_bytes()
                    try:
                        # Reject equal-length changes by hash and oversized files by length.
                        path.write_bytes(original[:-1] + b" ")
                        self.run_checker("--verify-export", output, failure=name)
                        path.write_bytes(original + b" ")
                        self.run_checker("--verify-export", output, failure=name)
                    finally:
                        path.write_bytes(original)
            self.run_checker("--verify-export", output)

    def test_reject_oversize_before_loading_bytes(self):
        spec = importlib.util.spec_from_file_location("snapshots", CHECKER)
        checker = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(checker)
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            item = root / "input"
            item.write_bytes(b"x" * 4096)
            with patch.object(Path, "open", side_effect=AssertionError("unexpected read")):
                with self.assertRaisesRegex(ValueError, "expected 8 bytes"):
                    checker.read_input(root, item.name, 8)
            self.assertEqual(checker.read_input(root, item.name, 4096), item.read_bytes())

    @unittest.skipUnless(os.name == "posix", "requires symlinks and FIFOs")
    def test_offline_capture_requires_regular_files(self):
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            output = root / "archive"
            self.run_checker("--export", output)
            original = output / MANIFEST
            moved = root / "external.json"
            original.rename(moved)
            original.symlink_to(moved)
            self.run_checker("--verify-export", output, failure=MANIFEST)
            original.unlink()
            os.mkfifo(original)
            self.run_checker("--verify-export", output, failure=MANIFEST)
            original.unlink()
            moved.rename(original)
            (output / "sources").rename(root / "sources")
            (output / "sources").symlink_to(root / "sources", target_is_directory=True)
            self.run_checker("--verify-export", output, failure="linked input")


if __name__ == "__main__":
    unittest.main()
