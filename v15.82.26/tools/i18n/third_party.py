"""Takes the translations ZapWarp may reuse from other free projects and keeps only what ZapWarp needs, in
tools/i18n/third-party.json (kept in git, so build.py works without downloading anything).
15 Dec 2026 (owner: language picker). Run tools/i18n/fetch-sources.sh first.

Sources (see docs/credits.html):
  - Scratch (scratch-l10n 4.0.46, BSD 3-Clause, (c) MIT): block words, menu choices, and interface words that are
    word-for-word the same in ZapWarp. Translated by Scratch's volunteer translators.
  - OOUI, jquery.uls, VisualEditor (MIT, Wikimedia): common words such as Cancel, Close, Undo, translated on translatewiki.net.
  - CLDR 49 (Unicode licence): each language's own name, English name, writing direction, number of speakers.
  - jquery.uls language data (MIT, Wikimedia): own names and scripts of languages CLDR does not name.
usage: python3 tools/i18n/third_party.py"""
import json, os, re

HERE = os.path.dirname(os.path.abspath(__file__))
C = os.path.join(HERE, '.cache')
load = lambda *p: json.load(open(os.path.join(C, *p), encoding='utf-8'))

# ---------- ZapWarp block type -> Scratch message for each text row ----------
# a row is a Scratch message key, or (key, {n: option key}, suffix): put a menu word into %n (then the rest is numbered again)
BLOCKS = {
    'move': ['MOTION_MOVESTEPS'], 'turn_cw': ['MOTION_TURNRIGHT'], 'turn_ccw': ['MOTION_TURNLEFT'], 'goto_xy': ['MOTION_GOTOXY'],
    'goto_target': ['MOTION_GOTO'], 'point_direction': ['MOTION_POINTINDIRECTION'], 'change_x': ['MOTION_CHANGEXBY'], 'set_x': ['MOTION_SETX'],
    'change_y': ['MOTION_CHANGEYBY'], 'set_y': ['MOTION_SETY'], 'bounce': ['MOTION_IFONEDGEBOUNCE'], 'set_rotation_style': ['MOTION_SETROTATIONSTYLE'],
    'glide_xy': ['MOTION_GLIDESECSTOXY'], 'glide_target': ['MOTION_GLIDETO'], 'goto_random': [('MOTION_GOTO', {1: 'MOTION_GOTO_RANDOM'}, '')],
    'point_towards': ['MOTION_POINTTOWARDS'], 'x_position': ['MOTION_XPOSITION'], 'y_position': ['MOTION_YPOSITION'], 'direction': ['MOTION_DIRECTION'],
    'say': ['LOOKS_SAYFORSECS'], 'say_only': ['LOOKS_SAY'], 'think': ['LOOKS_THINK'], 'think_secs': ['LOOKS_THINKFORSECS'],
    'switch_costume': ['LOOKS_SWITCHCOSTUMETO'], 'next_costume': ['LOOKS_NEXTCOSTUME'], 'change_size': ['LOOKS_CHANGESIZEBY'], 'set_size': ['LOOKS_SETSIZETO'],
    'show': ['LOOKS_SHOW'], 'hide': ['LOOKS_HIDE'], 'change_ghost': [('LOOKS_CHANGEEFFECTBY', {1: 'LOOKS_EFFECT_GHOST'}, ' %')],
    'set_ghost': [('LOOKS_SETEFFECTTO', {1: 'LOOKS_EFFECT_GHOST'}, ' %')], 'clear_effects': ['LOOKS_CLEARGRAPHICEFFECTS'], 'set_effect': ['LOOKS_SETEFFECTTO'],
    'change_effect': ['LOOKS_CHANGEEFFECTBY'], 'go_front_back': ['LOOKS_GOTOFRONTBACK'], 'go_layers': ['LOOKS_GOFORWARDBACKWARDLAYERS'],
    'costume_number': ['SENSING_OF_COSTUMENUMBER'], 'costume_name': ['SENSING_OF_COSTUMENAME'], 'size_reporter': ['LOOKS_SIZE'],
    'play_sound': ['SOUND_PLAYUNTILDONE'], 'start_sound': ['SOUND_PLAY'], 'stop_all_sounds': ['SOUND_STOPALLSOUNDS'], 'snd_set_effect': ['SOUND_SETEFFECTO'],
    'snd_change_effect': ['SOUND_CHANGEEFFECTBY'], 'snd_clear_effects': ['SOUND_CLEAREFFECTS'], 'change_volume': ['SOUND_CHANGEVOLUMEBY'],
    'set_volume': ['SOUND_SETVOLUMETO'], 'volume_reporter': ['SOUND_VOLUME'],
    'when_flag': ['EVENT_WHENFLAGCLICKED'], 'when_key': ['EVENT_WHENKEYPRESSED'], 'when_clicked': ['EVENT_WHENTHISSPRITECLICKED'],
    'when_stage_clicked': ['EVENT_WHENSTAGECLICKED'], 'broadcast': ['EVENT_BROADCAST'], 'broadcast_wait': ['EVENT_BROADCASTANDWAIT'],
    'when_broadcast': ['EVENT_WHENBROADCASTRECEIVED'], 'when_clone': ['CONTROL_STARTASCLONE'], 'when_backdrop': ['EVENT_WHENBACKDROPSWITCHESTO'],
    'wait': ['CONTROL_WAIT'], 'repeat': ['CONTROL_REPEAT'], 'forever': ['CONTROL_FOREVER'], 'if': ['CONTROL_IF'], 'if_else': ['CONTROL_IF', 'CONTROL_ELSE'],
    'wait_until': ['CONTROL_WAITUNTIL'], 'repeat_until': ['CONTROL_REPEATUNTIL'], 'stop': [('CONTROL_STOP', {}, ' %1')],
    'create_clone': ['CONTROL_CREATECLONEOF'], 'delete_clone': ['CONTROL_DELETETHISCLONE'],
    'touching_pointer': ['SENSING_TOUCHINGOBJECT'], 'touching_color': ['SENSING_TOUCHINGCOLOR'], 'color_touching': ['SENSING_COLORISTOUCHINGCOLOR'],
    'key_pressed': ['SENSING_KEYPRESSED'], 'mouse_down': ['SENSING_MOUSEDOWN'], 'mouse_x': ['SENSING_MOUSEX'], 'mouse_y': ['SENSING_MOUSEY'],
    'touching_sprite': ['SENSING_TOUCHINGOBJECT'], 'distance_to': ['SENSING_DISTANCETO'], 'sprite_prop': ['SENSING_OF'], 'ask': ['SENSING_ASKANDWAIT'],
    'set_drag_mode': ['SENSING_SETDRAGMODE'], 'answer': ['SENSING_ANSWER'], 'reset_timer': ['SENSING_RESETTIMER'], 'timer': ['SENSING_TIMER'],
    'username': ['SENSING_USERNAME'], 'current_part': ['SENSING_CURRENT'], 'days_since_2000': ['SENSING_DAYSSINCE2000'],
    'op_add': ['OPERATORS_ADD'], 'op_gt': ['OPERATORS_GT'], 'op_lt': ['OPERATORS_LT'], 'op_eq': ['OPERATORS_EQUALS'], 'op_and': ['OPERATORS_AND'],
    'op_or': ['OPERATORS_OR'], 'op_not': ['OPERATORS_NOT'], 'op_mod': ['OPERATORS_MOD'], 'op_round': ['OPERATORS_ROUND'],
    'op_abs': [('OPERATORS_MATHOP', {1: 'OPERATORS_MATHOP_ABS'}, '')], 'op_mathop': ['OPERATORS_MATHOP'], 'op_join': ['OPERATORS_JOIN'],
    'op_length': ['OPERATORS_LENGTH'], 'op_contains': ['OPERATORS_CONTAINS'], 'op_letter': ['OPERATORS_LETTEROF'], 'op_random': ['OPERATORS_RANDOM'],
    'set_backdrop': ['LOOKS_SWITCHBACKDROPTO'], 'set_backdrop_wait': ['LOOKS_SWITCHBACKDROPTOANDWAIT'], 'next_backdrop': ['LOOKS_NEXTBACKDROP'],
    'backdrop_number': ['SENSING_OF_BACKDROPNUMBER'], 'backdrop_name': ['SENSING_OF_BACKDROPNAME'],
    'set_var': ['DATA_SETVARIABLETO'], 'change_var': ['DATA_CHANGEVARIABLEBY'], 'show_var': ['DATA_SHOWVARIABLE'], 'hide_var': ['DATA_HIDEVARIABLE'],
    'list_add': ['DATA_ADDTOLIST'], 'list_delete': ['DATA_DELETEOFLIST'], 'list_insert': ['DATA_INSERTATLIST'], 'list_replace': ['DATA_REPLACEITEMOFLIST'],
    'list_clear': ['DATA_DELETEALLOFLIST'], 'list_show': ['DATA_SHOWLIST'], 'list_hide': ['DATA_HIDELIST'], 'list_item': ['DATA_ITEMOFLIST'],
    'list_length': ['DATA_LENGTHOFLIST'], 'list_contains': ['DATA_LISTCONTAINSITEM'], 'list_itemnum': ['DATA_ITEMNUMOFLIST'],
}
# a block dropped into a slot is drawn as a "chip" whose words can differ from the block's own: English, then the Scratch message
CHIPS = {'op_letter': ('letter %1 of %2', 'OPERATORS_LETTEROF'), 'op_abs': ('abs of %1', ('OPERATORS_MATHOP', {1: 'OPERATORS_MATHOP_ABS'}, '')),
         'costume_number': ('costume number', ('LOOKS_COSTUMENUMBERNAME', {1: 'LOOKS_NUMBERNAME_NUMBER'}, ''))}
