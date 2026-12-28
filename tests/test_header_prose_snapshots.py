"""End-to-end replay and negative controls for the specification archive."""

import json
from pathlib import Path
import subprocess
import sys
import tempfile
import unittest


CHECKER = Path(__file__).resolve().parents[1] / "scripts/check-header-prose-snapshots.py"
MANIFEST = Path("resources/snapshots/header-prose/1/manifest.json")


class SnapshotReplay(unittest.TestCase):
    def run_checker(self, option, directory, *, failure=None):
        result = subprocess.run(
            [sys.executable, str(CHECKER), option, str(directory)],
            cwd=directory.parent, text=True, capture_output=True, check=False,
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
            self.assertEqual((len(base), len(new)), (57, 9))
            self.assertEqual(
                {p.relative_to(output) for p in output.rglob("*") if p.is_file()},
                {MANIFEST} | {Path(item["path"]) for item in (base | new).values()},
            )
            for name in (MANIFEST, base["events"]["path"], new["selection"]["path"],
                         new["list-schema-03"]["path"], new["string-defaults-03"]["path"]):
                with self.subTest(name=name):
                    path = output / name
                    original = path.read_bytes()
                    try:
                        # Syntactically insignificant differences still break an exact pin.
                        path.write_bytes(original + b" ")
                        self.run_checker("--verify-export", output, failure=name)
                    finally:
                        path.write_bytes(original)
            self.run_checker("--verify-export", output)


if __name__ == "__main__":
    unittest.main()
