"""Build a reproducible extension-only ZIP from the project root."""
import hashlib
import json
from pathlib import Path
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo

manifest = json.loads(Path("manifest.json").read_text(encoding="utf-8"))
version = manifest.get("version_name", manifest["version"])
output = Path("dist") / f"Feedly-Floating-Navigation-v{version}.zip"
output.parent.mkdir(exist_ok=True)
assets = ["manifest.json", "popup.html", "popup.js", "popup.css"]
assets.extend(manifest["icons"].values())
for script in manifest["content_scripts"]:
    assets.extend(script["js"] + script["css"])
assets.extend(p.as_posix() for p in Path("_locales").glob("*/messages.json"))
with ZipFile(output, "w") as archive:
    for name in sorted(set(assets)):
        content = Path(name).read_bytes()
        if not name.endswith(".png"):
            content = content.replace(b"\r\n", b"\n")
        info = ZipInfo(name)
        info.external_attr = 0o100644 << 16
        archive.writestr(info, content, compress_type=ZIP_DEFLATED)
with ZipFile(output) as archive:
    assert archive.testzip() is None
    assert set(archive.namelist()) == set(assets)
print(hashlib.sha256(output.read_bytes()).hexdigest(), output)
