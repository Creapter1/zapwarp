"""Builds the English base list of ZapWarp's interface words (tools/i18n/strings-en.json).
15 Dec 2026 (owner: language picker). Reads app.html and the gw-*.js helper files; no network.
It collects the words people see: text in the page's own HTML, and JavaScript strings that are given to
text / title / placeholder / aria-label / toast / dialog helpers (and pieces of HTML strings).
Writes tools/i18n/strings-en.json: every string with its priority (1 = seen on screen, 2 = in the page, 3 = only in the code).
usage: python3 tools/i18n/extract.py      (after tools/i18n/crawl.py, which writes tools/i18n/seen.json)"""
import json, os, re, sys, html
from html.parser import HTMLParser

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
UI_ATTRS = ('title', 'placeholder', 'aria-label', 'alt', 'label', 'data-tip')

def norm(s):
    return re.sub(r'\s+', ' ', html.unescape(s)).strip()

def looks_like_words(s):
    """True for text a person reads, False for code, CSS, ids, file names and numbers."""
    if not s or len(s) > 600 or not re.search(r'[A-Za-z]', s): return False
    if re.search(r'[{};]\s*$|=>|\bfunction\b|\bconst\b|\breturn\b|^\s*[.#][\w-]+\s*[{,]|!important|\bvar\(--|px\b.*px\b', s): return False
    if re.fullmatch(r'[\w$.-]+', s) and not re.fullmatch(r'[A-Z][a-z]+|[A-Z]{2,5}|[a-z]+', s): return False  # identifiers, ids, file names
    if re.fullmatch(r'(fa|gw|bg|text|border|flex|px|py|w|h|min|max)-[\w\[\]/.%-]*( [\w\[\]/.:%-]+)*', s): return False  # class lists
    if re.search(r'^(https?:|data:|blob:|\.\/|\/)', s) or re.search(r'\.(js|json|png|svg|sb3|wav|mp3|css|html)$', s): return False
    if re.fullmatch(r'[a-z]+(_[a-z0-9]+)+', s): return False  # snake_case keys
    if re.fullmatch(r'[a-z]+[A-Z]\w*', s): return False  # camelCase identifiers
    return True

class Text(HTMLParser):
    """Text pieces and UI attributes of an HTML string, split the way the browser makes text nodes."""
    def __init__(self):
        super().__init__(convert_charrefs=True); self.out = []; self.skip = 0; self.buf = []
    def flush(self):
        t = norm(''.join(self.buf)); self.buf = []
        if t: self.out.append(('text', t))
    def handle_starttag(self, tag, attrs):
        self.flush()
        if tag in ('script', 'style', 'svg', 'code', 'pre'): self.skip += 1
        for k, v in attrs:
            if k in UI_ATTRS and v: self.out.append((k, norm(v)))
    def handle_endtag(self, tag):
        self.flush()
        if tag in ('script', 'style', 'svg', 'code', 'pre') and self.skip: self.skip -= 1
    def handle_data(self, d):
        if not self.skip: self.buf.append(d)
    def close(self):
        super().close(); self.flush()

def html_pieces(s):
    p = Text()
    try: p.feed(s); p.close()
    except Exception: return []
    return p.out

