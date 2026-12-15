"""Opens ZapWarp's menus, dialogs and tabs and records every English text people can SEE, and where (needs Playwright + Chromium).
15 Dec 2026 (owner: language picker). Writes tools/i18n/seen.json; extract.py uses it to mark the words people see first (priority 1).
usage: python3 tools/i18n/crawl.py http://127.0.0.1:PORT/"""
import asyncio, json, os, sys
from playwright.async_api import async_playwright
HERE = os.path.dirname(os.path.abspath(__file__))
COLLECT = r"""(label) => {
  window.__seen = window.__seen || new Map();
  const SKIP = 'script,style,noscript,svg,textarea,.scratch-block,.block-stack,#workspaceCanvas,[data-var-monitor],[data-list-monitor],#gw10LibList,#dynamicAiExtensionDock,[translate="no"]';
  const norm = s => s.replace(/\s+/g, ' ').trim();
  const vis = el => { if (!el.getClientRects().length) return false; const r = el.getBoundingClientRect(); if (r.width < 1 || r.height < 1) return false; const cs = getComputedStyle(el); return cs.visibility !== 'hidden' && cs.opacity !== '0'; };
  const ctx = el => { for (let x = el, i = 0; x && i < 8; x = x.parentElement, i++) if (x.id) return '#' + x.id; return el.tagName; };
  let added = 0;
  const add = (s, kind, el, v) => { s = norm(s); if (!s || !/\p{L}/u.test(s)) return; const k = kind + '\u0001' + s; const o = window.__seen.get(k);
    if (!o) { window.__seen.set(k, { s, kind, ctx: ctx(el), label, vis: v ? label : null }); added++; } else if (v && !o.vis) { o.vis = label; o.ctx = ctx(el); added++; } };
  const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  for (let n; (n = w.nextNode());) { const p = n.parentElement; if (!p || p.closest(SKIP)) continue; add(n.nodeValue, p.tagName === 'OPTION' ? 'option' : 'text', p, p.tagName === 'OPTION' ? vis(p.closest('select') || p) : vis(p)); }
  document.body.querySelectorAll('[title],[placeholder],[aria-label]').forEach(el => { if (el.closest(SKIP)) return; const v = vis(el); for (const a of ['title', 'placeholder', 'aria-label']) { const x = el.getAttribute(a); if (x) add(x, a, el, v); } });
  return added;
}"""
async def main():
    base = sys.argv[1] if len(sys.argv) > 1 else 'http://127.0.0.1:8000/'
    async with async_playwright() as pw:
        b = await pw.chromium.launch(); ctx = await b.new_context(viewport={'width': 1500, 'height': 950})
        await ctx.route('**/*', lambda r: r.continue_() if r.request.url.startswith(base) or r.request.url.startswith('data:') else r.abort())
        pg = await ctx.new_page(); errs = []; pg.on('pageerror', lambda e: errs.append(str(e)[:200]))
        await pg.goto(base + 'app.html'); await pg.wait_for_timeout(6000)
        async def snap(label): print(label, await pg.evaluate(COLLECT, label))
        async def js(code, label, wait=700):
            try: await pg.evaluate(code); await pg.wait_for_timeout(wait); await snap(label)
            except Exception as e: print('  miss', label, str(e)[:90])
        async def click(sel, label, wait=700, **kw):
            try: await pg.click(sel, timeout=2000, **kw); await pg.wait_for_timeout(wait); await snap(label)
            except Exception as e: print('  miss', label, str(e)[:70])
        async def esc(n=2):
            for _ in range(n): await pg.keyboard.press('Escape'); await pg.wait_for_timeout(200)
            await pg.evaluate("document.querySelectorAll('.gw8-dlg-x').forEach(x=>x.click())")
        await snap('start')
        await pg.mouse.click(28, 24); await pg.wait_for_timeout(500); await snap('logo menu'); await esc()
        await click('#extra-menu-trigger', 'more menu')
        for g in ['file', 'tools', 'settings', 'help', 'dev']:
            await js(f"document.getElementById('gw181GroupBtn-{g}')?.click()", 'more ' + g, 400)
        await esc()
        await click('#gw16SettingsBtn', 'settings'); await esc()
        await js("window.GW_V1590_SETTINGS?.openAdvanced?.()", 'advanced'); await esc()
        await js("document.getElementById('gwMainTabCostumes')?.click()", 'costumes', 1200)
        await js("document.getElementById('gwMainTabSounds')?.click()", 'sounds', 1200)
        await js("document.getElementById('gwMainTabCode')?.click()", 'code', 800)
        for c in ['motion', 'looks', 'sound', 'events', 'control', 'sensing', 'operators', 'variables', 'lists', 'myblocks', 'stage']:
            await js(f"document.querySelector('.cat-btn[data-cat=\"{c}\"]')?.click()", 'cat ' + c, 300)
        await js("document.querySelector('#gwFabSprite')?.dispatchEvent(new MouseEvent('mouseenter',{bubbles:true}))", 'fab sprite', 400)
        await js("document.querySelector('#gwFabStage')?.dispatchEvent(new MouseEvent('mouseenter',{bubbles:true}))", 'fab stage', 400)
        try:
            el = await pg.query_selector('#paletteContainer .scratch-block[data-type="move"]'); await el.click(button='right'); await pg.wait_for_timeout(400); await snap('block menu'); await esc()
            el = await pg.query_selector('#spritesGrid > *'); await el.click(button='right'); await pg.wait_for_timeout(400); await snap('sprite menu'); await esc()
            await pg.mouse.click(500, 600, button='right'); await pg.wait_for_timeout(400); await snap('code menu'); await esc()
        except Exception as e: print('ctx miss', str(e)[:80])
        for bid in ['gw8AboutBtn', 'gw46BugItem', 'gw31TrophyBtn', 'gw10AddonsBtn', 'gw15CloudBtn', 'lanShareBtn', 'gw10Restore', 'gw10OpenWeb', 'gwUxTour-basics', 'gw8UpdateBtn', 'gwcLayoutBtn', 'gw9AdvancedBtn']:
            await js(f"document.getElementById('{bid}')?.click()", 'btn ' + bid, 800); await esc()
        await js("window.GW_EXT_LIBRARY_OPEN && window.GW_EXT_LIBRARY_OPEN()", 'ext library', 800); await esc()
        data = await pg.evaluate("[...window.__seen.values()]")
        json.dump(sorted(data, key=lambda x: (x['s'], x['kind'])), open(os.path.join(HERE, 'seen.json'), 'w'), ensure_ascii=False, indent=0)
        print('total', len(data), 'visible', sum(1 for x in data if x['vis']), 'errors', errs[:5])
        await b.close()
asyncio.run(main())
