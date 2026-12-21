#!/usr/bin/env python3
"""Generate Draftender share cards (SVG + 1080x1440 PNG) from src/data/share-cards.json.

Run from the repo root:
    python3 scripts/generate_share_cards.py

Requires Pillow-free Python + Playwright (Chromium) for PNG rendering. The SVG
files embed the WeChat Work QR code (public/wechat-contact.png) as a data URI so
each SVG is self-contained.
"""

from __future__ import annotations

import base64
import html
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DATA = ROOT / "src" / "data" / "share-cards.json"
OUT_DIR = ROOT / "public" / "share"
QR_PATH = ROOT / "public" / "wechat-contact.png"

BLACK = "#111213"
PAPER = "#FFFFFF"
AMBER = "#FFC400"
GRAPHITE = "#3D4348"
MUTED = "#5F676D"
STEEL = "#CFD4D7"
GREY = "#E8EAEB"

SANS = "'Helvetica Neue','PingFang SC','Hiragino Sans GB','STHeiti','Microsoft YaHei',sans-serif"
MONO = "'SF Mono','JetBrains Mono',Menlo,Consolas,monospace"

LOGO_PATH = (
    "M17 8h6v6h6v5h-6v6.2a2.3 2.3 0 0 0 2.3 2.3H29v5h-4.4A6.6 6.6 0 0 1 18 27.5V19h-5v-5h5z"
)


def esc(value: str) -> str:
    return html.escape(str(value), quote=True)


def char_width(ch: str, size: float) -> float:
    if ch == " ":
        return size * 0.3
    if ord(ch) < 128:
        if ch in "ilI.,:;|'":
            return size * 0.3
        if ch in "mwMW":
            return size * 0.82
        return size * 0.56
    if ch in "·":
        return size * 0.5
    return size * 1.0


def text_width(value: str, size: float) -> float:
    return sum(char_width(ch, size) for ch in value)


def wrap(value: str, size: float, max_width: float) -> list[str]:
    lines: list[str] = []
    current = ""
    for ch in value:
        candidate = current + ch
        if current and text_width(candidate, size) > max_width:
            if ch in "，。；：、！？）】」”":
                lines.append(candidate)
                current = ""
            else:
                lines.append(current)
                current = ch
        else:
            current = candidate
    if current:
        lines.append(current)
    return lines


def text(x: float, y: float, value: str, size: float, weight: int = 400, fill: str = BLACK,
         mono: bool = False, anchor: str = "start", spacing: float | None = None) -> str:
    family = MONO if mono else SANS
    spacing_attr = f' letter-spacing="{spacing}"' if spacing is not None else ""
    return (
        f'<text x="{x}" y="{y}" font-family="{family}" font-size="{size}" '
        f'font-weight="{weight}" fill="{fill}" text-anchor="{anchor}"{spacing_attr}>{esc(value)}</text>'
    )


def lines(x: float, y: float, values: list[str], size: float, line_height: float, weight: int = 400,
          fill: str = BLACK, mono: bool = False, anchor: str = "start") -> str:
    out = []
    for i, value in enumerate(values):
        out.append(text(x, y + i * line_height, value, size, weight, fill, mono, anchor))
    return "".join(out)


def header(card: dict) -> str:
    num = card["num"]
    return "".join([
        f'<rect x="0" y="0" width="1080" height="104" fill="{BLACK}"/>',
        f'<g transform="translate(56 28) scale(1.2)"><rect width="40" height="40" fill="{AMBER}"/><path d="{LOGO_PATH}" fill="{BLACK}"/></g>',
        text(122, 62, "Draftender", 36, 800, PAPER, spacing=0.8),
        text(123, 86, "TENDER RESPONSE WORKSPACE", 13, 600, STEEL, mono=True, spacing=1.6),
        text(1020, 62, f"CARD {num} / 06", 21, 700, AMBER, mono=True, anchor="end", spacing=1.2),
        text(1020, 88, "draftender.com", 15, 500, PAPER, mono=True, anchor="end"),
    ])