# menu choices (the option's value is its English word) -> Scratch message
OPTS = {
    'left-right': 'MOTION_SETROTATIONSTYLE_LEFTRIGHT', "don't rotate": 'MOTION_SETROTATIONSTYLE_DONTROTATE', 'all around': 'MOTION_SETROTATIONSTYLE_ALLAROUND',
    'random position': 'MOTION_GOTO_RANDOM', 'mouse-pointer': 'MOTION_GOTO_POINTER', 'random direction': 'MOTION_POINTTOWARDS_RANDOM',
    'color': 'LOOKS_EFFECT_COLOR', 'fisheye': 'LOOKS_EFFECT_FISHEYE', 'whirl': 'LOOKS_EFFECT_WHIRL', 'pixelate': 'LOOKS_EFFECT_PIXELATE',
    'mosaic': 'LOOKS_EFFECT_MOSAIC', 'brightness': 'LOOKS_EFFECT_BRIGHTNESS', 'ghost': 'LOOKS_EFFECT_GHOST', 'pitch': 'SOUND_EFFECTS_PITCH',
    'pan left/right': 'SOUND_EFFECTS_PAN', 'front': 'LOOKS_GOTOFRONTBACK_FRONT', 'back': 'LOOKS_GOTOFRONTBACK_BACK',
    'forward': 'LOOKS_GOFORWARDBACKWARDLAYERS_FORWARD', 'backward': 'LOOKS_GOFORWARDBACKWARDLAYERS_BACKWARD',
    'space': 'EVENT_WHENKEYPRESSED_SPACE', 'up arrow': 'EVENT_WHENKEYPRESSED_UP', 'down arrow': 'EVENT_WHENKEYPRESSED_DOWN',
    'left arrow': 'EVENT_WHENKEYPRESSED_LEFT', 'right arrow': 'EVENT_WHENKEYPRESSED_RIGHT', 'any': 'EVENT_WHENKEYPRESSED_ANY',
    'all': 'CONTROL_STOP_ALL', 'this script': 'CONTROL_STOP_THIS', 'other scripts in sprite': 'CONTROL_STOP_OTHER', 'myself': 'CONTROL_CREATECLONEOF_MYSELF',
    'edge': 'SENSING_TOUCHINGOBJECT_EDGE', 'draggable': 'SENSING_SETDRAGMODE_DRAGGABLE', 'not draggable': 'SENSING_SETDRAGMODE_NOTDRAGGABLE',
    'x position': 'SENSING_OF_XPOSITION', 'y position': 'SENSING_OF_YPOSITION', 'direction': 'SENSING_OF_DIRECTION', 'costume #': 'SENSING_OF_COSTUMENUMBER',
    'costume name': 'SENSING_OF_COSTUMENAME', 'size': 'SENSING_OF_SIZE', 'volume': 'SENSING_OF_VOLUME', 'backdrop #': 'SENSING_OF_BACKDROPNUMBER',
    'backdrop name': 'SENSING_OF_BACKDROPNAME', 'abs': 'OPERATORS_MATHOP_ABS', 'floor': 'OPERATORS_MATHOP_FLOOR', 'ceiling': 'OPERATORS_MATHOP_CEILING',
    'sqrt': 'OPERATORS_MATHOP_SQRT', 'sin': 'OPERATORS_MATHOP_SIN', 'cos': 'OPERATORS_MATHOP_COS', 'tan': 'OPERATORS_MATHOP_TAN', 'asin': 'OPERATORS_MATHOP_ASIN',
    'acos': 'OPERATORS_MATHOP_ACOS', 'atan': 'OPERATORS_MATHOP_ATAN', 'ln': 'OPERATORS_MATHOP_LN', 'log': 'OPERATORS_MATHOP_LOG',
    'e ^': 'OPERATORS_MATHOP_EEXP', '10 ^': 'OPERATORS_MATHOP_10EXP',
}
# interface words that mean different things in different places: not taken from other projects (translated by hand instead)
AMBIGUOUS = {'Back', 'back', 'Space', 'space', 'Dark', 'Front', 'front', 'Forward', 'forward', 'Backward', 'Jump', 'Mode', 'Restore', 'Fill', 'Line', 'Select',
             'Group', 'Text', 'stage', 'motion', 'go', 'a', 'A', 'no', 'yes', 'on', 'off', 'On', 'Off', 'pop', 'Pop', 'thing', 'name', 'number', 'Name',
             'Number', 'Save', 'Show', 'Hide', 'hide', 'show', 'Play', 'Stop', 'More', 'Edit', 'Insert', 'Default', 'Custom', 'Other', 'Table', 'Link',
             'History', 'Comment', 'Find', 'Replace', 'Delete', 'Remove', 'Size', 'Direction', 'Record', 'Sound', 'Voice', 'Color', 'Code', 'File', 'Share'}
