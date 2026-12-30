"""Verify or export the coordinated specification inputs without consulting live sources."""

import argparse
import hashlib
import json
import re
import stat
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
MANIFEST = Path("resources/snapshots/header-prose/1/manifest.json")
MANIFEST_SHA256 = "2f26e6437eaf04d4a78d779d0b695fe34b1c3d6daad1a6dca4ceffb0f1b901b2"
MANIFEST_BYTES = 39503
# The namespace terminology revision edits these live documents and their
# grammar source hashes. Replay the original selection from its Git tree.
SELECTION_REVISION = "871d3c12415a345681ea02673cd4c35046efc2a9"
HISTORICAL_INPUTS = {"structure", "events", "references", "grammar"}


def require(condition, message):
    if not condition:
        raise ValueError(message)


def checked(data, expected, name):
    actual = hashlib.sha256(data).hexdigest()
    require(actual == expected, f"{name}: expected {expected}, got {actual}")
    return data


def blob(revision, path):
    return subprocess.check_output(
        ["git", "--no-replace-objects", "cat-file", "blob", f"{revision}:{path}"],
        cwd=ROOT,
    )


def read_input(root, relative, expected_size):
    # A portable capture must carry the bytes itself. Check every component
    # below the selected root, including directories shared by many inputs.
    path = root
    for part in Path(relative).parts:
        path /= part
        info = path.lstat()
        require(not stat.S_ISLNK(info.st_mode) and not path.is_junction(),
                f"{relative}: linked input")
    require(stat.S_ISREG(info.st_mode), f"{relative}: expected a regular file")
    require(info.st_size == expected_size, f"{relative}: expected {expected_size} bytes")
    with path.open("rb") as stream:
        # Bound the read even if the file grows after the metadata check.
        data = stream.read(expected_size + 1)
    require(len(data) == expected_size, f"{relative}: input changed during read")
    return data


def verify(archive):
    # Authenticate the complete index before using any of its paths or Git names.
    root = archive or ROOT
    raw = checked(read_input(root, MANIFEST, MANIFEST_BYTES), MANIFEST_SHA256, MANIFEST)
    manifest = json.loads(raw)
    base = manifest["base_inputs"]
    captures = manifest["snapshot_inputs"]
    inputs = base | captures
    files = {str(MANIFEST): raw}
    anchors = {}
    for key, item in inputs.items():
        path = item["path"]
        if not archive and "base_sha256" in item:
            checked(blob(manifest["base_specification_revision"], path), item["base_sha256"], path)
        if not archive and key in HISTORICAL_INPUTS:
            data = blob(SELECTION_REVISION, path)
            require(len(data) == item["bytes"], f"{path}: inconsistent snapshot size")
        elif archive or key in captures or "base_sha256" in item:
            data = read_input(root, path, item["bytes"])
        else:
            data = blob(manifest["base_specification_revision"], path)
            require(len(data) == item["bytes"], f"{path}: inconsistent input size")
        files[path] = checked(data, item["sha256"], path)
        if "id" in item:
            text = data.decode("utf-8")
            for field in ("id", "lifecycle", "normativity", "publish"):
                declaration = re.search(rf"^{field}:\w+ = (.+)$", text, re.M)
                require(declaration and json.loads(declaration[1]) == item[field],
                        f"{path}: {field} differs from the captured envelope")
            anchors[key] = re.findall(r"^  #+ .*?\[# ([^\]]+)\]$", text, re.M)

    def clause(key, name):
        require(anchors[key].count(name) == 1, f"Missing or ambiguous {key}#{name}")

    clause("selection", manifest["shared_clause"])
    used = {"selection"}
    ids = set()
    for lane, target in manifest["targets"].items():
        current = target["spec_snapshot_id"]
        require(current not in ids, f"Duplicate marker {current}")
        ids.add(current)
        require(target["selection_clause"] == lane, f"Wrong selection for {lane}")
        clause("selection", lane)
        for key, names in target["clauses"].items():
            for name in names:
                clause(key, name)
        used.update(target["clauses"])
        used.update(target["supporting_inputs"])
    require(used == set(inputs), "Unbound input or unknown dependency")
    require(len(ids) == 23, "Incomplete header and prose selection")

    def artifact(key):
        return files[inputs[key]["path"]]

    grammar = json.loads(artifact("grammar"))
    checked(artifact("abnf"), grammar["grammar_sha256"], "ABNF")
    for entry in grammar["sources"].values():
        if "path" in entry:
            checked(files[entry["path"]], entry["sha256"], entry["path"])
    registry = json.loads(artifact("registry"))["contracts"]
    for key in ("gp", "gp-schema"):
        item = inputs[key]
        matches = [r for r in registry if "resources/contracts/v1/" + r["path"] == item["path"]]
        require(len(matches) == 1 and matches[0]["status"] == "active", item["path"])
        checked(artifact(key), matches[0]["sha256"], item["path"])

    # The List contract and the carrier vocabulary independently select S2.
    # A later source tree with similar filenames is insufficient evidence.
    if not archive:
        inherited = "cb24ff6c8985b2b9a4d81411fb0cbb191bbbaaa3"
        for key in ("events", "structure", "types", "references", "nodes",
                    "address-literals", "string-01"):
            item = base[key]
            checked(blob(inherited, item["path"]), item.get("base_sha256", item["sha256"]), item["path"])
    for key, item in captures.items():
        if "derived_from" not in item:
            continue
        original = artifact(item["derived_from"])
        if key.endswith("-schema-03"):
            old, new = json.loads(original), json.loads(artifact(key))
            for label in ("$id", "title", "description"):
                old.pop(label, None)
                new.pop(label, None)
            require(old == new, f"{key}: schema changed beyond identification")
        elif key.endswith("-defaults-03"):
            require(original == artifact(key), f"{key}: defaults changed")
    return files


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    mode = parser.add_mutually_exclusive_group()
    mode.add_argument("--export", type=Path, help="Write verified inputs into a new directory")
    mode.add_argument("--verify-export", type=Path, help="Verify a materialized set without Git")
    args = parser.parse_args()
    try:
        files = verify(args.verify_export)
        if args.export:
            args.export.mkdir()
            for path, data in files.items():
                destination = args.export / path
                destination.parent.mkdir(parents=True, exist_ok=True)
                destination.write_bytes(data)
    except (OSError, subprocess.CalledProcessError, ValueError, KeyError) as exc:
        parser.error(str(exc))
    print(f"Verified 23 specification markers and {len(files) - 1} input files.")


if __name__ == "__main__":
    main()