# --- a small JavaScript string scanner: finds '..', "..", `..` literals with what comes just before them ---
STR = re.compile(r"""(?P<q>['"`])""")
def js_strings(code):
    i, n, out = 0, len(code), []
    prev_sig = ''  # last significant character, to tell a regex literal from a division
    while i < n:
        c = code[i]
        if c == '/' and i + 1 < n and code[i + 1] == '/':
            j = code.find('\n', i); i = n if j < 0 else j; continue
        if c == '/' and i + 1 < n and code[i + 1] == '*':
            j = code.find('*/', i + 2); i = n if j < 0 else j + 2; continue
        if c == '/' and (prev_sig == '' or prev_sig in '(,=:[!&|?{};+-*%<>~^'):
            j, cls = i + 1, False  # regex literal: skip it
            while j < n and code[j] != '\n':
                if code[j] == '\\': j += 2; continue
                if code[j] == '[': cls = True
                elif code[j] == ']': cls = False
                elif code[j] == '/' and not cls: break
                j += 1
            i = j + 1; prev_sig = ')'; continue
        if c in '\'"`':
            q, j, buf, parts = c, i + 1, [], []
            while j < n:
                d = code[j]
                if d == '\\' and j + 1 < n:
                    e = code[j + 1]
                    buf.append({'n': '\n', 't': ' ', 'u': None}.get(e, e) if e != 'u' else None)
                    if e == 'u':
                        m = re.match(r'u\{([0-9a-fA-F]+)\}|u([0-9a-fA-F]{4})', code[j + 1:j + 8])
                        if m: buf[-1] = chr(int(m.group(1) or m.group(2), 16)); j += 1 + len(m.group(0)); continue
                        buf[-1] = ''
                    j += 2; continue
                if d == q: break
                if q == '`' and d == '$' and j + 1 < n and code[j + 1] == '{':
                    parts.append(''.join(buf)); buf = []; depth, j = 1, j + 2
                    while j < n and depth:
                        if code[j] == '{': depth += 1
                        elif code[j] == '}': depth -= 1
                        elif code[j] in '\'"`':  # skip nested strings roughly
                            qq = code[j]; j += 1
                            while j < n and code[j] != qq:
                                j += 2 if code[j] == '\\' else 1
                        j += 1
                    parts.append(None); continue
                if q != '`' and d == '\n': break
                buf.append(d); j += 1
            parts.append(''.join(buf))
            before = code[max(0, i - 60):i]
            out.append((parts, before))
            i = j + 1; prev_sig = ')'; continue
        if not c.isspace(): prev_sig = c
        i += 1
    return out

UI_CONTEXT = re.compile(r"""(\b(text|title|label|placeholder|html|help|desc|description|tip|hint|msg|message|name|caption|heading|sub|note|confirm|cancel|ok|yes|no|button|btn)\s*:\s*$)|(['"](aria-label|title|placeholder|data-tip)['"]\s*:\s*$)|((textContent|innerText|innerHTML|title|placeholder|ariaLabel|value)\s*[+]?=\s*$)|((toast|say|ask|confirm|alert|prompt|GW_ASK|GW_CONFIRM|GW_DIALOG|dialog|setAttribute\(\s*['"](title|aria-label|placeholder)['"]\s*,|createTextNode|append|prepend|after|before|Notice|note|warn|info|busy|status|setStatus|showMessage|flash|snack|tell|explain)\s*\(\s*$)|(\[\s*$)|(,\s*$)|(\?\s*$)|(:\s*$)|(\|\|\s*$)""")

def strings_from_js(code, src):
    found = []
    for parts, before in js_strings(code):
        ui = bool(UI_CONTEXT.search(before.rstrip(' ')[-40:] + ('' if before.endswith(' ') else '')))
        if None in parts and not any('<' in (p or '') for p in parts):  # `words ${x} words`: one pattern with {0}, {1} ..
            k, pat = 0, ''
            for p in parts:
                if p is None: pat += '{%d}' % k; k += 1
                else: pat += p
            pat = norm(pat)
            lit = re.sub(r'\{\d+\}', '', pat)
            if looks_like_words(lit) and len(re.sub(r'[^A-Za-z]', '', lit)) >= 3 and ' ' in pat and not re.search(r'^[#.\[]|\[data-|[{};]\s*$|=>|\$\{|^L\{', pat) and re.search(r'[A-Za-z]{3,} [A-Za-z]{2,}|^[A-Z][a-z]+[: ]', lit): found.append((pat, 'pattern', src, ui))
        for p in parts:
            if p is None: continue
            if '<' in p and re.search(r'</?[a-zA-Z][^>]*>', p):
                for kind, t in html_pieces(p):
                    if looks_like_words(t): found.append((t, kind, src, ui))
            else:
                t = norm(p)
                if looks_like_words(t) and (ui or ' ' in t): found.append((t, 'js', src, ui))
    return found