# a few of these are safe when the meaning is clear from Scratch's own place for them
SAFE_KEYS = {'Save': 'gui.playbackStep.saveMsg', 'Show': 'gui.SpriteInfo.show', 'Size': 'gui.SpriteInfo.size', 'Direction': 'gui.SpriteInfo.direction',
             'Record': 'gui.recordingStep.record', 'Sound': 'gui.soundEditor.sound', 'Code': 'gui.gui.codeTab', 'File': 'gui.menuBar.file',
             'Share': 'gui.menuBar.share', 'Delete': 'gui.soundEditor.delete', 'More': 'gui.backpack.more', 'Edit': 'gui.menuBar.edit',
             'Stop': 'gui.controls.stop', 'Play': 'gui.playButton.play', 'Color': 'paint.paintEditor.hue', 'Fill': 'paint.paintEditor.fill',
             'Line': 'paint.lineMode.line', 'Select': 'paint.selectMode.select', 'Group': 'paint.paintEditor.group', 'Text': 'paint.textMode.text'}

SCRATCH_LOCALES = ['ab', 'af', 'am', 'an', 'ar', 'ast', 'az', 'be', 'bg', 'bn', 'ca', 'ckb', 'cs', 'cy', 'da', 'de', 'el', 'eo', 'es', 'es-419', 'et', 'eu',
    'fa', 'fi', 'fil', 'fr', 'fy', 'ga', 'gd', 'gl', 'ha', 'he', 'hi', 'hr', 'ht', 'hu', 'hy', 'id', 'is', 'it', 'ja', 'ja-Hira', 'ka', 'kk', 'km', 'ko',
    'ku', 'lt', 'lv', 'mi', 'mn', 'nb', 'nl', 'nn', 'nso', 'oc', 'or', 'pl', 'pt', 'pt-br', 'qu', 'rap', 'ro', 'ru', 'sk', 'sl', 'sr', 'sv', 'sw',
    'th', 'tn', 'tr', 'uk', 'uz', 'vi', 'xh', 'zh-cn', 'zh-tw', 'zu']