def footer(qr_data_uri: str) -> str:
    return "".join([
        f'<rect x="0" y="1204" width="1080" height="236" fill="{BLACK}"/>',
        f'<rect x="0" y="1204" width="1080" height="6" fill="{AMBER}"/>',
        f'<g transform="translate(56 1238)"><rect width="40" height="40" fill="{AMBER}"/><path d="{LOGO_PATH}" fill="{BLACK}"/></g>',
        text(110, 1269, "Draftender", 32, 800, PAPER, spacing=0.8),
        text(56, 1316, "私有化部署 · 数据不出外网", 21, 700, AMBER),
        text(56, 1352, "draftender.com", 21, 500, PAPER, mono=True),
        text(56, 1382, "hello@draftender.com", 21, 500, PAPER, mono=True),
        text(56, 1410, "Draftender — AI 招投标响应工作台", 15, 400, "#9AA1A6"),
        text(946, 1236, "企业微信", 17, 500, STEEL, anchor="middle"),
        f'<rect x="884" y="1250" width="124" height="124" fill="{PAPER}" stroke="{STEEL}" stroke-width="1"/>',
        f'<image x="890" y="1256" width="112" height="112" href="{qr_data_uri}" preserveAspectRatio="xMidYMid meet"/>',
    ])


def kicker(card: dict) -> str:
    out = [
        f'<rect x="64" y="146" width="14" height="14" fill="{AMBER}" stroke="{BLACK}" stroke-width="2"/>',
        text(92, 161, card["kicker"], 19, 700, BLACK, mono=True, spacing=0.8),
    ]
    if card.get("sample"):
        out += [
            f'<rect x="872" y="134" width="144" height="38" fill="{AMBER}" stroke="{BLACK}" stroke-width="2"/>',
            text(944, 160, "示例数据", 21, 800, BLACK, anchor="middle"),
        ]
    return "".join(out)


def headline(card: dict, size: float, baselines: list[int], x: int = 64) -> str:
    out = []
    accent = card.get("accentLine")
    for i, value in enumerate(card["headline"]):
        y = baselines[i]
        if accent == i:
            w = text_width(value, size)
            out.append(
                f'<rect x="{x - 12}" y="{y - size * 0.86:.0f}" width="{w + 28:.0f}" '
                f'height="{size * 0.98:.0f}" fill="{AMBER}"/>'
            )
        out.append(text(x, y, value, size, 800, BLACK, spacing=-1.5))
    return "".join(out)


def layout_question(card: dict) -> str:
    out = [kicker(card), headline(card, 98, [310, 424, 538])]
    out.append(f'<rect x="64" y="596" width="952" height="128" fill="{BLACK}"/>')
    out.append(text(96, 680, card["answer"], 64, 800, AMBER))
    out.append(lines(64, 788, card["body"], 32, 54, 400, GRAPHITE))
    # three ruled cells
    top = 916
    height = 176
    width = 952 / 3
    out.append(f'<rect x="64" y="{top}" width="952" height="{height}" fill="{PAPER}" stroke="{BLACK}" stroke-width="2"/>')
    for i, cell in enumerate(card["cells"]):
        cx = 64 + width * i
        if i > 0:
            out.append(f'<line x1="{cx:.0f}" y1="{top}" x2="{cx:.0f}" y2="{top + height}" stroke="{BLACK}" stroke-width="1"/>')
        out.append(f'<rect x="{cx + 22:.0f}" y="{top + 20}" width="48" height="30" fill="{AMBER}" stroke="{BLACK}" stroke-width="1"/>')
        out.append(text(cx + 46, top + 41, cell["num"], 17, 700, BLACK, mono=True, anchor="middle"))
        out.append(text(cx + 22, top + 88, cell["title"], 30, 800, BLACK))
        desc_lines = wrap(cell["desc"], 19, width - 40)
        out.append(lines(cx + 22, top + 128, desc_lines[:2], 19, 27, 400, GRAPHITE))
    out.append(text(64, 1152, card["note"], 20, 400, MUTED))
    return "".join(out)


