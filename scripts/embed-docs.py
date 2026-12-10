#!/usr/bin/env python3
"""Nhúng tài liệu + sơ đồ chi tiết. Chạy lại mỗi khi sửa quy-trinh-nghiep-vu.md, input/README.md hoặc so-do-chi-tiet.html:
    python3 scripts/embed-docs.py

1. v2 không giữ tài liệu: popup Thông tin hiện trang so-do-chi-tiet.html của thư mục (tab 📋 Tổng quan = tài liệu, 🔀 Workflow = sơ đồ).
   Script sinh bảng DOC_PAGES (thư mục → tiêu đề, có mục "Ý chính tài liệu" không) cho các thư mục có tài liệu gốc.
2. Sơ đồ chi tiết: mỗi thư mục chủ thể có nghiep-vu/<thư mục>/so-do-chi-tiet.html (khối flowData = nguồn sự thật của sơ đồ).
   - Kiểm flowData của từng trang, sinh bảng DETAIL_PAGES (mã chủ thể / tab → thư mục) trong mindmap-don-hang-v2.html (giữa FLOWS:BEGIN / FLOWS:END):
     v2 không giữ dữ liệu sơ đồ chi tiết, bấm xem chi tiết là popup hiện nguyên trang so-do-chi-tiet.html.
   - Chép thư viện vẽ nghiep-vu/so-do-chung/ve-so-do.js vào mindmap-don-hang-v2.html (giữa FLOWLIB:BEGIN / FLOWLIB:END) — v2 còn dùng để vẽ sơ đồ kênh bán.
   - Ghi tài liệu của thư mục + bảng mã chủ thể → thư mục vào chính file so-do-chi-tiet.html (giữa DOCS:BEGIN / DOCS:END).
"""
import json, pathlib, re
root = pathlib.Path(__file__).resolve().parent.parent
ct = root / 'nghiep-vu'
# Từ 10/12/2026 QC chỉ cập nhật bản lite (v2 giữ nguyên, không sinh lại): phần sinh tự động ghi vào lite
v2 = root / 'mindmap-don-hang-lite.html'


def sub_once(s, pattern, repl, name):
    s, n = re.subn(pattern, lambda m: repl, s, flags=re.S)
    if n != 1:
        raise SystemExit(f'Không tìm thấy đúng 1 cặp dấu {pattern[:30]}… trong {name}')
    return s


def safe(text):  # nhúng vào trong <script>: không được có '</'
    return text.replace('</', '<\\/')


# ---- 1. Tài liệu của từng thư mục ----
# Khóa = đường dẫn thư mục trong nghiep-vu/ (vd 05-GIAO-LAP-DAT/01-PHIEU-THI-CONG); "<thư mục>::input" = input/README.md
docs = {p.parent.relative_to(ct).as_posix(): p.read_text(encoding='utf-8') for p in sorted(ct.rglob('quy-trinh-nghiep-vu.md'))}
for k in list(docs):
    inp = ct / k / 'input' / 'README.md'
    if inp.exists():
        docs[k + '::input'] = inp.read_text(encoding='utf-8')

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
        for key in ('id', 'desc', 'nodes', 'edges'):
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
# Mô tả luồng của kênh bán có trang riêng (mã ch-…): mindmap hiện Tổng quan · Mục đích · Luồng chính ở thẻ Giới thiệu của tab 📋 Tổng quan
ch_desc = {}
for k, d in flows.items():
    if k.startswith('ch-') and d['folder'].startswith('01-DON-HANG/kenh-ban/'):
        ch_desc.setdefault(d['folder'], []).append({'id': k, 't': d.get('tab') or '', 'desc': d['desc']})
CH_FLOW_DESC = {}
for folder, lst in ch_desc.items():
    for x in lst:
        CH_FLOW_DESC.setdefault(lst[0]['id'], []).append({'t': x['t'], 'desc': x['desc']})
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

# 2a'. Gắn mã phiên bản (?v=<8 ký tự hash nội dung>) vào link CSS/JS chung trong từng trang: sửa giao diện là trình duyệt tải bản mới ngay,
#      không dùng bản lưu tạm (GitHub Pages cho lưu 10 phút)
import hashlib
ver = {f: hashlib.sha256((ct / 'so-do-chung' / f).read_bytes()).hexdigest()[:8] for f in ('so-do.css', 've-so-do.js', 'trang-so-do.js')}
for folder in folders:
    page = ct / folder / 'so-do-chi-tiet.html'
    s0 = page.read_text(encoding='utf-8')
    s1 = re.sub(r'(so-do-chung/(so-do\.css|ve-so-do\.js|trang-so-do\.js))(\?v=\w+)?', lambda m: m.group(1) + '?v=' + ver[m.group(2)], s0)
    if s1 != s0:
        page.write_text(s1, encoding='utf-8')

# 2b. Bảng tài liệu: thư mục có quy trình + tài liệu gốc (input/README.md nhắc .docx/.xlsx/.pdf, URD/PRD hoặc có ## Tool) và có trang sơ đồ
doc_pages = {}
for k, md in docs.items():
    if '::' in k:
        continue
    inp = docs.get(k + '::input', '')
    if not re.search(r'\.(docx|xlsx|pdf)\b|\b(URD|PRD)\b|^##\s+Tool\b', inp, re.I | re.M):
        continue
    if k not in folders:
        print(f'⚠ {k}: có tài liệu nhưng chưa có so-do-chi-tiet.html nên mindmap không hiện tab 📋 Tổng quan')
        continue
    m = re.search(r'^#\s+(?:RULE (?:CHỦ THỂ )?— )?(.*)', md, re.M)
    doc_pages[k] = {'title': (m.group(1).strip() if m else k), 'main': bool(re.search(r'^##\s+Ý chính tài liệu', inp, re.M))}

# 2c. v2: thư viện vẽ + bảng mã → trang sơ đồ chi tiết + bảng tài liệu
lib = (ct / 'so-do-chung' / 've-so-do.js').read_text(encoding='utf-8')
if '</' in lib:
    raise SystemExit('ve-so-do.js có chuỗi "</": không nhúng được vào <script>')
s = v2.read_text(encoding='utf-8')
s = sub_once(s, r'/\* FLOWLIB:BEGIN.*?/\* FLOWLIB:END \*/',
             '/* FLOWLIB:BEGIN — chép từ nghiep-vu/so-do-chung/ve-so-do.js bởi scripts/embed-docs.py, không sửa tay */\n' + lib.rstrip() + '\n/* FLOWLIB:END */', v2.name)
s = sub_once(s, r'/\* FLOWS:BEGIN \*/.*?/\* FLOWS:END \*/',
             '/* FLOWS:BEGIN */\nconst DETAIL_PAGES = ' + safe(json.dumps(index, ensure_ascii=False)) + ';\nconst DOC_PAGES = ' + safe(json.dumps(doc_pages, ensure_ascii=False)) + ';\nconst CH_FLOW_DESC = ' + safe(json.dumps(CH_FLOW_DESC, ensure_ascii=False)) + ';\n/* FLOWS:END */', v2.name)
v2.write_text(s, encoding='utf-8')
print(v2.name + ':', f'bảng tài liệu {len(doc_pages)} thư mục; bảng {len(index)} mã → trang sơ đồ chi tiết ({len(flows)} sơ đồ) + thư viện vẽ; đã ghi tài liệu vào {len(folders)} file so-do-chi-tiet.html')
