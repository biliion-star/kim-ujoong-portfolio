"""Restore published media once, checking each file against its export hash."""
import hashlib
import json
import urllib.request
from pathlib import Path

root = Path(__file__).resolve().parent.parent
manifest = json.loads((root / "asset-manifest.json").read_text())
for entry in manifest:
    relative = Path(entry["path"])
    if relative.is_absolute() or ".." in relative.parts or relative.parts[0] != "assets":
        raise ValueError("Invalid media path")
    target = root / relative
    if target.exists():
        continue
    request = urllib.request.Request(entry["url"], headers={"User-Agent": "Portfolio-Publisher"})
    with urllib.request.urlopen(request, timeout=90) as response:
        data = response.read()
    if hashlib.sha256(data).hexdigest() != entry["sha256"]:
        raise ValueError(f"Media integrity check failed: {relative}")
    target.parent.mkdir(parents=True, exist_ok=True)
    target.write_bytes(data)
    print(f"Restored {relative}")
