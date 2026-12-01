"""E2E smoke test for the Ngoc Hanh NT landing page.

Usage: python3 -I tests/e2e_smoke.py [base_url]
Exit code is non-zero if any check fails.
"""
import json
import sys
import urllib.request

from playwright.sync_api import sync_playwright

BASE = sys.argv[1] if len(sys.argv) > 1 else "http://localhost:3100"
CHROME = "/usr/bin/google-chrome"
# "du-an" chỉ hiện khi PROJECTS có dữ liệu thật — broken-anchor check bên dưới vẫn bắt lỗi nếu link có mà section thiếu.
NAV_IDS = ["sua-chua", "thi-cong", "gioi-thieu", "lien-he"]

results = []  # (name, ok, details)


def record(name, ok, details=None):
    results.append((name, ok, details or []))


def fetch(path):
    try:
        with urllib.request.urlopen(BASE + path, timeout=10) as r:
            return r.status, r.read().decode("utf-8", "replace")
    except urllib.error.HTTPError as e:
        return e.code, ""


# Shared JS helper: short selector description for an element.
DESCRIBE_JS = """
window.__desc = (el) => {
  let s = el.tagName.toLowerCase();
  if (el.id) s += '#' + el.id;
  const cls = (el.getAttribute('class') || '').trim().split(/\\s+/).filter(Boolean).slice(0, 3);
  if (cls.length) s += '.' + cls.join('.');
  const p = el.closest('[id]');
  if (p && p !== el) s = '#' + p.id + ' ' + s;
  return s;
};
"""

CONTRAST_JS = DESCRIBE_JS + """
(() => {
  const parse = (c) => {
    const m = c.match(/rgba?\\(([^)]+)\\)/);
    if (!m) return null;
    const p = m[1].split(/[ ,\\/]+/).filter(Boolean).map(Number);
    return [p[0], p[1], p[2], p.length > 3 ? p[3] : 1];
  };
  const lum = ([r, g, b]) => {
    const f = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); };
    return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
  };
  const blend = (fg, bg) => {
    const a = fg[3];
    return [fg[0] * a + bg[0] * (1 - a), fg[1] * a + bg[1] * (1 - a), fg[2] * a + bg[2] * (1 - a), 1];
  };
  // Composite background stack up to the first opaque layer.
  const bgOf = (el) => {
    const layers = [];
    let hasImage = false;
    for (let n = el; n; n = n.parentElement) {
      const cs = getComputedStyle(n);
      if (cs.backgroundImage && cs.backgroundImage !== 'none') hasImage = true;
      const c = parse(cs.backgroundColor);
      if (c && c[3] > 0) { layers.push(c); if (c[3] >= 1) break; }
    }
    let base = [255, 255, 255, 1];
    for (let i = layers.length - 1; i >= 0; i--) base = blend(layers[i], base);
    return { bg: base, hasImage };
  };
  const out = [];
  const seen = new Set();
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const t = walker.currentNode;
    if (!t.textContent.trim()) continue;
    const el = t.parentElement;
    if (!el || seen.has(el)) continue;
    seen.add(el);
    if (['SCRIPT', 'STYLE', 'NOSCRIPT'].includes(el.tagName)) continue;
    const r = el.getBoundingClientRect();
    if (r.width === 0 || r.height === 0) continue;
    const cs = getComputedStyle(el);
    if (cs.visibility === 'hidden' || parseFloat(cs.opacity) === 0) continue;
    if (el.closest('.sr-only')) continue;
    const fgRaw = parse(cs.color);
    if (!fgRaw) continue;
    const { bg, hasImage } = bgOf(el);
    const fg = blend(fgRaw, bg);
    const L1 = lum(fg), L2 = lum(bg);
    const ratio = (Math.max(L1, L2) + 0.05) / (Math.min(L1, L2) + 0.05);
    const size = parseFloat(cs.fontSize);
    const weight = parseInt(cs.fontWeight, 10);
    const large = size >= 24 || (weight >= 700 && size >= 18.66);
    const min = large ? 3 : 4.5;
    if (ratio < min) {
      out.push({ sel: window.__desc(el), text: t.textContent.trim().slice(0, 40),
        ratio: Math.round(ratio * 100) / 100, min, color: cs.color,
        bg: 'rgb(' + bg.slice(0, 3).map(Math.round).join(',') + ')', bgImage: hasImage });
    }
  }
  return out;
})()
"""