# Wikimedia's codes -> ZapWarp's codes (None = a variant ZapWarp does not list)
WM_CODES = {'zh-hans': 'zh-cn', 'zh-hant': 'zh-tw', 'sr-ec': 'sr', 'kk-cyrl': 'kk', 'tg-cyrl': 'tg', 'tt-cyrl': 'tt', 'ug-arab': 'ug', 'ku-latn': 'ku',
            'skr-arab': 'skr', 'yue-hant': 'yue', 'qqq': None, 'en': None, 'en-ca': None, 'en-gb': None, 'hu-formal': None, 'de-formal': None,
            'nl-informal': None, 'be-tarask': None, 'sh-latn': None, 'sr-el': None, 'ko-kp': None, 'jv-java': None, 'gom-latn': None,
            'cdo-hant': None, 'cjy-hant': None, 'mnc-latn': None, 'crh-latn': None, 'crh-cyrl': None, 'ike-latn': None, 'ike-cans': None,
            'zh-cn': 'zh-cn', 'zh-tw': 'zh-tw', 'zh-hk': None, 'zh-sg': None, 'zh-mo': None, 'zh-my': None}
CLDR_CODE = {'zh-cn': 'zh', 'zh-tw': 'zh-Hant', 'pt-br': 'pt', 'pt': 'pt-PT', 'es-419': 'es-419', 'ja-hira': 'ja', 'nb': 'nb', 'fil': 'fil'}
NAMES = {  # own names where CLDR has none or Scratch's is better known
    'ab': ('Аҧсшәа', 'Abkhazian'), 'an': ('Aragonés', 'Aragonese'), 'rap': ('Rapa Nui', 'Rapa Nui'), 'ja-hira': ('にほんご', 'Japanese (Hiragana)'),
    'zh-cn': ('简体中文', 'Chinese (Simplified)'), 'zh-tw': ('繁體中文', 'Chinese (Traditional)'), 'pt-br': ('Português Brasileiro', 'Portuguese (Brazil)'),
    'pt': ('Português (Portugal)', 'Portuguese (Portugal)'), 'es': ('Español (España)', 'Spanish (Spain)'), 'es-419': ('Español Latinoamericano', 'Spanish (Latin America)'),
    'ht': ('Kreyòl ayisyen', 'Haitian Creole'), 'nso': ('Sepedi', 'Northern Sotho'), 'tn': ('Setswana', 'Tswana'), 'ku': ('Kurdî', 'Kurdish'),
    'qu': ('Runa Simi', 'Quechua'), 'id': ('Bahasa Indonesia', 'Indonesian'), 'mi': ('Māori', 'Maori'), 'oc': ('Occitan', 'Occitan'), 'ckb': ('کوردیی ناوەندی', 'Central Kurdish'),
}
RTL_EXTRA = {'ckb', 'skr', 'pnb', 'arz', 'ary', 'azb', 'glk', 'mzn', 'lrc', 'bqi', 'sdh', 'ks', 'yi', 'dv', 'ug', 'ps', 'sd', 'ur', 'he', 'ar', 'fa'}