def layout_private(card: dict) -> str:
    out = [kicker(card), headline(card, 112, [318, 468])]
    out.append(text(64, 540, card["subline"], 19, 700, GRAPHITE, mono=True, spacing=0.8))
    top = 604
    row_h = 102
    height = row_h * len(card["rows"])
    out.append(f'<rect x="64" y="{top}" width="952" height="{height}" fill="{PAPER}" stroke="{BLACK}" stroke-width="2"/>')
    for i, row in enumerate(card["rows"]):
        ry = top + i * row_h
        if i > 0:
            out.append(f'<line x1="64" y1="{ry}" x2="1016" y2="{ry}" stroke="{BLACK}" stroke-width="1"/>')
        out.append(f'<rect x="86" y="{ry + 30}" width="42" height="40" fill="{AMBER}" stroke="{BLACK}" stroke-width="1"/>')
        out.append(text(107, ry + 57, f"{i + 1:02d}", 18, 700, BLACK, mono=True, anchor="middle"))
        out.append(text(148, ry + 62, row, 31, 700, BLACK))
    out.append(f'<rect x="64" y="1054" width="952" height="72" fill="{GREY}" stroke="{BLACK}" stroke-width="2"/>')
    out.append(text(88, 1099, card["note"], 19, 600, BLACK, mono=True))
    return "".join(out)


def layout_breakdown(card: dict) -> str:
    out = [kicker(card), headline(card, 86, [286, 390])]
    # stats
    top = 440
    height = 176
    width = 952 / 3
    out.append(f'<rect x="64" y="{top}" width="952" height="{height}" fill="{GREY}" stroke="{BLACK}" stroke-width="2"/>')
    for i, stat in enumerate(card["stats"]):
        cx = 64 + width * i
        if i > 0:
            out.append(f'<line x1="{cx:.0f}" y1="{top}" x2="{cx:.0f}" y2="{top + height}" stroke="{BLACK}" stroke-width="1"/>')
        out.append(text(cx + 24, top + 98, stat["value"], 86, 800, BLACK, spacing=-2))
        vw = text_width(stat["value"], 86)
        out.append(text(cx + 24 + vw + 10, top + 92, stat["unit"], 26, 700, BLACK))
        out.append(text(cx + 24, top + 146, stat["label"], 21, 600, GRAPHITE, mono=True))
    # 2x2 tasks
    grid_top = 650
    cell_w = 476
    cell_h = 204
    out.append(f'<rect x="64" y="{grid_top}" width="952" height="{cell_h * 2}" fill="{PAPER}" stroke="{BLACK}" stroke-width="2"/>')
    out.append(f'<line x1="540" y1="{grid_top}" x2="540" y2="{grid_top + cell_h * 2}" stroke="{BLACK}" stroke-width="1"/>')
    out.append(f'<line x1="64" y1="{grid_top + cell_h}" x2="1016" y2="{grid_top + cell_h}" stroke="{BLACK}" stroke-width="1"/>')
    for i, task in enumerate(card["tasks"]):
        col = i % 2
        row = i // 2
        x = 64 + col * cell_w
        y = grid_top + row * cell_h
        out.append(f'<rect x="{x + 20}" y="{y + 20}" width="46" height="30" fill="{AMBER}" stroke="{BLACK}" stroke-width="1"/>')
        out.append(text(x + 43, y + 41, task["num"], 17, 700, BLACK, mono=True, anchor="middle"))
        out.append(text(x + 80, y + 49, task["title"], 30, 800, BLACK))
        desc_lines = wrap(task["desc"], 20.5, cell_w - 44)
        out.append(lines(x + 20, y + 98, desc_lines[:3], 20.5, 32, 400, GRAPHITE))
    out.append(text(64, 1124, card["note"], 20, 400, MUTED))
    return "".join(out)


