"""Builds ZapWarp's language files: languages/<code>.json (one per language) and languages/index.json (the list the
language picker shows). 15 Dec 2026 (owner: language picker). Needs nothing but Python.

Reads:  tools/i18n/strings-en.json  English interface words (extract.py), priority 1 = seen on screen first
        tools/i18n/blocks-en.json   English block words (blocks.py)
        tools/i18n/third-party.json translations reused from Scratch, Wikimedia and CLDR (third_party.py)
        tools/i18n/hand/<code>.json translations written for ZapWarp: {"ui": {English: translation}, "blocks": {type: [row, ...]}}
Hand translations win over reused ones. A word with no translation is left out, so the app shows it in English.
Also writes the files' version into gw-i18n.js (PACKS), so browsers download the new files once.
usage: python3 tools/i18n/build.py"""
import json, os, re, time

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, '..', '..'))
OUT = os.path.join(ROOT, 'languages')
# words that are the same in every language (names, units): not counted as missing
SAME = re.compile(r'^(ZapWarp|G-Spark|G-Warp|Scratch|TurboWarp|PenguinMod|Gandi IDE|GitHub|HQ|FPS|OK|px|Beta v[\d.]+|v[\d.]+|[\d\s.,:%×x+−-]+( ?(FPS|Hz|%|px|BPM))?|https?://\S+|\S+@\S+|[A-G][#♯b♭]?\d?)$')
NEAR = {'es': 'es-419', 'pt': 'pt-br'}  # Spanish (Spain) and Portuguese (Portugal) borrow the Latin American / Brazilian words they lack
# two words that came out the same, so two buttons looked alike (28 Dec 2026): the doubtful one stays English
DROP = {'bew': ['Undo'], 'rw': ['Undo', 'Copy', 'Paste'], 'tn': ['Delete']}
SPEAKERS = {'es': 47e6, 'es-419': 420e6, 'pt': 35e6, 'pt-br': 215e6, 'zh-cn': 1200e6, 'zh-tw': 40e6, 'ja-hira': 1}  # Scratch's regional ones

def load(p, default=None):
    try: return json.load(open(p, encoding='utf-8'))
    except FileNotFoundError: return default

def main():
    strings = load(os.path.join(HERE, 'strings-en.json'), [])
    blocks_en = load(os.path.join(HERE, 'blocks-en.json'), {})
    tp = load(os.path.join(HERE, 'third-party.json'), {'languages': {}, 'ui': {}, 'blocks': {}})
    known = {x['s'] for x in strings}
    core = [x['s'] for x in strings if x['p'] == 1 and not x.get('pattern') and not SAME.match(x['s'])]
    word_blocks = [t for t, r in blocks_en.items() if any(re.search(r'[^\W\d_]{2,}', re.sub(r'%\d+', '', row)) for row in r['rows'])
                   and t not in ('get_var', 'list_contents', 'define_custom', 'call_custom')]
    version = time.strftime('%Y%m%d')
    os.makedirs(OUT, exist_ok=True)
    index = []
    hand_dir = os.path.join(HERE, 'hand')
    codes = set(tp['languages']) | {f[:-5] for f in os.listdir(hand_dir) if f.endswith('.json')} if os.path.isdir(hand_dir) else set(tp['languages'])
    for code in sorted(codes):
        meta = tp['languages'].get(code)
        hand = load(os.path.join(hand_dir, code + '.json'), {}) or {}
        near = load(os.path.join(hand_dir, NEAR[code] + '.json'), {}) if code in NEAR else {}  # a close variant fills what this one lacks
        if not meta and not hand.get('name'): continue
        meta = dict(meta or {}, **{k: hand[k] for k in ('name', 'en', 'dir') if k in hand})
        ui = {}
        for k, v in tp['ui'].get(code, {}).items(): ui[k] = v
        for k, v in ((near or {}).get('ui') or {}).items():
            if isinstance(v, str) and v.strip() and v != k and k not in ui: ui[k] = v
        for k, v in (hand.get('ui') or {}).items():
            if isinstance(v, str) and v.strip() and v != k: ui[k] = v
        for k in DROP.get(code, ()): ui.pop(k, None)
        pat = {k: v for k, v in ui.items() if '{0}' in k}
        ui = {k: v for k, v in ui.items() if '{0}' not in k}
        rows = dict(tp['blocks'].get(code, {}))
        for k, v in ((near or {}).get('blocks') or {}).items(): rows.setdefault(k, v)
        rows.update({k: v for k, v in (hand.get('blocks') or {}).items() if isinstance(v, list)})
        chips = rows.pop('#chips', {})
        chips.update((hand.get('chips') or {}))
        blocks = {}
        for t, tr in rows.items():
            en = blocks_en.get(t, {}).get('rows')
            if not en or len(en) != len(tr): continue
            if any(sorted(re.findall(r'%\d+', a)) != sorted(re.findall(r'%\d+', b)) for a, b in zip(en, tr)): continue
            blocks[t] = [[a, b] for a, b in zip(en, tr)]
        if not ui and not blocks: continue  # nothing translated: not listed
        n_core = sum(1 for s in core if s in ui)
        n_blocks = sum(1 for t in word_blocks if t in blocks)
        n_all = sum(1 for s in ui if s in known)
        pack = {'format': 1, 'code': code, 'name': meta['name'], 'en': meta.get('en', code), 'dir': meta.get('dir', 'ltr'), 'version': version,
                'about': 'ZapWarp interface words in ' + meta.get('en', code) + '. Words not listed stay English. Made by tools/i18n/build.py.',
                'ui': dict(sorted(ui.items())), 'pat': dict(sorted(pat.items())), 'blocks': dict(sorted(blocks.items())), 'chips': dict(sorted(chips.items()))}
        json.dump(pack, open(os.path.join(OUT, code + '.json'), 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
        ui_pct = round(100 * n_core / max(1, len(core))); bl_pct = round(100 * n_blocks / max(1, len(word_blocks)))
        index.append({'code': code, 'name': meta['name'], 'en': meta.get('en', code), 'dir': meta.get('dir', 'ltr'),
                      'pct': round(100 * (n_core + n_blocks) / max(1, len(core) + len(word_blocks))), 'uiPct': ui_pct, 'blocksPct': bl_pct,
                      'words': n_all, 'hand': bool(hand.get('ui') or (near or {}).get('ui')), '_sp': SPEAKERS.get(code, meta.get('speakers', 0))})
    index.sort(key=lambda l: (-(l['pct'] >= 10), -l['_sp'], l['code']))
    for l in index: del l['_sp']
    json.dump({'format': 1, 'version': version, 'core': len(core), 'blocks': len(word_blocks), 'languages': index},
              open(os.path.join(OUT, 'index.json'), 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
    for f in os.listdir(OUT):  # a language with nothing translated any more: its old file goes
        if f.endswith('.json') and f != 'index.json' and f[:-5] not in {l['code'] for l in index}: os.remove(os.path.join(OUT, f))
    g = os.path.join(ROOT, 'gw-i18n.js'); s = open(g, encoding='utf-8').read()
    s2 = re.sub(r"const PACKS = '[^']*';", "const PACKS = '%s';" % version, s, count=1)
    if s2 != s: open(g, 'w', encoding='utf-8').write(s2)
    print('languages', len(index), '| core words', len(core), '| blocks with words', len(word_blocks), '| version', version)
    for l in index[:12]: print('  %-8s %-26s %3d%%  (menus %d%%, blocks %d%%)' % (l['code'], l['en'][:26], l['pct'], l['uiPct'], l['blocksPct']))

if __name__ == '__main__':
    main()
