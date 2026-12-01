#!/usr/bin/env python3
"""Nhúng tài liệu + sơ đồ chi tiết. Chạy lại mỗi khi sửa quy-trinh-nghiep-vu.md, input/README.md hoặc so-do-chi-tiet.html:
    python3 scripts/embed-docs.py

1. Mọi nghiep-vu/**/quy-trinh-nghiep-vu.md (+ input/README.md cùng thư mục) → mindmap-don-hang-v2.html, giữa 2 dấu DOCS:BEGIN / DOCS:END.
2. Sơ đồ chi tiết: mỗi thư mục chủ thể có nghiep-vu/<thư mục>/so-do-chi-tiet.html (khối flowData = nguồn sự thật của sơ đồ).
   - Kiểm flowData của từng trang, sinh bảng DETAIL_PAGES (mã chủ thể / tab → thư mục) trong mindmap-don-hang-v2.html (giữa FLOWS:BEGIN / FLOWS:END):
     v2 không giữ dữ liệu sơ đồ chi tiết, bấm xem chi tiết là popup hiện nguyên trang so-do-chi-tiet.html.
   - Chép thư viện vẽ nghiep-vu/so-do-chung/ve-so-do.js vào mindmap-don-hang-v2.html (giữa FLOWLIB:BEGIN / FLOWLIB:END) — v2 còn dùng để vẽ sơ đồ kênh bán.
   - Ghi tài liệu của thư mục + bảng mã chủ thể → thư mục vào chính file so-do-chi-tiet.html (giữa DOCS:BEGIN / DOCS:END).
"""
import json, pathlib, re
root = pathlib.Path(__file__).resolve().parent.parent
ct = root / 'nghiep-vu'
v2 = root / 'mindmap-don-hang-v2.html'


def sub_once(s, pattern, repl, name):
    s, n = re.subn(pattern, lambda m: repl, s, flags=re.S)
    if n != 1:
        raise SystemExit(f'Không tìm thấy đúng 1 cặp dấu {pattern[:30]}… trong {name}')
    return s


def safe(text):  # nhúng vào trong <script>: không được có '</'
    return text.replace('</', '<\\/')


# ---- 1. Tài liệu → v2 ----
# Khóa = đường dẫn thư mục trong nghiep-vu/ (vd 05-GIAO-LAP-DAT/01-PHIEU-THI-CONG)
docs = {p.parent.relative_to(ct).as_posix(): p.read_text(encoding='utf-8') for p in sorted(ct.rglob('quy-trinh-nghiep-vu.md'))}
# Kèm input/README.md (danh sách tài liệu nhận được) với khóa "<thư mục>::input" — hiện ở khối 📥 của nút Tài liệu
for k in list(docs):
    inp = ct / k / 'input' / 'README.md'
    if inp.exists():
        docs[k + '::input'] = inp.read_text(encoding='utf-8')
block = '<!-- DOCS:BEGIN -->\n<script type="application/json" id="docsData">' + safe(json.dumps(docs, ensure_ascii=False)) + '</script>\n<!-- DOCS:END -->'
s = sub_once(v2.read_text(encoding='utf-8'), r'<!-- DOCS:BEGIN -->.*?<!-- DOCS:END -->', block, v2.name)
v2.write_text(s, encoding='utf-8')
print(v2.name + ':', f'đã nhúng {len(docs)} file tài liệu')