def layout_stages(card: dict) -> str:
    out = [kicker(card), headline(card, 96, [286, 390])]
    out.append(f'<rect x="64" y="426" width="952" height="64" fill="{BLACK}"/>')
    out.append(text(96, 470, card["flow"], 32, 800, AMBER, spacing=3))
    out.append(text(984, 466, "READ → ASSESS → DRAFT → REVIEW → DELIVER", 15, 500, STEEL, mono=True, anchor="end"))
    top = 510
    row_h = 86
    height = row_h * len(card["stages"])
    out.append(f'<rect x="64" y="{top}" width="952" height="{height}" fill="{PAPER}" stroke="{BLACK}" stroke-width="2"/>')
    for i, stage in enumerate(card["stages"]):
        ry = top + i * row_h
        if i > 0:
            out.append(f'<line x1="64" y1="{ry}" x2="1016" y2="{ry}" stroke="{BLACK}" stroke-width="1"/>')
        out.append(f'<rect x="84" y="{ry + 27}" width="46" height="32" fill="{AMBER}" stroke="{BLACK}" stroke-width="1"/>')
        out.append(text(107, ry + 50, stage["num"], 18, 700, BLACK, mono=True, anchor="middle"))
        out.append(text(150, ry + 53, stage["name"], 29, 800, BLACK))
        out.append(text(996, ry + 51, stage["out"], 20, 500, GRAPHITE, anchor="end"))
    out.append(text(64, 1162, card["note"], 19, 400, MUTED))
    return "".join(out)


def layout_assessment(card: dict) -> str:
    out = [kicker(card), headline(card, 86, [286, 390])]
    panel_w = 468
    top = 436
    height = 232
    for i, gate in enumerate(card["gates"]):
        x = 64 + i * (panel_w + 16)
        out.append(f'<rect x="{x}" y="{top}" width="{panel_w}" height="{height}" fill="{PAPER}" stroke="{BLACK}" stroke-width="2"/>')
        out.append(f'<rect x="{x}" y="{top}" width="{panel_w}" height="46" fill="{BLACK}"/>')
        out.append(text(x + 20, top + 31, gate["tag"], 18, 700, AMBER, mono=True, spacing=0.8))
        out.append(text(x + 20, top + 108, gate["title"], 40, 800, BLACK))
        desc_lines = wrap(gate["desc"], 21, panel_w - 40)
        out.append(lines(x + 20, top + 154, desc_lines[:2], 21, 32, 400, GRAPHITE))
    out.append(f'<rect x="64" y="692" width="952" height="118" fill="{BLACK}"/>')
    out.append(text(92, 742, card["resultTitle"], 36, 800, PAPER))
    out.append(text(92, 782, card["resultDesc"], 20, 500, AMBER))
    point_y = [858, 912]
    for i, point in enumerate(card["points"]):
        out.append(f'<rect x="70" y="{point_y[i] - 20}" width="12" height="12" fill="{AMBER}" stroke="{BLACK}" stroke-width="1"/>')
        out.append(text(98, point_y[i], point, 25, 600, BLACK))
    # 5-cell flow strip
    strip_top = 970
    strip_h = 132
    cell_w = 952 / 5
    labels = ["READ", "ASSESS", "DRAFT", "REVIEW", "DELIVER"]
    out.append(f'<rect x="64" y="{strip_top}" width="952" height="{strip_h}" fill="{PAPER}" stroke="{BLACK}" stroke-width="2"/>')
    for i, ch in enumerate(card["flow"]):
        cx = 64 + cell_w * i
        if i > 0:
            out.append(f'<line x1="{cx:.0f}" y1="{strip_top}" x2="{cx:.0f}" y2="{strip_top + strip_h}" stroke="{BLACK}" stroke-width="1"/>')
        if i == 1:
            out.append(f'<rect x="{cx:.0f}" y="{strip_top}" width="{cell_w:.1f}" height="{strip_h}" fill="{AMBER}"/>')
            out.append(f'<rect x="{cx:.0f}" y="{strip_top}" width="{cell_w:.1f}" height="{strip_h}" fill="none" stroke="{BLACK}" stroke-width="2"/>')
        out.append(text(cx + cell_w / 2, strip_top + 62, ch, 46, 800, BLACK, anchor="middle"))
        out.append(text(cx + cell_w / 2, strip_top + 100, labels[i], 14, 700, BLACK, mono=True, anchor="middle", spacing=0.8))
    out.append(text(64, 1156, card["note"], 20, 400, MUTED))
    return "".join(out)