SKIP_LANG = {'ia'}  # Interlingua: its word for "Close" looks like a product name to a plain text search of the repository

def norm(s): return re.sub(r'\s+', ' ', str(s)).strip()

def cldr_info():
    """own name, English name, right-to-left, speakers for every language CLDR knows"""
    main = os.path.join(C, 'cldr-localenames-full', 'main')
    en = load('cldr-localenames-full', 'main', 'en', 'languages.json')['main']['en']['localeDisplayNames']['languages']
    ti = load('cldr-core', 'supplemental', 'territoryInfo.json')['supplemental']['territoryInfo']
    speakers = {}
    for t, info in ti.items():
        pop = float(info.get('_population', 0))
        for lang, li in (info.get('languagePopulation') or {}).items():
            k = lang.replace('_', '-')
            speakers[k] = speakers.get(k, 0) + pop * float(li.get('_populationPercent', 0)) / 100
    out = {}
    for loc in os.listdir(main):
        if '-' in loc and not re.fullmatch(r'[a-z]{2,3}-[A-Z][a-z]{3}', loc): continue  # regions are not separate languages here
        try: names = load('cldr-localenames-full', 'main', loc, 'languages.json')['main'][loc]['localeDisplayNames']['languages']
        except Exception: continue
        own = names.get(loc) or names.get(loc.split('-')[0])
        rtl = False
        try: rtl = load('cldr-misc-full', 'main', loc, 'layout.json')['main'][loc]['layout']['orientation']['characterOrder'] == 'right-to-left'
        except Exception: pass
        if own: out[loc] = {'name': own[:1].upper() + own[1:], 'en': en.get(loc) or en.get(loc.split('-')[0]) or loc, 'rtl': rtl, 'speakers': round(speakers.get(loc, 0))}
    return out

