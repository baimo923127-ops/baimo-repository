"""
生成标题字体的精简版（只保留大标题里用到的字），放到 public/fonts/。

为什么要这样做：完整的中文字体有好几 MB，而且 Google Fonts 在国内打不开。
标题只用到几十个字，裁剪后只有几十 KB，直接跟网站一起部署。

什么时候需要重新运行：改了 profile.ts 里的 tagline / name，或者改了各栏目标题之后。
不运行也不会出错，只是新加的字会用系统自带的宋体显示。

用法（在项目根目录）：
    pip install fonttools brotli
    python scripts/subset-font.py <完整中文字体文件> <完整拉丁字体文件>

字体源文件：Noto Serif SC 900（Black），例如 fontsource 的
    noto-serif-sc-chinese-simplified-900-normal.woff
    noto-serif-sc-latin-900-normal.woff
"""
import pathlib
import re
import sys

from fontTools import subset

ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT = ROOT / "public" / "fonts"


def display_text() -> str:
    """收集用标题字体显示的文字：tagline、名字、各 <h1>/<h2> 和 Section 的 title。"""
    text = []
    profile = (ROOT / "src" / "data" / "profile.ts").read_text(encoding="utf-8")
    for key in ("tagline", "name"):
        m = re.search(rf'\b{key}:\s*"([^"]*)"', profile)
        if m:
            text.append(m.group(1))
    for f in (ROOT / "src").rglob("*.astro"):
        s = f.read_text(encoding="utf-8")
        text += re.findall(r'\btitle="([^"]+)"', s)
        text += re.findall(r"<h[12][^>]*>([^<{]+)</h[12]>", s)
    text.append("你好我是。，！？“”·—0123456789")
    return "".join(text)


def make(src: str, dst: str, chars: str) -> None:
    opts = subset.Options()
    opts.flavor = "woff2"
    opts.layout_features = ["*"]
    font = subset.load_font(src, opts)
    sub = subset.Subsetter(opts)
    sub.populate(text=chars)
    sub.subset(font)
    OUT.mkdir(parents=True, exist_ok=True)
    subset.save_font(font, str(OUT / dst), opts)
    print(f"{dst}: {(OUT / dst).stat().st_size / 1024:.1f} KB")


if __name__ == "__main__":
    if len(sys.argv) != 3:
        sys.exit(__doc__)
    chars = display_text()
    cjk = "".join(sorted({c for c in chars if ord(c) > 0xFF}))
    latin = "".join(chars[i] for i in range(len(chars)) if ord(chars[i]) <= 0xFF)
    latin += "".join(chr(c) for c in range(0x20, 0x7F))  # 拉丁部分很小，保留全部 ASCII
    print("中文字符：", cjk)
    make(sys.argv[1], "serif-sc-900.woff2", cjk)
    make(sys.argv[2], "serif-latin-900.woff2", latin)
