"""Compose the 1920x1080 promo thumbnails in docs/thumbnails/.

    python tool/make_thumbnails.py

Needs docs/screenshots/*.png, docs/logo.svg and docs/fonts/*.ttf (Plus Jakarta
Sans + Sora, the app's own fonts, from github.com/google/fonts). Pages are plain
HTML rendered with Playwright, with every image and font embedded, so the
output is reproducible. Writes prism-link-thumb-1-hero.png, -2-devices.png and
-3-gallery.png.
"""
import base64
import glob
import io
import os

from PIL import Image
from playwright.sync_api import sync_playwright

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SHOTS = os.path.join(ROOT, 'docs', 'screenshots')
OUT = os.path.join(ROOT, 'docs', 'thumbnails')

TAGLINE = 'One link. Every side of you.'
BLURB = ('Put your socials, music, videos and projects on one page, '
         'style it and share it with one short URL.')

# Brand colours from src/app/globals.css (.bg-brand / .aurora-bg)
VIOLET, PINK, ORANGE, INK, PAPER = '#7c3aed', '#db2777', '#f97316', '#1a1530', '#faf8ff'
BRAND = f'linear-gradient(135deg,{VIOLET},{PINK} 55%,{ORANGE})'


def data_uri(path, max_w=1000, fmt='JPEG'):
    """Downscale + embed an image (keeps the HTML small)."""
    with Image.open(path) as im:
        im = im.convert('RGB')
        if im.width > max_w:
            im = im.resize((max_w, round(im.height * max_w / im.width)), Image.LANCZOS)
        buf = io.BytesIO()
        im.save(buf, fmt, quality=95, subsampling=0)
    mime = 'image/jpeg' if fmt == 'JPEG' else 'image/png'
    return f'data:{mime};base64,' + base64.b64encode(buf.getvalue()).decode()


def logo_uri():
    # docs/logo.png is a screen capture, so the vector logo is the source of truth.
    with open(os.path.join(ROOT, 'docs', 'logo.svg'), 'rb') as f:
        return 'data:image/svg+xml;base64,' + base64.b64encode(f.read()).decode()


def font_face(family, rel, weight='100 900'):
    with open(os.path.join(ROOT, rel), 'rb') as f:
        b64 = base64.b64encode(f.read()).decode()
    return (f"@font-face{{font-family:'{family}';font-weight:{weight};"
            f"src:url(data:font/ttf;base64,{b64}) format('truetype');}}")