# ---- 2. Sơ đồ chi tiết ----
flows, aliases = {}, {}
for page in sorted(ct.rglob('so-do-chi-tiet.html')):
    folder = page.parent.relative_to(ct).as_posix()
    m = re.search(r'<script type="application/json" id="flowData">(.*?)</script>', page.read_text(encoding='utf-8'), re.S)
    if not m:
        raise SystemExit(f'{page.relative_to(root)}: thiếu khối flowData')
    try:
        f = json.loads(m.group(1))
    except json.JSONDecodeError as e:
        raise SystemExit(f'{page.relative_to(root)}: flowData không phải JSON hợp lệ — {e}')
    if f.get('folder') != folder:
        raise SystemExit(f'{page.relative_to(root)}: "folder" phải là "{folder}"')
    if 'title' not in f:
        raise SystemExit(f'{page.relative_to(root)}: flowData thiếu "title"')
    # Sơ đồ chính + từng tab → 1 mục SUBJECT_FLOW mỗi cái (tab mang folder, title, tab để popup ghi nguồn và mở đúng tab)
    main = {k: v for k, v in f.items() if k != 'tabs'}
    parts = [main] + [dict(t, folder=folder, title=f['title']) for t in f.get('tabs', [])]
    for d in parts:
        for key in ('id', 'note', 'desc', 'nodes', 'edges'):
            if key not in d:
                raise SystemExit(f'{page.relative_to(root)}: sơ đồ {d.get("id", "?")} thiếu "{key}"')
        ids = {n[0] for n in d['nodes']}
        for e in d['edges']:
            if e[0] not in ids or e[1] not in ids:
                raise SystemExit(f'{page.relative_to(root)}: sơ đồ {d["id"]}: cạnh {e[0]} → {e[1]} trỏ tới ô không có')
        if d['id'] in flows:
            raise SystemExit(f'Trùng mã sơ đồ "{d["id"]}" ở {folder} và {flows[d["id"]]["folder"]}')
        flows[d['id']] = d
    for a in f.get('aliases', []):
        aliases[a] = f['id']
# Bảng mã → { folder, tab } cho trang riêng (bấm ô sang trang / tab khác)
index = {k: {'folder': d['folder'], 'tab': d.get('tab')} for k, d in flows.items()}
index.update({a: index[k] for a, k in aliases.items()})

# 2a. Mỗi trang sơ đồ: tài liệu của thư mục + bảng mã → thư mục (để ô / link bấm sang trang khác)
folders = sorted({d['folder'] for d in flows.values()})
for folder in folders:
    page = ct / folder / 'so-do-chi-tiet.html'
    own = {'flow': docs.get(folder), 'input': docs.get(folder + '::input')}
    blk = ('<!-- DOCS:BEGIN -->\n<script type="application/json" id="docsData">' + safe(json.dumps(own, ensure_ascii=False)) + '</script>\n'
           '<script type="application/json" id="flowIndex">' + safe(json.dumps(index, ensure_ascii=False)) + '</script>\n<!-- DOCS:END -->')
    page.write_text(sub_once(page.read_text(encoding='utf-8'), r'<!-- DOCS:BEGIN -->.*?<!-- DOCS:END -->', blk, page.name), encoding='utf-8')

# 2b. v2: thư viện vẽ + bảng mã → trang sơ đồ chi tiết
lib = (ct / 'so-do-chung' / 've-so-do.js').read_text(encoding='utf-8')
if '</' in lib:
    raise SystemExit('ve-so-do.js có chuỗi "</": không nhúng được vào <script>')
s = v2.read_text(encoding='utf-8')
s = sub_once(s, r'/\* FLOWLIB:BEGIN.*?/\* FLOWLIB:END \*/',
             '/* FLOWLIB:BEGIN — chép từ nghiep-vu/so-do-chung/ve-so-do.js bởi scripts/embed-docs.py, không sửa tay */\n' + lib.rstrip() + '\n/* FLOWLIB:END */', v2.name)
s = sub_once(s, r'/\* FLOWS:BEGIN \*/.*?/\* FLOWS:END \*/',
             '/* FLOWS:BEGIN */\nconst DETAIL_PAGES = ' + safe(json.dumps(index, ensure_ascii=False)) + ';\n/* FLOWS:END */', v2.name)
v2.write_text(s, encoding='utf-8')
print(v2.name + ':', f'bảng {len(index)} mã → trang sơ đồ chi tiết ({len(flows)} sơ đồ) + thư viện vẽ; đã ghi tài liệu vào {len(folders)} file so-do-chi-tiet.html')