def layout_compare(card: dict) -> str:
    out = [kicker(card), headline(card, 76, [272])]
    panel_top = 350
    panel_h = 196
    panel_w = 468
    sections = card["sections"]

    def draw_section(section: dict, head_y: int, p_top: int, p_h: int) -> None:
        out.append(f'<rect x="64" y="{head_y}" width="952" height="50" fill="{BLACK}"/>')
        out.append(text(86, head_y + 34, section["title"], 25, 800, AMBER))
        for i, col in enumerate(section["cols"]):
            x = 64 + i * (panel_w + 16)
            out.append(f'<rect x="{x}" y="{p_top}" width="{panel_w}" height="{p_h}" fill="{PAPER}" stroke="{BLACK}" stroke-width="2"/>')
            out.append(text(x + 20, p_top + 38, col["label"], 17, 600, MUTED, mono=True))
            out.append(text(x + 20, p_top + 84, col["title"], 30, 800, BLACK))
            body_lines = wrap(col["body"], 20.5, panel_w - 40)
            out.append(lines(x + 20, p_top + 124, body_lines[:4], 20.5, 31, 400, GRAPHITE))

    draw_section(sections[0], 300, panel_top, panel_h)
    draw_section(sections[1], 570, 620, 252)
    out.append(f'<rect x="64" y="902" width="952" height="132" fill="{BLACK}"/>')
    out.append(text(92, 950, "关键不在“生成文字”，而在：", 30, 800, PAPER))
    out.append(text(92, 996, "每条要求有覆盖、每个事实可溯源、每一步由人确认。", 26, 700, AMBER))
    out.append(text(64, 1096, card["note"], 20, 400, MUTED))
    return "".join(out)


LAYOUTS = {
    "question": layout_question,
    "private": layout_private,
    "breakdown": layout_breakdown,
    "stages": layout_stages,
    "assessment": layout_assessment,
    "compare": layout_compare,
}


def build_svg(card: dict, qr_data_uri: str) -> str:
    body = LAYOUTS[card["layout"]](card)
    parts = [
        '<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1440" viewBox="0 0 1080 1440" role="img">',
        f"<title>{esc(card['alt'])}</title>",
        f'<rect x="0" y="0" width="1080" height="1440" fill="{PAPER}"/>',
        f'<rect x="1" y="1" width="1078" height="1438" fill="none" stroke="{BLACK}" stroke-width="2"/>',
        header(card),
        body,
        footer(qr_data_uri),
        "</svg>",
    ]
    return "\n".join(parts)


def render_png(svg_path: Path, png_path: Path) -> None:
    from playwright.sync_api import sync_playwright

    with sync_playwright() as p:
        browser = p.chromium.launch()
        page = browser.new_page(viewport={"width": 1080, "height": 1440}, device_scale_factor=1)
        svg_b64 = base64.b64encode(svg_path.read_bytes()).decode("ascii")
        page.set_content(
            '<!doctype html><html><body style="margin:0;padding:0;background:#fff;overflow:hidden">'
            f'<img id="card" src="data:image/svg+xml;base64,{svg_b64}" width="1080" height="1440" style="display:block;width:1080px;height:1440px">'
            "</body></html>"
        )
        page.wait_for_function("document.getElementById('card').complete && document.getElementById('card').naturalWidth > 0")
        page.screenshot(path=str(png_path), clip={"x": 0, "y": 0, "width": 1080, "height": 1440})
        browser.close()


def main() -> None:
    data = json.loads(DATA.read_text(encoding="utf-8"))
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    qr_b64 = base64.b64encode(QR_PATH.read_bytes()).decode("ascii")
    qr_data_uri = f"data:image/png;base64,{qr_b64}"
    for card in data["cards"]:
        svg_path = OUT_DIR / f"{card['fileName']}.svg"
        png_path = OUT_DIR / f"{card['fileName']}.png"
        svg_path.write_text(build_svg(card, qr_data_uri), encoding="utf-8")
        render_png(svg_path, png_path)
        print(f"generated {svg_path.relative_to(ROOT)} + {png_path.relative_to(ROOT)}")


if __name__ == "__main__":
    main()
