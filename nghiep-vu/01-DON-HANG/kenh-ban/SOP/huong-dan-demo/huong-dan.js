/* Hướng dẫn demo lên đơn · kênh SOP Desktop (Web Portal SOP, SaleChannelID 2) · bán mới Internet
   Được mindmap-don-hang-lite.html nạp bằng <script src>. Cấu trúc bước: xem DKOL/huong-dan-demo/huong-dan.js và CLAUDE.md §6.
   Ảnh: tool data_tool/SOP chụp ngày 07/11/2026 (đơn HCMUR0026V6M, HĐ SGABP5864, Giga F1 - 1T, Napas), khung 1440×813.
   Nguồn: data_tool/SOP (README, khao-sat/KHAO_SAT.md) · SOP/DESKTOP.md · 00-CHUNG.md */
(function () {
  const PORTAL = 'https://portal-sop-stg.fpt.vn/user/login/basic-auth';
  const SPF = 'http://saleplatform-stag.fpt.net/web-admin/Account/Login';
  const DIR = 'nghiep-vu/01-DON-HANG/kenh-ban/SOP/huong-dan-demo/';   // đường dẫn ảnh tính từ file mindmap
  const W = 1440, H = 813;
  const CAP = 'Ảnh thật do tool data_tool/SOP chụp trên staging ngày 07/11/2026.';
  const shot = (img, marks, cap) => ({ img: DIR + img, w: W, h: H, cap: cap || CAP, marks });
  (window.GD_GUIDES = window.GD_GUIDES || {})['sop-desktop'] = Object.assign({ node: 'grp-sop' }, {
    title: 'Lên đơn SOP Desktop (bán mới)',
    modes: [
      { id: 'online', t: 'Thanh toán online (Napas…)', desc: 'Tạo hợp đồng xong có khoản thu Chưa TT + BBĐT; khách trả tiền rồi mới có phiếu thi công.' },
      { id: 'tk', t: 'Thanh toán khi triển khai', desc: 'Tạo hợp đồng là sinh cùng lúc khoản thu (Chưa TT), phiếu thi công và BBĐT.' }
    ],
    steps: [
      { phase: 'Portal SOP', t: 'Chọn khách hàng → Thêm đơn hàng → Bán mới', src: 'doc',
        hit: ['grp-sop'],
        screen: [{ n: 'Portal SOP (đăng nhập basic-auth)', url: PORTAL, link: 1 }, { n: 'Khách hàng của tôi', url: 'portal-sop-stg.fpt.vn/quan-ly-khach-hang/khach-hang/danh-sach' }],
        act: ['Đăng nhập Portal SOP qua link <b>basic-auth</b>.', 'Quản lý khách hàng › <b>Khách hàng của tôi</b> → bấm tên KH (chưa có thì <b>Thêm khách hàng</b> → Tạo và lên đơn).', 'Tab <b>Đơn hàng</b> → <b>Thêm đơn hàng</b> → chọn <b>Bán mới</b>.'],
        out: ['Mở <b>tab mới</b> app Sale Platform, màn <b>Tạo báo giá</b> (<code>/ban-hang/order/create</code>).'],
        warn: ['Chưa có ảnh màn Portal (tool mở thẳng màn Tạo báo giá).', 'Bán thêm: chọn Bán thêm, tìm HĐ, không qua báo giá (xem SOP/DESKTOP.md).'] },
      { phase: 'Tạo báo giá', t: 'Nhập địa chỉ lắp đặt', src: 'real',
        hit: ['grp-sop'], rel: ['policy'],
        screen: [{ n: 'Tạo báo giá › Thông tin địa chỉ', url: 'portal-sop-stg.fpt.vn/ban-hang/order/create' }],
        shots: [
          shot('01-tao-bao-gia.jpg', [[1380, 76, 1420, 116, 'Bấm kính lúp để nhập địa chỉ (chưa có địa chỉ thì chưa có gói)', '', 'l']]),
          shot('02-tim-dia-chi.jpg', [
            [15, 71, 1425, 119, 'Gõ địa chỉ', '', 'in'],
            [20, 750, 1420, 798, 'Bấm Tìm kiếm', '', 't'],
            [15, 140, 600, 182, 'Bấm dòng kết quả, rồi bấm thanh địa chỉ dưới bản đồ', '', 'r']]),
          shot('03-form-dia-chi.jpg', [
            [20, 168, 1420, 543, 'Form tự điền: Loại nhà, Phường, Đường, Số nhà', 'green', 'in'],
            [20, 601, 1420, 651, 'Toạ độ để book port', '', 'b'],
            [20, 745, 1420, 793, 'Xác nhận', '', 't']])],
        act: ['Bấm kính lúp ở Thông tin địa chỉ.', 'Tab <b>Tìm kiếm</b>: gõ địa chỉ → Tìm kiếm → chọn kết quả → form tự điền → <b>Xác nhận</b>.'],
        out: ['Hệ thống kiểm tra địa chỉ, hiện <b>Combo gợi ý</b> theo chính sách tại địa chỉ.'],
        data: [['Địa chỉ', '123, Trương Định, Phường Bến Thành, Hồ Chí Minh'], ['Toạ độ', '10.7733664, 106.6944494']],
        warn: ['Nhập tay ở tab Nhập địa chỉ thì nút Xác nhận không phản hồi, hãy đi qua tab Tìm kiếm.', 'Có hộp thoại "đơn hàng trước đó chưa hoàn thành" thì bấm <b>Không</b>.'] },
      { phase: 'Tạo báo giá', t: 'Chọn gói', src: 'real',
        hit: ['policy'], rel: ['grp-sop'],
        shots: [shot('04-chon-goi.jpg', [
          [23, 287, 1417, 337, 'Đối tượng KH: Gia đình (cá nhân) hoặc Doanh nghiệp', 'dash', 'in'],
          [23, 400, 702, 450, 'Chọn nhóm gói', '', 'r'],
          [23, 472, 229, 682, 'Bấm thẻ gói', '', 'r']])],
        act: ['Chọn nhóm (GigaF1/F2, MetaF1/F2, SkyF1/F2, Combo khác) → bấm thẻ gói.', 'Dịch vụ khác: bấm ô ở <b>Combo tùy chọn</b> → điền form → Chi tiết giỏ hàng → Xác nhận.'],
        out: ['Sang màn báo giá với giá, phí lắp đặt, thiết bị theo chính sách.'],
        data: [['Gói', 'Giga F1 - 1T · 210.000đ/tháng'], ['Phí lắp đặt', '399.000đ'], ['Thiết bị', 'Internet hub AX1800GZ + Access Point AX1800AZ']],
        warn: ['Stag hay báo "Thời gian phản hồi quá lâu": đóng thông báo, bấm lại.'] },
      { phase: 'Tạo báo giá', t: 'Thông tin KH, PTTT → Tạo báo giá', src: 'real', pick: true,
        hit: ['grp-sop', 'order'],
        by: {
          online: {
            badge: { order: ['Mã đơn HCMUR0026V6M · Chưa TT'] },
            shots: [shot('05-tao-bao-gia.jpg', [
              [1350, 404, 1422, 432, 'Cập nhật → Xác nhận & Lưu', '', 'l'],
              [23, 622, 1417, 660, 'PTTT: Napas (mặc định FRT Thu Hộ bị stag chặn)', '', 't'],
              [727, 735, 1417, 783, 'Tạo báo giá', '', 'l']], CAP + ' Tên KH đã che.')],
            act: ['Thông tin khách hàng › <b>Cập nhật</b> → giữ Họ tên + SĐT → <b>Xác nhận & Lưu</b>.', 'Phương thức thanh toán: chọn <b>Napas</b>.', 'Bấm <b>Tạo báo giá</b> (cảnh báo trùng đơn với dữ liệu test thì bấm Xác nhận).'],
            data: [['PTTT', 'Napas'], ['Thành tiền', '399.000đ']] },
          tk: {
            badge: { order: ['Mã đơn HCMUR0026V6M · Chưa TT'] },
            shots: [shot('05-tao-bao-gia.jpg', [
              [1350, 404, 1422, 432, 'Cập nhật → Xác nhận & Lưu', '', 'l'],
              [23, 622, 1417, 660, 'PTTT: chọn Thanh toán khi triển khai', '', 't'],
              [727, 735, 1417, 783, 'Tạo báo giá', '', 'l']], 'Ảnh thật chụp đơn Napas (tool chưa chạy PTTT Thanh toán khi triển khai); khác ở ô PTTT. Tên KH đã che.')],
            act: ['Thông tin khách hàng › <b>Cập nhật</b> → <b>Xác nhận & Lưu</b>.', 'Phương thức thanh toán: chọn <b>Thanh toán khi triển khai</b>.', 'Bấm <b>Tạo báo giá</b>.'],
            data: [['PTTT', 'Thanh toán khi triển khai'], ['Thành tiền', '399.000đ']] }
        },
        out: ['Bấm Tạo báo giá là có <b>mã đơn hàng</b> (Chưa thanh toán), chưa có hợp đồng.'],
        warn: ['PTTT phải chọn <b>trước</b> khi Tạo báo giá.', 'Lỗi thiếu ngày sinh / giấy tờ / quốc tịch = chưa bấm Xác nhận & Lưu ở Thông tin KH.'] },
      { phase: 'Chi tiết báo giá', t: 'Có mã đơn → bấm Tạo hợp đồng', src: 'real',
        hit: ['order'], rel: ['contract'],
        screen: [{ n: 'Chi tiết báo giá', url: 'portal-sop-stg.fpt.vn (tab Sale Platform)' }, { n: 'Link báo giá gửi khách', url: 'https://staging.fpt.vn/shop/bao-gia/<id>' }],
        shots: [shot('06-chi-tiet-bao-gia.jpg', [
          [23, 133, 711, 229, 'Mã đơn hàng: tra trên SPF Web admin', '', 'b'],
          [729, 133, 1417, 229, 'Mã HĐ: trống đến khi Tạo hợp đồng', 'dash', 'b'],
          [23, 335, 1417, 387, 'Link báo giá + QR gửi khách (không bắt buộc)', 'dash', 'in'],
          [20, 742, 1420, 790, 'Tạo hợp đồng', '', 't']])],
        act: ['Ghi lại mã đơn, bấm <b>Tạo hợp đồng</b> (chờ ~15 giây).'],
        data: [['Mã đơn hàng', 'HCMUR0026V6M (12 ký tự)'], ['Link báo giá', 'staging.fpt.vn/shop/bao-gia/rXeNQ8I6CdveBqa1']] },
      { phase: 'Chi tiết báo giá', t: 'Định danh KH → Hợp đồng, khoản thu, BBĐT', src: 'real',
        shots: [
          shot('07-dinh-danh.jpg', [
            [20, 118, 300, 150, 'Số tầng', '', 'r'],
            [20, 373, 300, 405, 'Nhà riêng / thuê', '', 'r'],
            [15, 499, 300, 531, 'Có chia phòng cho thuê', '', 'r'],
            [20, 750, 1420, 798, 'Hoàn tất', '', 't']]),
          shot('08-hop-dong-xong.jpg', [
            [600, 300, 840, 485, 'Hợp đồng đã được định danh', 'green', 'r'],
            [20, 750, 1420, 798, 'Đóng → Chi tiết báo giá hiện Mã HĐ + Book Port', '', 't']])],
        act: ['Trả lời 3 câu <b>Định danh khách hàng</b> → <b>Hoàn tất</b> → <b>Đóng</b>.'],
        by: {
          online: {
            hit: ['contract', 'receipt', 'minutes'], rel: ['order', 'deploy'],
            badge: { contract: ['Số HĐ SGABP5864'], receipt: ['399.000đ · Chưa TT'], minutes: ['BBĐT đã sinh'], deploy: ['Chờ khách TT', 'temp'] },
            out: ['Có <b>hợp đồng</b>, <b>khoản thu</b> Chưa thanh toán và <b>BBĐT</b> (chưa thanh toán đã có BBĐT).', '<b>Chưa có phiếu thi công</b>: khách thanh toán xong mới sinh.'] },
          tk: {
            hit: ['contract', 'receipt', 'deploy', 'minutes'], rel: ['order'],
            badge: { contract: ['Số HĐ SGABP5864'], receipt: ['399.000đ · Chưa TT'], deploy: ['PTC TIN/PNC'], minutes: ['BBĐT đã sinh'] },
            out: ['Sinh cùng lúc <b>hợp đồng</b>, <b>khoản thu</b> (Chưa thanh toán), <b>phiếu thi công</b> và <b>BBĐT</b>.'] }
        },
        data: [['Số hợp đồng', 'SGABP5864'], ['Book Port', 'vd HCMP005.0315/HU (bookport ảo)']],
        warn: ['Xem đơn, khoản thu, phiếu, BBĐT trên SPF Web admin: tìm bằng mã đơn hoặc số HĐ.'] },
      { phase: 'Sau khi có đơn', src: 'doc',
        screen: [{ n: 'SPF Web admin › chi tiết đơn', url: SPF, link: 1 }],
        by: {
          online: {
            t: 'Khách thanh toán → phiếu thi công, hóa đơn, gạch nợ',
            hit: ['receipt', 'deploy', 'invoice', 'postproc', 'revenue'], rel: ['minutes'],
            badge: { receipt: ['399.000đ · Đã TT'], deploy: ['PTC sau khi TT'], invoice: ['DV: sau thu tiền · TB: sau giao'] },
            act: ['Khách thanh toán (link báo giá / nút Thanh toán ở Chi tiết báo giá).', 'Hoàn tất phiếu: SPF › PTC › Hoàn tất PTC.', 'Ký BBĐT: SPF › Thông tin khác › Ký BBĐT.'],
            out: ['Khoản thu <b>Đã thanh toán</b> → tiền vào cọc → mới sinh <b>phiếu thi công</b>.', 'Xuất hóa đơn → có cọc thì gạch nợ → trả trước thì add tiền trả trước.'] },
          tk: {
            t: 'Triển khai, thu tiền → hóa đơn, gạch nợ',
            hit: ['deploy', 'minutes', 'receipt', 'invoice', 'postproc', 'revenue'],
            badge: { receipt: ['399.000đ · Đã TT'], invoice: ['DV: sau thu tiền · TB: sau giao'] },
            act: ['Hoàn tất phiếu: SPF › PTC › Hoàn tất PTC.', 'Ký BBĐT: SPF › Thông tin khác › Ký BBĐT.', 'Thu tiền khoản thu khi triển khai.'],
            out: ['Khoản thu Đã thanh toán → nhập cọc → xuất hóa đơn → gạch nợ → trả trước thì add tiền trả trước.'] }
        },
        warn: ['Kiểm tra thanh toán: Inside › Foxpay › Thanh toán online › Đối soát khoản thu online.'] }
    ]
  });
})();