def main():
    files = ['app.html'] + sorted(f for f in os.listdir(ROOT) if f.startswith(('gw-', 'gspark-', 'lan-')) and f.endswith('.js'))
    rows = {}
    for f in files:
        text = open(os.path.join(ROOT, f), encoding='utf-8').read()
        items = []
        if f.endswith('.html'):
            # the page's own markup (outside scripts and styles)
            markup = re.sub(r'<script\b[\s\S]*?</script>|<style\b[\s\S]*?</style>', ' ', text)
            items += [(t, k, f, True) for k, t in html_pieces(markup) if looks_like_words(t)]
            for m in re.finditer(r'<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)</script>', text):
                items += strings_from_js(m.group(1), f)
        else:
            items += strings_from_js(text, f)
        for t, kind, src, ui in items:
            r = rows.setdefault(t, {'s': t, 'kinds': set(), 'files': set(), 'ui': False, 'n': 0})
            r['kinds'].add(kind); r['files'].add(src); r['ui'] = r['ui'] or ui; r['n'] += 1
    # what people see: tools/i18n/seen.json (crawl.py) gives priority 1 (seen on screen) and 2 (in the page, not shown yet)
    seen = {}
    try:
        for x in json.load(open(os.path.join(ROOT, 'tools/i18n/seen.json'), encoding='utf-8')):
            if x['ctx'] in NOT_OURS or NOT_OURS_RE.search(x['s']) or NOISE.search(x['s']): continue
            p = 1 if x.get('vis') else 2
            if x['s'] not in seen or seen[x['s']]['p'] > p: seen[x['s']] = {'p': p, 'where': x['ctx']}
    except FileNotFoundError:
        pass
    out = []
    for t, r in rows.items():
        if 'pattern' in r['kinds']:
            out.append({'s': t, 'p': 3, 'pattern': True, 'where': sorted(r['files'])[0]}); continue
        if not r['ui'] and ' ' not in t: continue
        sn = seen.get(t)
        out.append({'s': t, 'p': sn['p'] if sn else 3, 'where': sn['where'] if sn else sorted(r['files'])[0]})
    have = {o['s'] for o in out}
    for t, sn in seen.items():  # seen on the page but built from pieces the scanner did not find
        if t not in have and not GENERATED.search(t): out.append({'s': t, 'p': sn['p'], 'where': sn['where']})
    out.sort(key=lambda r: (r['p'], r['s'].lower()))
    json.dump(out, open(os.path.join(ROOT, 'tools/i18n/strings-en.json'), 'w'), ensure_ascii=False, indent=0)
    n = lambda p: sum(1 for r in out if r['p'] == p and not r.get('pattern'))
    print('strings', len(out), 'priority 1 (seen):', n(1), ' 2 (in the page):', n(2), ' 3 (in the code):', n(3), ' patterns:', sum(1 for r in out if r.get('pattern')))

# areas whose words are not ZapWarp's own (extension lists), and words made from numbers or notes
NOT_OURS = {'#gw10LibList', '#gw10LibDlg', '#dynamicAiExtensionDock'}
NOT_OURS_RE = re.compile(r'^(G-Spark|ZapWarp|stage1|my variable|my list|Sprite\d*|costume\d+)$')
NOISE = re.compile(r'v\d+\.\d+\.\d+|^\{"|\*\*|Sparky\d+|gwarp\.local|^Delete \d+ Blocks$|\(\d+\)$|Untitled ZapWarp Game|^https?://|github\.com/')  # made from a number, name or version
GENERATED = re.compile(r'^\S+, step \d+$|step \d+\)$|, part \d+|^Part \d+|\d+ Hz$|^[A-G][#♯b♭]?\d$|^\d')

if __name__ == '__main__':
    main()
