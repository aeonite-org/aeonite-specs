"""Verify the successor scope registry and materialise its complete specification inputs."""
import argparse
from hashlib import sha256
import json
from pathlib import Path
import runpy
import subprocess

BASE = runpy.run_path(str(Path(__file__).with_name("check-header-prose-snapshots.py")))
ROOT = BASE["ROOT"]
FOLDER = Path("resources/conformance/v1")
require = BASE["require"]
PIN = "24f39689eeb9273fcfad0dd51222428dbbeaee7055fb36e76db3e199625a4476"


def unique_object(pairs):
    result = dict(pairs)
    require(len(result) == len(pairs), "duplicate key in conformance status")
    return result


def verify(archive=None):
    # The parent export includes a native manifest path. Registry names always use '/'.
    files = {Path(name).as_posix(): data for name, data in BASE["verify"](archive).items()}
    root = archive or ROOT

    def read(path):
        source = root / path
        size = source.stat().st_size
        require(size <= 1024 * 1024, f"oversized {path}")
        data = BASE["read_input"](root, path, size)
        files[path.as_posix()] = data
        return data

    def check(ref):
        data = files[ref["path"]]
        require(sha256(data).hexdigest() == ref["sha256"], f"changed {ref['path']}")
        return data

    status = json.loads(read(FOLDER / "status.json"), object_pairs_hook=unique_object)
    require(isinstance(status, dict) and status.get("publish") is False,
            "conformance status requires a false publish flag")
    require(status == {"lifecycle": "proposal", "stability": "frozen", "publish": False,
                       "manifest": {"path": (FOLDER / "manifest.json").as_posix(), "sha256": PIN}},
            "unexpected conformance status or manifest")
    read(FOLDER / "manifest.json")
    manifest = json.loads(check(status["manifest"]))
    for name in ("contract.aeon", "scopes.aeon"):
        read(FOLDER / name)
    for ref in manifest["contracts"]:
        check(ref)
    base = json.loads(check(manifest["inherits"]))
    require(base["targets"].keys() == manifest["targets"].keys(), "wrong successor set")
    for lane, target in manifest["targets"].items():
        require(target["inherits"] == base["targets"][lane]["spec_snapshot_id"],
                f"incorrect {lane} inheritance")
    return files


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    modes = parser.add_mutually_exclusive_group()
    modes.add_argument("--export", type=Path, help="Create a verified portable directory")
    modes.add_argument("--verify-export", type=Path, help="Verify an export without Git")
    args = parser.parse_args()
    try:
        files = verify(args.verify_export)
        if args.export:
            args.export.mkdir()
            for name, data in files.items():
                out = args.export / name
                out.parent.mkdir(parents=True, exist_ok=True)
                out.write_bytes(data)
    except (OSError, ValueError, KeyError, subprocess.CalledProcessError) as error:
        parser.error(str(error))
    print(f"Verified 23 successor markers and {len(files)} files.")


if __name__ == "__main__":
    main()
