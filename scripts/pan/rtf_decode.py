"""一次性工具：把 WPS 存的 RTF 军理题库解码成纯文本，便于查重。"""

import re
from pathlib import Path

SRC = Path("data/downloads/dedup-check/军理考试题库 .doc")
DST = Path("data/downloads/dedup-check/军理rtf.txt")


def uni(m: re.Match) -> str:
    n = int(m.group(1))
    if n < 0:
        n += 65536
    return chr(n)


def gbk(m: re.Match) -> str:
    hexes = m.group(0)
    raw = bytes(int(hexes[i + 2 : i + 4], 16) for i in range(0, len(hexes), 4))
    return raw.decode("gbk", errors="ignore")


def main() -> None:
    raw = SRC.read_bytes().decode("latin1")
    t = re.sub(r"\\u(-?\d+).", uni, raw)
    t = re.sub(r"(?:\\'[0-9a-f]{2})+", gbk, t)
    t = re.sub(r"\\[a-z]+\d* ?", "", t)
    t = re.sub(r"[{}]", "", t)
    t = re.sub(r"[ \t\x00-\x1f]+", " ", t)
    DST.write_text(t, encoding="utf-8")
    print("chars:", len(t))
    print(t[2000:2600])


if __name__ == "__main__":
    main()
