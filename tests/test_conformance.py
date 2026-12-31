"""Negative controls for content identity and the portable paired export."""
import json
from pathlib import Path
import runpy
import subprocess
import tempfile
import unittest


class VerifiedExport(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.checker = runpy.run_path(str(Path(__file__).resolve().parents[1] /
                                         "scripts/check-conformance.py"))
        cls.files = cls.checker["verify"]()

    def test_portable_registry_names_and_checkout(self):
        root = self.checker["ROOT"]
        for name in self.files:
            self.assertNotIn("\\", name)
            if name.startswith("resources/conformance/v1/"):
                with self.subTest(name=name):
                    attr = subprocess.check_output(
                        ["git", "check-attr", "text", "--", name], cwd=root, text=True)
                    self.assertEqual(attr.strip(), f"{name}: text: unset")

    def test_missing_or_rewritten_contract(self):
        with tempfile.TemporaryDirectory() as work:
            root = Path(work)
            for name, data in self.files.items():
                p = root / name
                p.parent.mkdir(parents=True, exist_ok=True)
                p.write_bytes(data)
            self.assertEqual(self.files, self.checker["verify"](root))
            folder = root / "resources/conformance/v1"
            for name in ["contract.aeon", "scopes.aeon", "manifest.json"]:
                with self.subTest(name=name):
                    path = folder / name
                    content = path.read_bytes()
                    path.write_bytes(content + b" ")
                    with self.assertRaises(ValueError):
                        self.checker["verify"](root)
                    path.write_bytes(content)

            status = folder / "status.json"
            original = json.loads(status.read_bytes())
            for invalid in (json.dumps(dict(original, lifecycle="published")),
                            json.dumps(dict(original, publish=0)),
                            '{"lifecycle":"published",' + json.dumps(original)[1:],
                            json.dumps(original).replace('"path":', r'"p\u0061th":"other","path":')):
                with self.subTest(invalid=invalid):
                    status.write_text(invalid, encoding="utf-8")
                    with self.assertRaisesRegex(ValueError, "status"):
                        self.checker["verify"](root)


if __name__ == "__main__":
    unittest.main()
