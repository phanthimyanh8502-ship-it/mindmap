#!/usr/bin/env python3
"""Đồng bộ bước "Kiểm tra chính sách trên BP" của demo lên đơn từ file chuẩn
nghiep-vu/02-QUAN-LY-CHINH-SACH/Mo-ta-thong-tin-chinh-sach.xlsx (chuẩn QC chốt 12/12/2026).

Quy tắc (xem CLAUDE.md §6 "Bước kiểm tra chính sách"):
- Chỉ dòng "Hiển thị lên Demo" = Yes được đánh dấu; số ①, ②… theo thứ tự dòng Yes trong file.
- "Hiện full thông tin" = Yes: nhãn ghi số + "Mô tả hiển thị trên UI"; = No: số tròn nhỏ cạnh ô,
  rê chuột vào số hoặc vào ô mới hiện mô tả.
- Script ghi lại cột "Ảnh demo" của file theo ảnh của kênh đầu tiên (DKOL · FPT.vn) và sinh khối
  CS-SYNC (shots + bảng số n, hàm N('Khu vực') → ' (⑭)') vào huong-dan.js của từng kênh. Trường không có trong ảnh của kênh
  (vd Tình trạng ở ảnh SOP) vẫn giữ số, chỉ không có khung.

Chạy: python3 scripts/sync-chinh-sach-demo.py   (sau đó đổi ?v= của huong-dan.js trong lite)
"""
import re
from pathlib import Path

import openpyxl

ROOT = Path(__file__).resolve().parent.parent
XLSX = ROOT / 'nghiep-vu/02-QUAN-LY-CHINH-SACH/Mo-ta-thong-tin-chinh-sach.xlsx'
KB = ROOT / 'nghiep-vu/01-DON-HANG/kenh-ban'
NUM = '①②③④⑤⑥⑦⑧⑨⑩⑪⑫⑬⑭⑮⑯⑰⑱⑲⑳'

