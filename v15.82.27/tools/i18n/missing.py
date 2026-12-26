"""Lists the English words a language does not have yet, most important first, so translating can go on.
15 Dec 2026 (owner: language picker).
usage: python3 tools/i18n/missing.py                 how complete every language is (one line each)
       python3 tools/i18n/missing.py fr              the missing words for French (priority 1 first)
       python3 tools/i18n/missing.py fr --todo 200   also writes tools/i18n/todo/fr.json with the 200 most important missing
                                                     words (and blocks) to fill in; copy the filled lines into tools/i18n/hand/fr.json
Then run tools/i18n/build.py again."""
import json, os, re, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from build import HERE, OUT, SAME, load

def main():
    strings = load(os.path.join(HERE, 'strings-en.json'), [])
    blocks_en = load(os.path.join(HERE, 'blocks-en.json'), {})
    index = load(os.path.join(OUT, 'index.json'), {'languages': []})
    if len(sys.argv) < 2:
        print('%-9s %-32s %5s %6s %7s %6s' % ('code', 'language', 'all', 'menus', 'blocks', 'words'))
        for l in index['languages']:
            print('%-9s %-32s %4d%% %5d%% %6d%% %6d' % (l['code'], l['en'][:32], l['pct'], l['uiPct'], l['blocksPct'], l['words']))
        return
    code = sys.argv[1]
    pack = load(os.path.join(OUT, code + '.json'), {'ui': {}, 'pat': {}, 'blocks': {}})
    have = set(pack['ui']) | set(pack.get('pat', {}))
    miss = [x for x in strings if x['s'] not in have and not SAME.match(x['s'])]
    mb = [t for t, r in blocks_en.items() if t not in pack.get('blocks', {}) and any(re.search(r'[^\W\d_]{2,}', re.sub(r'%\d+', '', row)) for row in r['rows'])
          and t not in ('get_var', 'list_contents', 'define_custom', 'call_custom')]
    for p in (1, 2, 3):
        part = [x for x in miss if x['p'] == p]
        print('priority %d: %d missing' % (p, len(part)))
        for x in part[:40 if p == 1 else 10]: print('   ', x['s'][:110])
    print('blocks: %d missing' % len(mb), ', '.join(mb[:30]))
    if '--todo' in sys.argv:
        n = int(sys.argv[sys.argv.index('--todo') + 1]) if len(sys.argv) > sys.argv.index('--todo') + 1 else 200
        os.makedirs(os.path.join(HERE, 'todo'), exist_ok=True)
        todo = {'ui': {x['s']: '' for x in miss[:n]}, 'blocks': {t: ['' for _ in blocks_en[t]['rows']] for t in mb},
                'help': 'Fill in the empty texts, keep %1 %2 and {0} {1} as they are, then copy the filled lines into tools/i18n/hand/' + code + '.json and run tools/i18n/build.py.',
                'english_blocks': {t: blocks_en[t]['rows'] for t in mb}}
        p = os.path.join(HERE, 'todo', code + '.json')
        json.dump(todo, open(p, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
        print('wrote', p)

if __name__ == '__main__':
    main()
