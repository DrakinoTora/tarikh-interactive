# Jalankan setelah mengubah ../kisah-badr.md atau ../kisah-uhud.md:   python perbarui-kisah.py
# 1) Menyalin isi md ke data/<kisah>/kisah.js (browser tidak bisa membaca .md langsung dari file://).
# 2) Mengecek jumlah baris naskah (data/<kisah>/naskah.js) per bagian sama dengan jumlah butir md.
import json, pathlib, re
here = pathlib.Path(__file__).resolve().parent
for key in re.findall(r"\{key:'([\w-]+)'", (here / 'data' / 'daftar.js').read_text(encoding='utf-8').split('window.KISAH=')[1]):
    print('==', key)
    md = (here.parent / f'kisah-{key}.md').read_text(encoding='utf-8')
    d = here / 'data' / key
    (d / 'kisah.js').write_text(f"/* dibuat otomatis dari ../kisah-{key}.md oleh perbarui-kisah.py — jangan diedit langsung */\nK('{key}').md = " + json.dumps(md, ensure_ascii=False) + ';\n', encoding='utf-8')
    print(f'   data/{key}/kisah.js diperbarui')
    secs, cur = {}, None
    for l in md.splitlines():
        m = re.match(r'^##\s+(\d+)\.', l)
        if m: cur = m.group(1); secs[cur] = 0; continue
        if re.match(r'^\*\*(Catatan sumber|Teks Arab ayat)\*\*', l): break  # lampiran tidak masuk slide
        if cur and (re.match(r'^\s*-\s+', l) or l.startswith('>')): secs[cur] += 1
    dsl = (d / 'naskah.js').read_text(encoding='utf-8')
    dsl = dsl[dsl.index('String.raw`') + 11:]
    blk, k = {}, None
    for l in dsl.splitlines():
        t = l.strip()
        if not t or t.startswith('`') or t.startswith('//'): continue
        m = re.match(r'^==\s*(\S+)', t)
        if m: k = m.group(1); blk[k] = []; continue
        if k: blk[k].append(t)
    bad = [(k, v, len(blk.get(k, []))) for k, v in secs.items() if v != len(blk.get(k, []))]
    if bad:
        print('   PERHATIAN — jumlah baris naskah tidak cocok (bagian, butir md, baris naskah):')
        for b in bad: print('     ', b)
    else:
        print('   naskah cocok dengan md:', sum(secs.values()), 'baris')
