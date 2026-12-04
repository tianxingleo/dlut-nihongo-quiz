"""大工云盘同步工具：列出大二基础必修课程文件树并下载题目文件。

接口来源：站内 `webSDK.js` 与 `api.js`：
- 列目录：POST /v1/fileops/list_folder?root_id=..&path=..&token=..
- 单文件下载：GET /v1/roots/{root}/files/{id}?token=..
- 打包下载：GET /v1/roots/{root}/files/zip_download?token=..&meta_id=..

凭证放在仓库根目录 `.pan-token.local`（已被 *.local 忽略，不会提交），
也可以用环境变量 PAN_TOKEN 覆盖。
"""

from __future__ import annotations

import os
import sys
import time
import json
from pathlib import Path
from urllib.parse import quote
from urllib.request import Request, urlopen
from urllib.error import HTTPError, URLError

BASE_URL = "http://pan.dlut.edu.cn"
ROOT_ID = "ak7an4chdvtq"
BASE_PATH = "/00课程资料/02大二基础必修课程"

REPO_ROOT = Path(__file__).resolve().parents[2]
TOKEN_FILE = REPO_ROOT / ".pan-token.local"


def load_token() -> str:
    token = os.environ.get("PAN_TOKEN", "").strip()
    if token:
        return token
    if TOKEN_FILE.exists():
        token = TOKEN_FILE.read_text(encoding="utf-8").strip()
        if token:
            return token
    raise SystemExit("缺少网盘凭证：请把令牌写入 .pan-token.local 或设置环境变量 PAN_TOKEN")


def api_post(path: str, params: dict, timeout: int = 30, retries: int = 3):
    query = "&".join(f"{k}={quote(str(v), safe='')}" for k, v in params.items())
    url = f"{BASE_URL}{path}?{query}"
    last_err: Exception | None = None
    for attempt in range(1, retries + 1):
        try:
            req = Request(url, data=b"", method="POST")
            with urlopen(req, timeout=timeout) as resp:
                body = resp.read()
                return json.loads(body.decode("utf-8"))
        except (HTTPError, URLError, TimeoutError, json.JSONDecodeError) as exc:
            last_err = exc
            print(f"  ! 请求失败（第{attempt}次）：{url[:120]}... {exc}", flush=True)
            time.sleep(2 * attempt)
    raise SystemExit(f"请求多次失败：{url[:160]}... 最后错误：{last_err}")


def list_folder(root_id: str, path: str, token: str):
    return api_post("/v1/fileops/list_folder", {"root_id": root_id, "path": path, "token": token})


def download_url(root_id: str, file_id: str, token: str) -> str:
    return f"{BASE_URL}/v1/roots/{quote(root_id)}/files/{quote(file_id)}?token={quote(token)}"


def download_file(root_id: str, file_id: str, token: str, dest: Path, timeout: int = 120):
    dest.parent.mkdir(parents=True, exist_ok=True)
    url = download_url(root_id, file_id, token)
    tmp = dest.with_suffix(dest.suffix + ".part")
    req = Request(url, method="GET")
    try:
        with urlopen(req, timeout=timeout) as resp, open(tmp, "wb") as fh:
            while True:
                chunk = resp.read(1024 * 256)
                if not chunk:
                    break
                fh.write(chunk)
    except (HTTPError, URLError, TimeoutError) as exc:
        if tmp.exists():
            tmp.unlink(missing_ok=True)
        raise RuntimeError(f"下载失败 {dest.name}：{exc}") from exc
    tmp.replace(dest)
    return dest


if __name__ == "__main__":
    print("这是公共模块，请运行 list_tree.py 或 download.py")
    sys.exit(0)