def shot_info(name):
    """(aspect h/w, top-edge colour) measured from the real screenshot."""
    with Image.open(os.path.join(SHOTS, name + '.png')) as im:
        im = im.convert('RGB')
        r, g, b = im.getpixel((im.width // 2, 2))
        return im.height / im.width, f'rgb({r},{g},{b})'


def shot(name, **kw):
    return data_uri(os.path.join(SHOTS, name + '.png'), **kw)


CSS = f'''
* {{ box-sizing: border-box; margin: 0; }}
html, body {{ width: 1920px; height: 1080px; overflow: hidden; }}
body {{
  font-family: "Plus Jakarta Sans", "Segoe UI", Arial, sans-serif; color: {INK}; position: relative;
  background:
    radial-gradient(900px 650px at 8% -8%, rgba(124,58,237,0.20), transparent 62%),
    radial-gradient(900px 700px at 96% 4%, rgba(244,114,182,0.26), transparent 62%),
    radial-gradient(1000px 600px at 55% 112%, rgba(251,146,60,0.22), transparent 62%),
    radial-gradient(700px 500px at 72% 55%, rgba(167,139,250,0.16), transparent 65%),
    {PAPER};
}}
/* faint dotted grid, like a page canvas */
body::before {{
  content: ""; position: absolute; inset: 0;
  background-image: radial-gradient(rgba(26,21,48,0.10) 1.4px, transparent 1.6px);
  background-size: 36px 36px;
  -webkit-mask-image: linear-gradient(120deg, transparent 15%, #000 60%, #000 100%);
  mask-image: linear-gradient(120deg, transparent 15%, #000 60%, #000 100%);
}}
.abs {{ position: absolute; }}
.glow {{ position: absolute; border-radius: 50%; filter: blur(40px); pointer-events: none; }}
.spark {{ position: absolute; width: 50px; height: 50px; }}
.logo {{ filter: drop-shadow(0 18px 34px rgba(225,29,72,.35)); }}
h1 {{ font-family: Sora, sans-serif; font-weight: 800; letter-spacing: -5px; line-height: 1; color: {INK}; }}
h1 b {{ font-weight: 800; background: linear-gradient(90deg,{VIOLET},{PINK} 55%,{ORANGE});
  -webkit-background-clip: text; background-clip: text; color: transparent; padding-right: 8px; }}
.tag {{ font-family: Sora, sans-serif; font-weight: 700; letter-spacing: -1px;
  background: linear-gradient(90deg,{VIOLET},{PINK} 60%,{ORANGE});
  -webkit-background-clip: text; background-clip: text; color: transparent; }}
.blurb {{ color: rgba(26,21,48,.68); line-height: 1.42; font-weight: 500; }}
.pills {{ display: flex; flex-wrap: wrap; gap: 14px; width: 760px; }}
.pill {{
  display: inline-flex; align-items: center; gap: 12px; padding: 11px 24px;
  border-radius: 999px; border: 2px solid rgba(124,58,237,.16);
  background: rgba(255,255,255,.78); font-size: 26px; font-weight: 700;
  box-shadow: 0 8px 22px rgba(124,58,237,.10);
}}
.pill i {{ width: 12px; height: 12px; border-radius: 50%; background: {BRAND}; display: block; }}
.chip {{ display: inline-flex; align-items: center; gap: 12px; padding: 13px 28px;
  border-radius: 999px; background: {BRAND}; color: #fff; font-weight: 800; font-size: 26px;
  white-space: nowrap; box-shadow: 0 14px 30px rgba(219,39,119,.30); }}
.chip i {{ width: 12px; height: 12px; border-radius: 50%; background: #fff; display: block; }}
.plat {{ white-space: nowrap; font-size: 25px; font-weight: 700; color: rgba(26,21,48,.6); letter-spacing: .3px; }}
.phone {{
  position: absolute; background: #17132a; border-radius: 62px; padding: 14px;
  box-shadow: 0 0 0 3px #2c2645, 0 40px 80px rgba(60,30,110,.35), 0 0 0 1px #000 inset;
}}
.phone .scr {{ position: relative; border-radius: 48px; overflow: hidden; width: 100%; height: 100%; }}
.phone img {{ width: 100%; height: auto; display: block; }}
.phone .notch {{ position: absolute; top: 12px; left: 50%; transform: translateX(-50%);
  width: 32%; height: 24px; background: #000; border-radius: 99px; z-index: 2; }}
.laptop-screen {{
  position: absolute; background: #17132a; border-radius: 26px; padding: 14px;
  box-shadow: 0 0 0 3px #2c2645, 0 40px 90px rgba(60,30,110,.32);
}}
.laptop-screen img {{ width: 100%; height: auto; display: block; border-radius: 12px; }}
.laptop-base {{ position: absolute; height: 24px; border-radius: 0 0 26px 26px;
  background: linear-gradient(#d9d4e8, #a59fbb); box-shadow: 0 30px 50px rgba(60,30,110,.25); }}
.laptop-base::after {{ content: ""; position: absolute; left: 50%; top: 0; transform: translateX(-50%);
  width: 160px; height: 9px; border-radius: 0 0 10px 10px; background: rgba(26,21,48,.18); }}
.card {{
  position: absolute; display: flex; align-items: center; gap: 22px; padding: 22px 34px 22px 22px;
  border-radius: 28px; background: rgba(255,255,255,.92); border: 2px solid rgba(255,255,255,.95);
  box-shadow: 0 24px 60px rgba(60,30,110,.22); z-index: 5; white-space: nowrap;
}}
.card .ic {{ width: 78px; height: 78px; border-radius: 22px; display: grid; place-items: center; }}
.card small {{ display: block; font-size: 25px; color: rgba(26,21,48,.58); font-weight: 600; }}
.card strong {{ display: block; font-family: Sora, sans-serif; font-size: 38px; font-weight: 800; letter-spacing: -1px; }}
'''

SPARK = ('<svg class="spark" style="{s}" viewBox="0 0 100 100"><path d="M50 2 C54 38 62 46 98 50 '
         'C62 54 54 62 50 98 C46 62 38 54 2 50 C38 46 46 38 50 2 Z" fill="{c}" opacity=".85"/></svg>')


def spark(style, color=PINK):
    return SPARK.format(s=style, c=color)


def icon(path, stroke='#fff', size=44):
    return (f'<svg width="{size}" height="{size}" viewBox="0 0 24 24" fill="none" stroke="{stroke}" stroke-width="2.4" '
            f'stroke-linecap="round" stroke-linejoin="round">{path}</svg>')


# Lucide-style glyphs (the app uses lucide-react)
ICON_PALETTE = icon('<circle cx="13.5" cy="6.5" r="1.2"/><circle cx="17.5" cy="10.5" r="1.2"/><circle cx="8.5" cy="7.5" r="1.2"/>'
                    '<circle cx="6.5" cy="12.5" r="1.2"/><path d="M12 2a10 10 0 0 0 0 20c.9 0 1.7-.7 1.7-1.7 0-.4-.2-.8-.4-1.1'
                    '-.3-.3-.4-.7-.4-1.1 0-.9.8-1.7 1.7-1.7H16a6 6 0 0 0 6-6C22 6 17.5 2 12 2z"/>')
ICON_CHART = icon('<path d="M3 3v18h18"/><path d="M7 16v-4M12 16V8M17 16v-7"/>')
ICON_EYE = icon('<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>')
ICON_QR = icon('<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/>'
               '<rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3h-3zM20 14v.01M14 20h.01M17 20h4v-3"/>')


def card(style, ic, bg, small, strong):
    return (f'<div class="card" style="{style}"><div class="ic" style="background:{bg}">{ic}</div>'
            f'<div><small>{small}</small><strong>{strong}</strong></div></div>')


BAND = 40  # status-bar strip above the screenshot (the captures have none)


def phone_h(name, w):
    ratio, _ = shot_info(name)
    return round((w - 28) * ratio) + BAND + 28


def phone(name, left, top, w, rot=0, z=1):
    """Phone whose screen keeps the screenshot's real aspect ratio (no cropping)."""
    ratio, top_col = shot_info(name)
    h = phone_h(name, w)
    return (f'<div class="phone" style="left:{left}px;top:{top}px;width:{w}px;height:{h}px;'
            f'transform:rotate({rot}deg);z-index:{z}"><div class="scr" style="background:{top_col};padding-top:{BAND}px">'
            f'<div class="notch"></div><img src="{shot(name)}"></div></div>')


def left_block(t):
    return f'''
  <img class="logo abs" src="{logo_uri()}" style="left:110px;top:{t}px;width:150px;height:150px">
  <h1 class="abs" style="left:102px;top:{t + 180}px;font-size:150px;white-space:nowrap">Prism<b>Link</b></h1>
  <div class="tag abs" style="left:110px;top:{t + 362}px;font-size:54px;white-space:nowrap">{TAGLINE}</div>
  <div class="blurb abs" style="left:110px;top:{t + 448}px;width:860px;font-size:30px">{BLURB}</div>
  <div class="pills abs" style="left:110px;top:{t + 572}px">
    <span class="pill"><i></i>Drag &amp; drop blocks</span><span class="pill"><i></i>8 gradient themes</span>
    <span class="pill"><i></i>Live phone preview</span><span class="pill"><i></i>Analytics &amp; QR code</span>
  </div>
  <div class="abs" style="left:110px;top:{t + 740}px;display:flex;align-items:center;gap:24px">
    <span class="chip"><i></i>Built with Next.js</span>
    <span class="plat">Web &nbsp;·&nbsp; Mobile &amp; desktop &nbsp;·&nbsp; Firebase</span>
  </div>'''


def hero():
    return (
        '<div class="glow" style="left:1060px;top:120px;width:820px;height:820px;'
        'background:radial-gradient(circle,rgba(219,39,119,.22),rgba(124,58,237,.14) 45%,transparent 70%)"></div>'
        + left_block(70)
        + spark('left:900px;top:120px;width:44px;height:44px', VIOLET)
        + spark('left:930px;top:960px;width:40px;height:40px', ORANGE)
        + spark('left:1835px;top:330px;width:46px;height:46px', PINK)
        + phone('mobile-dashboard', 985, 255, 340, rot=-9, z=1)
        + phone('mobile-analytics', 1535, 240, 340, rot=8, z=1)
        + phone('mobile-profile', 1250, 105, 390, rot=0, z=3)
        + card('left:1470px;top:40px', ICON_PALETTE, BRAND, 'Gradient themes', '8 built in')
        + card('left:990px;top:900px', ICON_CHART, f'linear-gradient(135deg,{VIOLET},#a855f7)',
               'Analytics', 'Views · clicks · CTR')
    )


def devices():
    sw = 820
    sh = round(sw * 900 / 1440)  # desktop captures are 1440x900
    lx, ly = 940, 215
    return (
        '<div class="glow" style="left:1000px;top:160px;width:860px;height:760px;'
        'background:radial-gradient(circle,rgba(124,58,237,.18),rgba(219,39,119,.12) 45%,transparent 70%)"></div>'
        + left_block(70)
        + spark('left:860px;top:110px;width:44px;height:44px', VIOLET)
        + spark('left:1840px;top:120px', PINK)
        + spark('left:900px;top:990px;width:38px;height:38px', ORANGE)
        + f'<div class="laptop-screen" style="left:{lx}px;top:{ly}px;width:{sw + 28}px;height:{sh + 28}px">'
          f'<img src="{shot("desktop-dashboard", max_w=1440)}"></div>'
        + f'<div class="laptop-base" style="left:{lx - 50}px;top:{ly + sh + 28}px;width:{sw + 128}px"></div>'
        + phone('mobile-profile', 1590, 330, 300, z=3)
        + card('left:1000px;top:60px', ICON_EYE, BRAND, 'Live preview', 'Updates as you type')
        + card('left:1010px;top:880px', ICON_QR, f'linear-gradient(135deg,{PINK},{ORANGE})',
               'Share tools', 'Copy link · QR code')
    )


def gallery():
    # (screenshot, width, top); centre phone is the largest
    specs = [
        ('mobile-landing', 300, 400),
        ('mobile-dashboard', 312, 360),
        ('mobile-profile', 340, 312),
        ('mobile-appearance', 312, 360),
        ('mobile-analytics', 300, 400),
    ]
    gap = 44
    x = (1920 - sum(w for _, w, _ in specs) - gap * (len(specs) - 1)) // 2
    phones = ''
    for name, w, top in specs:
        phones += phone(name, x, top, w, z=3 if name == 'mobile-profile' else 1)
        x += w + gap
    return f'''
  <div class="glow" style="left:560px;top:260px;width:800px;height:800px;background:radial-gradient(circle,rgba(219,39,119,.18),transparent 68%)"></div>
  <div class="abs" style="left:0;top:58px;width:1920px;display:flex;justify-content:center;align-items:center;gap:30px">
    <img class="logo" src="{logo_uri()}" style="width:130px;height:130px">
    <h1 style="font-size:140px;white-space:nowrap">Prism<b>Link</b></h1>
  </div>
  <div class="tag abs" style="left:0;top:222px;width:1920px;text-align:center;font-size:52px">{TAGLINE}</div>
  {spark('left:150px;top:110px;', VIOLET)}
  {spark('left:1730px;top:150px;width:44px;height:44px', PINK)}
  {spark('left:60px;top:900px;width:36px;height:36px', ORANGE)}
  {spark('left:1840px;top:880px;width:36px;height:36px', VIOLET)}
  {phones}'''


PAGES = {
    'prism-link-thumb-1-hero.png': hero,
    'prism-link-thumb-2-devices.png': devices,
    'prism-link-thumb-3-gallery.png': gallery,
}


def main():
    os.makedirs(OUT, exist_ok=True)
    css = (font_face('Sora', 'docs/fonts/Sora.ttf')
           + font_face('Plus Jakarta Sans', 'docs/fonts/PlusJakartaSans.ttf') + CSS)
    with sync_playwright() as p:
        try:
            browser = p.chromium.launch()
        except Exception:
            exe = sorted(glob.glob(os.path.join(os.environ.get('LOCALAPPDATA', ''), 'ms-playwright',
                                                'chromium-*', 'chrome-win*', 'chrome.exe')))[-1]
            browser = p.chromium.launch(executable_path=exe)
        page = browser.new_page(viewport={'width': 1920, 'height': 1080})
        for name, build in PAGES.items():
            page.set_content(f'<html><head><meta charset="utf-8"><style>{css}</style></head><body>{build()}</body></html>')
            page.wait_for_timeout(700)
            path = os.path.join(OUT, name)
            page.screenshot(path=path)
            with Image.open(path) as im:
                assert im.size == (1920, 1080), im.size
            print('saved', path)
        browser.close()


if __name__ == '__main__':
    main()