TARGET_JS = DESCRIBE_JS + """
(() => {
  const out = [];
  for (const el of document.querySelectorAll('a, button, summary, input:not([tabindex="-1"]), select, textarea')) {
    const r = el.getBoundingClientRect();
    const cs = getComputedStyle(el);
    if (r.width === 0 || r.height === 0 || cs.visibility === 'hidden' || cs.display === 'none') continue;
    if (el.closest('.sr-only') || el.classList.contains('sr-only')) continue;
    // Exclude inline text links inside running text.
    if (el.tagName === 'A' && cs.display === 'inline' && el.closest('p, li > p')) continue;
    if (r.height < 44) {
      out.push({ sel: window.__desc(el), text: (el.innerText || el.value || el.getAttribute('aria-label') || '').trim().slice(0, 40),
        h: Math.round(r.height * 10) / 10, w: Math.round(r.width * 10) / 10 });
    }
  }
  return out;
})()
"""


def main():
    console_errors = []
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=CHROME, headless=True)
        ctx = browser.new_context(viewport={"width": 1280, "height": 900})
        page = ctx.new_page()
        page.on("console", lambda m: m.type == "error" and console_errors.append(m.text))
        page.on("pageerror", lambda e: console_errors.append("pageerror: " + str(e)))

        # 1. Load, lang, h1, heading order
        resp = page.goto(BASE + "/", wait_until="networkidle")
        lang = page.evaluate("document.documentElement.lang")
        levels = page.evaluate("[...document.querySelectorAll('h1,h2,h3,h4,h5,h6')].map(h => [+h.tagName[1], h.textContent.trim().slice(0,40)])")
        h1s = [t for lvl, t in levels if lvl == 1]
        skips = []
        prev = 0
        for lvl, text in levels:
            if lvl > prev + 1:
                skips.append(f"h{prev}->h{lvl} '{text}'")
            prev = lvl
        d = []
        if not resp or resp.status != 200:
            d.append(f"status={resp.status if resp else None}")
        if lang != "vi":
            d.append(f"lang={lang!r}")
        if len(h1s) != 1:
            d.append(f"h1 count={len(h1s)} {h1s}")
        if levels and levels[0][0] != 1:
            d.append(f"first heading is h{levels[0][0]}")
        d += skips
        record("1 load/lang/h1/heading order", not d, d)

        # 2. Nav links
        d = []
        for nid in NAV_IDS:
            links = page.locator(f'a[href="/#{nid}"], a[href="#{nid}"]').count()
            exists = page.evaluate(f"!!document.getElementById('{nid}')")
            if links == 0:
                d.append(f"no link to #{nid}")
            if not exists:
                d.append(f"#{nid} missing")
        broken = page.evaluate("[...document.querySelectorAll('a[href^=\"#\"]')].map(a=>a.getAttribute('href')).filter(h=>h.length>1 && !document.getElementById(decodeURIComponent(h.slice(1))))")
        d += [f"broken anchor {h}" for h in sorted(set(broken))]
        record("2 nav anchors", not d, d)

        # 3. Skip link
        d = []
        page.evaluate("window.scrollTo(0,0); document.activeElement && document.activeElement.blur()")
        page.keyboard.press("Tab")
        info = page.evaluate("""(() => { const a = document.activeElement; const r = a.getBoundingClientRect();
            return {href: a.getAttribute('href'), text: a.textContent.trim(), w: r.width, h: r.height,
                    vis: getComputedStyle(a).visibility, target: !!document.getElementById('noi-dung')}; })()""")
        if info["href"] != "#noi-dung":
            d.append(f"first focus href={info['href']!r} text={info['text']!r}")
        if info["w"] <= 1 or info["h"] <= 1 or info["vis"] == "hidden":
            d.append(f"skip link not visible ({info['w']}x{info['h']})")
        if not info["target"]:
            d.append("#noi-dung missing")
        record("3 skip link", not d, d)

        # 4. Accordions
        d = []
        for sec in ["thi-cong", "hoi-dap"]:
            det = page.locator(f"#{sec} details")
            if det.count() == 0:
                d.append(f"#{sec}: no <details>")
                continue
            first = det.first
            was = first.evaluate("e => e.open")
            if was:
                first.locator("summary").click()
                page.wait_for_timeout(150)
            first.locator("summary").click()
            page.wait_for_timeout(150)
            if not first.evaluate("e => e.open"):
                d.append(f"#{sec}: details did not open on click")
        record("4 accordions open", not d, d)

        # 5. Contact form
        d = []
        form = page.locator("#lien-he form")
        if form.count() == 0:
            form = page.locator("form").first
        form.locator('button[type="submit"]').click()
        try:
            page.wait_for_selector('[aria-invalid="true"]', timeout=8000)
        except Exception:
            d.append("no aria-invalid after empty submit")
        invalid = page.evaluate("""[...document.querySelectorAll('[aria-invalid="true"]')].map(el => {
            const ids = (el.getAttribute('aria-describedby') || '').split(/\\s+/).filter(Boolean);
            const errs = ids.map(id => document.getElementById(id)).filter(Boolean);
            return {name: el.name, ids, found: errs.length, text: errs.map(e => e.textContent.trim()).join(' | ')};
        })""")
        names = {i["name"] for i in invalid}
        for f in ["name", "phone"]:
            if f not in names:
                d.append(f"field '{f}' not marked invalid")
        for i in invalid:
            if not i["ids"] or i["found"] != len(i["ids"]) or not i["text"]:
                d.append(f"{i['name']}: aria-describedby={i['ids']} resolves {i['found']} / text={i['text']!r}")
        form.locator('[name="name"]').fill("Nguyễn Văn A")
        form.locator('[name="phone"]').fill("0905 123 456")
        form.locator("button#service").click()
        form.locator('[role="option"]').first.click()
        form.locator("button#region").click()
        form.locator('[role="option"]').first.click()
        page.wait_for_timeout(3200)  # vượt ngưỡng chống bot MIN_FILL_TIME_MS
        form.locator('button[type="submit"]').click()
        try:
            page.wait_for_function("() => [...document.querySelectorAll('[role=status]')].some(e => e.textContent.includes('Đã gửi yêu cầu'))", timeout=10000)
        except Exception:
            st = page.evaluate("[...document.querySelectorAll('[role=status]')].map(e=>e.textContent.trim())")
            d.append(f"success status missing; status={st}")
        record("5 contact form", not d, d)

        # 6. JSON-LD
        d = []
        blocks = page.evaluate("[...document.querySelectorAll('script[type=\"application/ld+json\"]')].map(s=>s.textContent)")
        nodes = []
        for b in blocks:
            try:
                data = json.loads(b)
            except Exception as e:
                d.append(f"JSON parse error: {e}")
                continue
            items = data if isinstance(data, list) else [data]
            for it in items:
                nodes += it.get("@graph", [it]) if isinstance(it, dict) else []

        def has_type(n, t):
            ty = n.get("@type")
            return t == ty or (isinstance(ty, list) and t in ty)

        if not blocks:
            d.append("no JSON-LD")
        if not any(has_type(n, "HomeAndConstructionBusiness") for n in nodes):
            d.append("no HomeAndConstructionBusiness")
        faqs = [n for n in nodes if has_type(n, "FAQPage")]
        if not faqs:
            d.append("no FAQPage")
        else:
            q = len(faqs[0].get("mainEntity", []))
            if q != 5:
                d.append(f"FAQPage has {q} questions")
        record("6 JSON-LD", not d, d)

        # 7. robots / sitemap / llms
        d = []
        s, robots = fetch("/robots.txt")
        if s != 200:
            d.append(f"robots.txt {s}")
        for needle in ["GPTBot", "ClaudeBot", "Sitemap:"]:
            if needle not in robots:
                d.append(f"robots.txt missing {needle}")
        for p in ["/sitemap.xml", "/llms.txt"]:
            s, _ = fetch(p)
            if s != 200:
                d.append(f"{p} {s}")
        record("7 robots/sitemap/llms", not d, d)

        # 8. Horizontal overflow
        d = []
        for w in [360, 390, 768, 1280]:
            page.set_viewport_size({"width": w, "height": 800})
            page.wait_for_timeout(200)
            sw, iw = page.evaluate("[document.documentElement.scrollWidth, window.innerWidth]")
            if sw > iw:
                culprits = page.evaluate(DESCRIBE_JS + "[...document.querySelectorAll('body *')].filter(e=>e.getBoundingClientRect().right>window.innerWidth+1).slice(0,3).map(e=>window.__desc(e))")
                d.append(f"{w}px: scrollWidth={sw} {culprits}")
        record("8 no horizontal scroll", not d, d)

        # 9. Touch targets at 390px
        page.set_viewport_size({"width": 390, "height": 844})
        page.wait_for_timeout(200)
        small = page.evaluate(TARGET_JS)
        record("9 touch targets >=44px @390", not small,
               [f"{o['sel']} '{o['text']}' h={o['h']}" for o in small])

        # 11. Contrast (desktop + mobile, deduped)
        found = {}
        for w in [1280, 390]:
            page.set_viewport_size({"width": w, "height": 900})
            page.wait_for_timeout(200)
            for o in page.evaluate(CONTRAST_JS):
                found.setdefault((o["sel"], o["text"]), o)
        record("11 contrast", not found,
               [f"{o['sel']} '{o['text']}' {o['ratio']}<{o['min']} ({o['color']} on {o['bg']}{', bg-image' if o['bgImage'] else ''})"
                for o in found.values()])

        # 10. Console errors (collected over the whole run)
        record("10 no console errors", not console_errors, console_errors[:10])
        browser.close()

    failed = 0
    for name, ok, details in results:
        print(("PASS " if ok else "FAIL ") + name)
        for x in details:
            print("   - " + x)
        failed += not ok
    print(f"\n{len(results) - failed}/{len(results)} passed")
    return 1 if failed else 0


if __name__ == "__main__":
    sys.exit(main())
