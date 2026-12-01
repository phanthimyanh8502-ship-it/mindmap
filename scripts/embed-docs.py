#!/usr/bin/env python3
"""Nhúng tài liệu + sơ đồ chi tiết. Chạy lại mỗi khi sửa quy-trinh-nghiep-vu.md, input/README.md hoặc so-do-chi-tiet.html:
    python3 scripts/embed-docs.py

1. Mọi nghiep-vu/**/quy-trinh-nghiep-vu.md (+ input/README.md cùng thư mục) → mindmap-don-hang-v2.html và mindmap-don-hang.html (v1),
   giữa 2 dấu DOCS:BEGIN / DOCS:END.
2. Sơ đồ chi tiết: mỗi thư mục chủ thể có nghiep-vu/<thư mục>/so-do-chi-tiet.html (khối flowData = nguồn sự thật của sơ đồ).
   - Gom mọi flowData thành SUBJECT_FLOW trong mindmap-don-hang.html (giữa FLOWS:BEGIN / FLOWS:END).
   - Chép thư viện vẽ nghiep-vu/_so-do/ve-so-do.js vào mindmap-don-hang.html (giữa FLOWLIB:BEGIN / FLOWLIB:END).
   - Ghi tài liệu của thư mục + bảng mã chủ thể → thư mục vào chính file so-do-chi-tiet.html (giữa DOCS:BEGIN / DOCS:END).
"""
import json, pathlib, re
root = pathlib.Path(__file__).resolve().parent.parent
ct = root / 'nghiep-vu'
v1, v2 = root / 'mindmap-don-hang.html', root / 'mindmap-don-hang-v2.html'


def sub_once(s, pattern, repl, name):
    s, n = re.subn(pattern, lambda m: repl, s, flags=re.S)
    if n != 1:
        raise SystemExit(f'Không tìm thấy đúng 1 cặp dấu {pattern[:30]}… trong {name}')
    return s


def safe(text):  # nhúng vào trong <script>: không được có '</'
    return text.replace('</', '<\\/')


# ---- 1. Tài liệu → v1 + v2 ----
# Khóa = đường dẫn thư mục trong nghiep-vu/ (vd 05-GIAO-LAP-DAT/01-PHIEU-THI-CONG)
docs = {p.parent.relative_to(ct).as_posix(): p.read_text(encoding='utf-8') for p in sorted(ct.rglob('quy-trinh-nghiep-vu.md'))}
# Kèm input/README.md (danh sách tài liệu nhận được) với khóa "<thư mục>::input" — hiện ở khối 📥 của nút Tài liệu
for k in list(docs):
    inp = ct / k / 'input' / 'README.md'
    if inp.exists():
        docs[k + '::input'] = inp.read_text(encoding='utf-8')
block = '<!-- DOCS:BEGIN -->\n<script type="application/json" id="docsData">' + safe(json.dumps(docs, ensure_ascii=False)) + '</script>\n<!-- DOCS:END -->'
for html in (v2, v1):
    s = sub_once(html.read_text(encoding='utf-8'), r'<!-- DOCS:BEGIN -->.*?<!-- DOCS:END -->', block, html.name)
    html.write_text(s, encoding='utf-8')
    print(html.name + ':', f'đã nhúng {len(docs)} file tài liệu')

# ---- 2. Sơ đồ chi tiết ----
flows = {}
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
    for key in ('id', 'title', 'note', 'desc', 'nodes', 'edges'):
        if key not in f:
            raise SystemExit(f'{page.relative_to(root)}: flowData thiếu "{key}"')
    ids = {n[0] for n in f['nodes']}
    for e in f['edges']:
        if e[0] not in ids or e[1] not in ids:
            raise SystemExit(f'{page.relative_to(root)}: cạnh {e[0]} → {e[1]} trỏ tới ô không có')
    if f['id'] in flows:
        raise SystemExit(f'Trùng mã chủ thể "{f["id"]}" ở {folder} và {flows[f["id"]]["folder"]}')
    flows[f['id']] = f
index = {k: f['folder'] for k, f in flows.items()}

# 2a. Mỗi trang sơ đồ: tài liệu của thư mục + bảng mã → thư mục (để ô / link bấm sang trang khác)
for f in flows.values():
    page = ct / f['folder'] / 'so-do-chi-tiet.html'
    own = {'flow': docs.get(f['folder']), 'input': docs.get(f['folder'] + '::input')}
    blk = ('<!-- DOCS:BEGIN -->\n<script type="application/json" id="docsData">' + safe(json.dumps(own, ensure_ascii=False)) + '</script>\n'
           '<script type="application/json" id="flowIndex">' + safe(json.dumps(index, ensure_ascii=False)) + '</script>\n<!-- DOCS:END -->')
    page.write_text(sub_once(page.read_text(encoding='utf-8'), r'<!-- DOCS:BEGIN -->.*?<!-- DOCS:END -->', blk, page.name), encoding='utf-8')

# 2b. v1: thư viện vẽ + SUBJECT_FLOW
lib = (ct / '_so-do' / 've-so-do.js').read_text(encoding='utf-8')
if '</' in lib:
    raise SystemExit('ve-so-do.js có chuỗi "</": không nhúng được vào <script>')
s = v1.read_text(encoding='utf-8')
s = sub_once(s, r'/\* FLOWLIB:BEGIN.*?/\* FLOWLIB:END \*/',
             '/* FLOWLIB:BEGIN — chép từ nghiep-vu/_so-do/ve-so-do.js bởi scripts/embed-docs.py, không sửa tay */\n' + lib.rstrip() + '\n/* FLOWLIB:END */', v1.name)
s = sub_once(s, r'/\* FLOWS:BEGIN \*/.*?/\* FLOWS:END \*/',
             '/* FLOWS:BEGIN */\nconst SUBJECT_FLOW = ' + safe(json.dumps(flows, ensure_ascii=False)) + ';\n/* FLOWS:END */', v1.name)
v1.write_text(s, encoding='utf-8')
print(v1.name + ':', f'đã nhúng {len(flows)} sơ đồ chi tiết + thư viện vẽ; đã ghi tài liệu vào {len(flows)} file so-do-chi-tiet.html')
