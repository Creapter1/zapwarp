"""Reads every block in ZapWarp's palette (needs Playwright + Chromium and the app served on a local web server):
its type, the English words of each text row (%1, %2 .. stand for its boxes, menus and slots) and its fixed menu choices.
15 Dec 2026 (owner: language picker). Writes tools/i18n/blocks-en.json, which build.py reads.
usage: python3 tools/i18n/blocks.py http://127.0.0.1:PORT/"""
import asyncio, json, os, sys
from playwright.async_api import async_playwright
HERE = os.path.dirname(os.path.abspath(__file__))
JS = r"""() => {
  const norm = s => String(s).replace(/\s+/g, ' ').trim();
  const isWord = n => n.tagName === 'B' && !n.children.length;   // the same rules as gw-i18n.js
  const hostsOf = b => { const head = b.querySelector(':scope > .block-c-header'); if (!head) return [b]; const out = [head];
    for (const c of b.children) if (c !== head && c.tagName === 'DIV' && !c.children.length && !c.matches('.block-c-body,.block-c-footer') && /\S/.test(c.textContent)) out.push(c); return out; };
  const patOf = host => { let s = '', k = 0; for (const n of host.childNodes) { if (n.nodeType === 3) s += n.nodeValue; else if (n.nodeType === 1) s += isWord(n) ? ' ' + n.textContent + ' ' : ' %' + (++k) + ' '; } return norm(s); };
  const out = {};
  document.querySelectorAll('#paletteContainer .scratch-block[data-type]').forEach(b => {
    if (b.parentElement.closest('.scratch-block')) return;
    const t = b.dataset.type, sec = b.closest('[id^="sec-"]');
    const opts = [...b.querySelectorAll('select')].filter(s => s.closest('.scratch-block') === b && !s.hasAttribute('data-gw9-opts'))
      .map(s => [...s.options].filter(o => o.value === o.text).map(o => o.value));
    const rec = { rows: hostsOf(b).map(patOf), opts, sec: sec ? sec.id.replace(/^sec-/, '') : '' };
    if (!out[t]) out[t] = rec;
  });
  return out;
}"""
async def main():
    base = sys.argv[1] if len(sys.argv) > 1 else 'http://127.0.0.1:8000/'
    async with async_playwright() as pw:
        b = await pw.chromium.launch(); ctx = await b.new_context(viewport={'width': 1500, 'height': 950})
        await ctx.route('**/*', lambda r: r.continue_() if r.request.url.startswith(base) or r.request.url.startswith('data:') else r.abort())
        pg = await ctx.new_page(); await pg.goto(base + 'app.html'); await pg.wait_for_timeout(6000)
        d = await pg.evaluate(JS); await b.close()
    json.dump(d, open(os.path.join(HERE, 'blocks-en.json'), 'w'), ensure_ascii=False, indent=0, sort_keys=True)
    print(len(d), 'block types')
asyncio.run(main())