# Không đặt khung chạm góc trên phải ảnh (y nhỏ): nút Ẩn chữ nằm ở đó, nhãn 'in' sẽ bị che.
# Khóa trường = phần đầu cột "Trường trên BP". Mỗi kênh: ảnh [(file, w, h, chú thích)] và
# vị trí từng trường: khóa → (số thứ tự ảnh, [x1, y1, x2, y2], màu, vị trí chữ khi hiện full, bề rộng tối đa chữ).
L = lambda *a: a  # noqa: E731
TARGETS = [
    dict(name='DKOL · FPT.vn', file=KB / 'DKOL/huong-dan-demo/huong-dan.js', var='CS_FPTVN', excel=True,
         shots=[('01a-chinh-sach-thong-tin-chung.jpg', 1920, 1240, 'Ảnh chụp trên BP staging ngày 09/12/2026, chính sách INT.26120059 "Only-test FCP - 03/12", phần Thông tin chung (đã mở hết các danh sách).'),
                ('01b-chinh-sach-khu-vuc-dich-vu.jpg', 1920, 1410, 'Cùng chính sách, phần Phạm vi áp dụng (Khu vực), Dịch vụ, Thiết bị.')],
         geo={'Mã CS': L(0, [398, 217, 700, 240], 'gray', 't', 470), 'Tên chính sách': L(0, [398, 242, 700, 264], 'gray', 't', 470),
              'Tình trạng': L(0, [1762, 126, 1900, 148], '', 'br', None), 'Hiệu lực': L(0, [398, 266, 700, 290], '', 't', 470),
              'Loại KH': L(0, [727, 244, 925, 388], '', 'b', 200), 'Đối tượng KH': L(0, [946, 244, 1146, 640], '', 't', None),
              'Kênh bán hàng': L(0, [1166, 244, 1366, 456], '', 'r', 470), 'Đơn vị bán hàng': L(0, [727, 688, 1146, 1202], '', 't', None),
              'PT Thanh toán': L(0, [1166, 688, 1366, 1221], '', 'r', 470), 'Phân loại KH': L(0, [398, 291, 700, 317], '', 't', 470),
              'Only/Combo': L(0, [398, 320, 700, 342], '', 't', 470), 'Service': L(0, [398, 346, 700, 370], '', 't', 470),
              'Bán chéo': L(0, [398, 445, 700, 467], '', 'b', 470), 'Khu vực': L(1, [244, 92, 1890, 885], '', 'in', 700),
              'Block Dịch vụ': L(1, [244, 975, 1876, 1072], 'green', 'tr', 1000), 'Block Thiết bị': L(1, [244, 1122, 1876, 1388], 'green', 'in', 1000)}),
    dict(name='SOP Desktop', file=KB / 'SOP/huong-dan-demo/huong-dan.js', var='CS_SOPD',
         shots=[('dc01a-chinh-sach-thong-tin-chung.jpg', 1475, 774, 'BP › CS giá › Chính sách giá nền - dịch vụ INT.26070136 "FTQ test khai báo 2 mức cước - 15/07", phần Thông tin chung (ảnh không có dòng Tình trạng).'),
                ('dc01b-chinh-sach-khu-vuc-dich-vu.jpg', 1685, 442, 'Cùng chính sách: Phạm vi áp dụng (Khu vực), Dịch vụ, Thiết bị.')],
         geo={'Mã CS': L(0, [173, 123, 475, 144], 'gray', 't', 400), 'Tên chính sách': L(0, [173, 147, 475, 168], 'gray', 't', 400),
              'Hiệu lực': L(0, [173, 171, 475, 193], '', 't', 400), 'Loại KH': L(0, [503, 149, 703, 506], '', 'b', 200),
              'Đối tượng KH': L(0, [723, 149, 923, 572], '', 't', None), 'Kênh bán hàng': L(0, [943, 149, 1143, 362], '', 'r', 290),
              'Đơn vị bán hàng': L(0, [503, 614, 923, 736], '', 'b', None), 'PT Thanh toán': L(0, [943, 614, 1143, 756], '', 'r', 290),
              'Phân loại KH': L(0, [173, 197, 475, 221], '', 't', 400), 'Only/Combo': L(0, [173, 224, 475, 246], '', 't', 400),
              'Service': L(0, [173, 250, 475, 274], '', 't', 400), 'Bán chéo': L(0, [173, 348, 475, 370], '', 'b', 400),
              'Khu vực': L(1, [18, 90, 1665, 147], '', 'in', 700), 'Block Dịch vụ': L(1, [18, 197, 1665, 323], 'green', 'tr', 1300),
              'Block Thiết bị': L(1, [18, 370, 1665, 440], 'green', 'tr', 1560)}),
    dict(name='SOP Mobile', file=KB / 'SOP/huong-dan-demo/huong-dan.js', var='CS_SOPM',
         shots=[('mc01a-chinh-sach-thong-tin-chung.jpg', 1664, 510, 'BP › CS giá › Chính sách giá nền - dịch vụ INT.26120081 "QC test NET only - Khu vực - 09/12", phần Thông tin chung (ảnh không có dòng Tình trạng).'),
                ('mc01b-chinh-sach-khu-vuc-dich-vu.jpg', 1664, 720, 'Cùng chính sách: Phạm vi áp dụng, Khu vực (rút gọn, giữ dòng Phường Phú Thuận), Dịch vụ, Thiết bị.')],
         geo={'Mã CS': L(0, [162, 38, 465, 59], 'gray', 't', 400), 'Tên chính sách': L(0, [162, 62, 465, 83], 'gray', 't', 400),
              'Hiệu lực': L(0, [162, 86, 465, 107], '', 't', 400), 'Loại KH': L(0, [492, 64, 692, 207], '', 'b', 400),
              'Đối tượng KH': L(0, [712, 64, 912, 203], '', 't', None), 'Kênh bán hàng': L(0, [932, 64, 1132, 203], '', 'r', 500),
              'Đơn vị bán hàng': L(0, [492, 250, 912, 390], '', 'in', None), 'PT Thanh toán': L(0, [932, 250, 1132, 508], '', 'r', 500),
              'Phân loại KH': L(0, [162, 111, 465, 136], '', 't', 400), 'Only/Combo': L(0, [162, 140, 465, 160], '', 't', 400),
              'Service': L(0, [162, 165, 465, 189], '', 't', 400), 'Bán chéo': L(0, [162, 264, 465, 285], '', 'b', 400),
              'Khu vực': L(1, [6, 86, 1656, 215], '', 'in', 700), 'Block Dịch vụ': L(1, [6, 262, 1640, 402], 'green', 'tr', 1500),
              'Block Thiết bị': L(1, [6, 452, 1640, 718], 'green', 'tr', 1560)}),
]


