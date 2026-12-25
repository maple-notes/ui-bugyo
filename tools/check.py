"""Run the local distribution checks. No downloads, uploads or Git operations."""
import argparse
import hashlib
import io
from pathlib import Path
import re
import subprocess
import sys
import zipfile

ROOT = Path(__file__).resolve().parents[1]
COMMANDS = "jimi kaizen konmari moriawase omakase teyandee ofuregaki oshinagaki".split()
NAMES = {"ui-bugyo", *("ui-bugyo-" + cmd for cmd in COMMANDS)}


def require(ok, message):
    if not ok:
        raise SystemExit(message)


def source(path):
    p = ROOT / path
    require(p.is_file() and p.resolve() == p and ROOT in p.parents, f"Invalid file: {path}")
    return p.read_bytes()


def check_files():
    paths = source("tools/package-files.txt").decode().splitlines()
    require(len(set(paths)) == len(paths), "Repeated package path")
    for name in paths:
        require(name in ("GUIDE.md", "LICENSE") or
                (name.startswith("skills/") and all(part and not part.startswith(".")
                                                  for part in name.split("/"))),
                f"Unexpected package path: {name}")
    payload = {p: source(p) for p in paths}
    folders = {p.name for p in (ROOT / "skills").iterdir() if p.is_dir()}
    require(folders == NAMES, "Expected the main skill and eight command skills")
    files = {p.relative_to(ROOT).as_posix() for p in (ROOT / "skills").rglob("*")
             if p.name != ".DS_Store" and (p.is_file() or p.is_symlink())}
    expected = set(payload) - {"GUIDE.md", "LICENSE"}
    require(files == expected, f"Review extra or missing files: {sorted(files ^ expected)}")
    require(payload["LICENSE"].startswith(b"MIT License\n"), "Missing MIT license")
    require(b"SIL OPEN FONT LICENSE" in payload["skills/ui-bugyo/assets/fonts/OFL.txt"].upper(),
            "Missing font license")
    notice = payload["skills/ui-bugyo/references/W3C-NOTICE.txt"]
    notice_text = notice.decode()
    require("Copyright © 2020 World Wide Web Consortium" in notice_text and
            "This software or document includes material copied from or derived from Requirements for Japanese Text Layout" in notice_text and
            "W3C software and document short notice" in notice_text and
            "Copyright © 2026 World Wide Web Consortium" not in notice_text,
            "Check JLReq attribution and W3C license notice")
    for name in sorted(NAMES):
        base = f"skills/{name}/"
        doc = payload[base + "SKILL.md"].decode()
        header = doc.split("---", 2)[1].splitlines()
        expected_license_lines = [] if name == "ui-bugyo" else ["license: MIT"]
        license_lines = [line for line in header if line.startswith("license:")]
        require(f"name: {name}" in header and license_lines == expected_license_lines and
                any(line.startswith("description: ") and line[13:].strip() for line in header),
                f"Check metadata: {name}")
        require(payload[base + "LICENSE"] == payload["LICENSE"], f"License mismatch: {name}")
        meta = payload[base + "agents/openai.yaml"].decode()
        require(f'default_prompt: "${name} ' in meta, f"Prompt mismatch: {name}")
        require(("allow_implicit_invocation: false" in meta) == (name != "ui-bugyo"),
                f"Check invocation: {name}")
        if name != "ui-bugyo":
            cmd = name[len("ui-bugyo-"):]
            require("../ui-bugyo/references/" + cmd + ".md" in doc, f"Missing instructions: {name}")
        for guide in ("README.md", "GUIDE.md"):
            require(("$" + name + " ") in source(guide).decode() or
                    ("$" + name + "`") in source(guide).decode(), f"Missing {name} in {guide}")
    for path in [*payload, "README.md", "CHANGELOG.md", "CONTRIBUTING.md"]:
        if Path(path).suffix not in (".md", ".html", ".css"):
            continue
        text = source(path).decode()
        for ref in re.findall(r'\]\(([^)]+)\)|(?:src|href)="([^"]+)"|url\("([^"]+)"\)', text):
            link = next(v for v in ref if v)
            if link.startswith(("https://", "data:image/")):
                continue
            target, _, fragment = link.partition("#")
            file = (ROOT / path).parent / target if target else ROOT / path
            file = file.resolve()
            require(ROOT in file.parents and file.is_file(), f"Broken link: {path} -> {link}")
            if path in payload:
                require(file.relative_to(ROOT).as_posix() in payload, f"Link outside ZIP: {link}")
            if fragment and file.suffix == ".md":
                headings = re.findall(r"^#+ (.*)$", file.read_text(encoding="utf-8"), re.M)
                require(fragment in [h.lower().replace(".", "").replace(" ", "-") for h in headings],
                        f"Unknown section: {link}")
    return payload


def archive(payload):
    entries = {"ui-bugyo/" + ("README.md" if p == "GUIDE.md" else p): data
               for p, data in payload.items()}
    buf = io.BytesIO()
    with zipfile.ZipFile(buf, "w") as z:
        # Match the release builder's path ordering, including ui-bugyo before ui-bugyo-jimi.
        for name in sorted(entries, key=lambda path: path.split("/")):
            info = zipfile.ZipInfo(name)
            info.create_system = 3
            info.external_attr = 0o100644 << 16
            z.writestr(info, entries[name], compress_type=zipfile.ZIP_DEFLATED)
    with zipfile.ZipFile(buf) as z:
        require(z.testzip() is None and len(z.namelist()) == len(entries), "Invalid ZIP")
        for name, data in entries.items():
            require(z.read(name) == data, f"ZIP mismatch: {name}")
    return buf.getvalue()


def build(payload):
    version = source("VERSION").decode().strip()
    require(re.fullmatch(r"[0-9]+\.[0-9]+\.[0-9]+(?:-rc\.[0-9]+)?", version), "Invalid VERSION")
    raw = archive(payload)
    name = f"ui-bugyo-{version}.zip"
    checksum = hashlib.sha256(raw).hexdigest() + "  " + name + "\n"
    dest = ROOT / "dist" / version
    require(dest.resolve() == dest, "Unsafe output directory")
    dest.mkdir(parents=True, exist_ok=True)
    outputs = {dest / name: raw, dest / "SHA256SUMS": checksum.encode()}
    for path, data in outputs.items():
        require(not path.is_symlink() and (not path.exists() or path.read_bytes() == data),
                f"Refusing to overwrite a different file: {path.name}. Review VERSION.")
    for path, data in outputs.items():
        if not path.exists():
            with path.open("xb") as stream:
                stream.write(data)
    print(checksum.strip())


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--build", action="store_true")
    args = parser.parse_args()
    payload = check_files()
    subprocess.run([sys.executable, "-B", str(ROOT / "tools/test_protected.py"),
                    str(ROOT / "skills/ui-bugyo/scripts/check_protected.py")], check=True)
    print(f"{len(NAMES)} skills, {len(payload)} package files")
    if args.build:
        build(payload)