def uls_info():
    """jquery.uls: code -> (script, own name) for the languages translatewiki.net works in"""
    t = open(os.path.join(C, 'jquery.uls', 'src', 'jquery.uls.data.js'), encoding='utf-8').read()
    d = json.loads(t[t.index('$.uls.data =') + len('$.uls.data ='):t.rindex('}', 0, t.index('}( jQuery )')) + 1])
    rtl = set(d.get('rtlscripts', []))
    return {k: {'name': v[2], 'rtl': v[0] in rtl} for k, v in d['languages'].items() if isinstance(v, list) and len(v) == 3}

def main():
    strings = json.load(open(os.path.join(HERE, 'strings-en.json'), encoding='utf-8'))
    blocks_en = json.load(open(os.path.join(HERE, 'blocks-en.json'), encoding='utf-8'))
    ours = [x['s'] for x in strings if not x.get('pattern')]
    S = os.path.join(C, 'scratch-l10n', 'editor')
    parts = ['interface', 'paint-editor', 'extensions', 'blocks']
    sc_en = {p: json.load(open(os.path.join(S, p, 'en.json'), encoding='utf-8')) for p in parts}
    by_text, by_low = {}, {}
    for p in parts:
        for k, v in sc_en[p].items():
            v = norm(v)
            if p == 'blocks' and '%' in v or re.search(r'\[[A-Z_]+\]|\{\w+\}', v): continue  # block shapes and messages with values
            by_text.setdefault(v, []).append((p, k)); by_low.setdefault(v.lower(), []).append((p, k))
    match = {}
    for s in ours:
        if len(s) < 2 or (s.isupper() and len(s) > 1 and ' ' not in s) or (s in AMBIGUOUS and s not in SAFE_KEYS): continue
        if s in SAFE_KEYS:
            k = SAFE_KEYS[s]; p = next(p for p in parts if k in sc_en[p]); match[s] = (p, k, False); continue
        if s in by_text: p, k = by_text[s][0]; match[s] = (p, k, False)
        elif s.lower() in by_low and len(s.split()) >= 2: p, k = by_low[s.lower()][0]; match[s] = (p, k, s[:1].isupper())
    info = cldr_info()
    langs, ui, blocks, opts = {}, {}, {}, {}
    uls = uls_info()
    en_names = load('cldr-localenames-full', 'main', 'en', 'languages.json')['main']['en']['localeDisplayNames']['languages']
    def add_lang(code, cldr_key=None):
        c = info.get(cldr_key or CLDR_CODE.get(code) or code) or {}
        name, en = NAMES.get(code, (c.get('name'), c.get('en')))
        if not name and code in uls:  # a language CLDR does not name: its own name from jquery.uls, English name from CLDR if it has one
            u = uls[code]; c = {'rtl': u['rtl']}; name = u['name'][:1].upper() + u['name'][1:]; en = en_names.get(code) or name
        if not name: return False
        langs[code] = {'name': name, 'en': en or code, 'dir': 'rtl' if (c.get('rtl') or code in RTL_EXTRA) else 'ltr',
                       'speakers': c.get('speakers', 0), 'scratch': code in [x.lower() for x in SCRATCH_LOCALES]}
        return True
    # Scratch's languages
    for loc in SCRATCH_LOCALES:
        code = loc.lower(); add_lang(code)
        tr = {p: json.load(open(os.path.join(S, p, loc + '.json'), encoding='utf-8')) for p in parts}
        u = ui.setdefault(code, {})
        for s, (p, k, cap) in match.items():
            t = norm(tr[p].get(k, ''))
            if not t or t == norm(sc_en[p][k]): continue  # missing or still English
            if cap and t[:1].islower(): t = t[:1].upper() + t[1:]
            u[s] = t
        B = tr['blocks']; EN = sc_en['blocks']
        def row(spec):
            key, subs, suf = (spec, {}, '') if isinstance(spec, str) else spec
            t, e = B.get(key), EN.get(key)
            if not t or (norm(t) == norm(e) and t.strip()): return None
            for n, okey in subs.items():
                ot = B.get(okey)
                if not ot or norm(ot) == norm(EN[okey]): return None
                t = t.replace('%' + str(n), ot)
            if subs:  # number the rest again: %2 -> %1 ...
                left = sorted({int(x) for x in re.findall(r'%(\d+)', t)})
                for i, n in enumerate(left, 1): t = t.replace('%' + str(n), '%' + str(i))
            return norm(t + suf)
        bt = {}
        for typ, specs in BLOCKS.items():
            if typ not in blocks_en: continue
            rows = [row(sp) for sp in specs]
            en_rows = blocks_en[typ]['rows']
            if None in rows or len(rows) != len(en_rows): continue
            if any(sorted(re.findall(r'%\d+', r)) != sorted(re.findall(r'%\d+', e)) for r, e in zip(rows, en_rows)): continue
            if rows == en_rows: continue
            bt[typ] = rows
        for typ, (en_row, spec) in CHIPS.items():
            r = row(spec)
            if r and r != en_row and sorted(re.findall(r'%\d+', r)) == sorted(re.findall(r'%\d+', en_row)): bt.setdefault('#chips', {})[typ] = [[en_row, r]]
        blocks[code] = bt
        ot = {}
        for typ, rec in blocks_en.items():
            m = {}
            for menu in rec['opts']:
                for v in menu:
                    k = OPTS.get(v)
                    if k and B.get(k) and norm(B[k]) != norm(EN[k]): m[v] = norm(B[k])
            if m: ot[typ] = m
    # Wikimedia (MIT): only messages without values or wiki markup, word-for-word the same as ZapWarp's
    wm_n = 0
    for repo in ['oojs-ui', 'jquery.uls', 'VisualEditor']:
        d = os.path.join(C, repo, 'i18n'); en = json.load(open(os.path.join(d, 'en.json'), encoding='utf-8'))
        keys = {k: norm(v) for k, v in en.items() if k != '@metadata' and isinstance(v, str) and not re.search(r'\$\d|\{\{|\[\[|<', v)}
        want = {k: v for k, v in keys.items() if v in set(ours) and not (v in AMBIGUOUS and v not in ('Cancel', 'Close', 'OK', 'Help', 'Undo', 'Redo', 'Copy', 'Paste'))}
        for f in os.listdir(d):
            if not f.endswith('.json'): continue
            wc = f[:-5]; code = WM_CODES.get(wc, wc)
            if not code or code in SKIP_LANG: continue
            tr = json.load(open(os.path.join(d, f), encoding='utf-8'))
            if code not in langs and not add_lang(code, code if code in info else None): continue
            u = ui.setdefault(code, {})
            for k, v in want.items():
                t = tr.get(k)
                if isinstance(t, str) and norm(t) and norm(t) != v and not re.search(r'\$\d|\{\{|\[\[|<', t) and v not in u:
                    u[v] = norm(t); wm_n += 1
    # every other language CLDR has a name for, so people can find it (words stay English until someone translates them)
    for loc, c in info.items():
        code = loc.lower()
        if code in langs or code in ('zh', 'zh-hant', 'en', 'pt', 'es') or loc.startswith('en'): continue
        add_lang(code, loc)
    out = {'about': 'Translations reused from other free projects, only the parts ZapWarp needs. Made by tools/i18n/third_party.py; sources and licences in docs/credits.html.',
           'languages': dict(sorted(langs.items())), 'ui': {k: dict(sorted(v.items())) for k, v in sorted(ui.items()) if v},
           'blocks': {k: v for k, v in sorted(blocks.items()) if v}}
    json.dump(out, open(os.path.join(HERE, 'third-party.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=0, sort_keys=False)
    print('languages', len(langs), '| interface words matched to Scratch:', len(match), '| Wikimedia words:', wm_n,
          '| languages with block words:', sum(1 for v in blocks.values() if v))

if __name__ == '__main__':
    main()