def norm(t):
    t = ' '.join(str(t or '').split())
    t = t.replace('hệ thông', 'hệ thống').replace('Khu vưc', 'Khu vực').replace('16T', '6T').replace('..', '…')
    t = re.sub(r'(\S)\(', r'\1 (', t)
    t = re.sub(r',(\S)', r', \1', t)
    return t.strip()


def q(t):
    return "'" + str(t).replace('\\', '\\\\').replace("'", "\\'") + "'"


def read_items(ws):
    last = max(r for r in range(5, ws.max_row + 1) if ws.cell(r, 1).value is not None)
    items = []
    for r in range(5, last + 1):
        name = str(ws.cell(r, 3).value).strip()
        if ws.cell(r, 8).value != 'Yes':
            items.append(dict(row=r, demo=False))
            continue
        key = next((k for k in TARGETS[0]['geo'] if name.startswith(k)), None)
        if not key:
            raise SystemExit('Chưa có vị trí trên ảnh cho trường: ' + name)
        items.append(dict(row=r, demo=True, num=NUM[sum(1 for i in items if i['demo'])], name=name, key=key,
                          full=ws.cell(r, 9).value == 'Yes', desc=norm(ws.cell(r, 4).value)))
    return items


def mark(it, g):
    _, bx, cl, pos, w = g
    b = ', '.join(map(str, bx))
    if it['full']:
        return '[%s, %s, %s, %s%s]' % (b, q(it['num'] + ' ' + it['desc']), q(cl), q(pos), ', null, null, %d' % w if w else '')
    big = bx[3] - bx[1] > 60
    return "[%s, %s, %s, '%s', null, %s%s]" % (b, q(it['num']), q(cl), 'nbt' if big else 'nb', q(it['desc']), ', 34' if big else '')


def block(t, items):
    dem = [i for i in items if i['demo']]
    shots = []
    for k, (f, w, h, cap) in enumerate(t['shots']):
        ms = [mark(i, t['geo'][i['key']]) for i in dem if i['key'] in t['geo'] and t['geo'][i['key']][0] == k]
        shots.append("{ img: DIR + %s, w: %d, h: %d, cap: %s, marks: [\n      %s] }" % (q(f), w, h, q(cap + ' Ô chỉ có số: rê chuột vào số hoặc vào ô để xem mô tả.'), ',\n      '.join(ms)))
    nmap = ', '.join('%s: %s' % (q(i['key']), q(i['num'])) for i in dem)
    return ('  /* CS-SYNC:%s:BEGIN (sinh bởi scripts/sync-chinh-sach-demo.py từ Mo-ta-thong-tin-chinh-sach.xlsx, không sửa tay) */\n'
            '  const %s = {\n    shots: [%s],\n    n: { %s },\n'
            "    N(...k) { const v = k.map(x => this.n[x]).filter(Boolean); return v.length ? ' (' + v.join(' ') + ')' : ''; } };\n"
            '  /* CS-SYNC:%s:END */\n') % (t['var'], t['var'], ', '.join(shots), nmap, t['var'])


def main():
    wb = openpyxl.load_workbook(XLSX)
    ws = wb.worksheets[0]
    items = read_items(ws)
    t0 = TARGETS[0]
    for i in items:
        ws.cell(i['row'], 6).value = 'Ảnh %d · %s' % (t0['geo'][i['key']][0] + 1, i['num']) if i['demo'] else '—'
    wb.save(XLSX)
    for t in TARGETS:
        s = t['file'].read_text(encoding='utf-8')
        new = block(t, items)
        pat = re.compile(r'  /\* CS-SYNC:%s:BEGIN.*?CS-SYNC:%s:END \*/\n' % (t['var'], t['var']), re.S)
        if pat.search(s):
            s = pat.sub(lambda m: new, s)
        else:  # lần đầu: chèn ngay sau dòng khai báo DIR
            m = re.search(r"\n  const DIR = [^\n]*\n", s)
            s = s[:m.end()] + new + s[m.end():]
        t['file'].write_text(s, encoding='utf-8')
        print('%s: %d trường' % (t['name'], sum(1 for i in items if i['demo'])))
    for i in items:
        if i['demo']:
            print(i['num'], i['name'], 'full' if i['full'] else 'số + rê chuột')


if __name__ == '__main__':
    main()
