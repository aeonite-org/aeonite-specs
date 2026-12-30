"""Negative controls for content identity and the portable paired export."""
import json
from pathlib import Path
import runpy
import tempfile
import unittest


class VerifiedExport(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.checker = runpy.run_path(str(Path(__file__).resolve().parents[1] /
                                         "scripts/check-conformance.py"))
        cls.files = cls.checker["verify"]()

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
            altered = json.loads(status.read_bytes())
            altered["lifecycle"] = "published"
            status.write_text(json.dumps(altered))
            with self.assertRaisesRegex(ValueError, "status"):
                self.checker["verify"](root)


if __name__ == "__main__":
    unittest.main()
