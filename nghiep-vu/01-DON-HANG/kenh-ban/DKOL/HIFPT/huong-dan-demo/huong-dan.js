/* Hướng dẫn demo lên đơn · kênh DKOL · App Hi FPT (khách tự đặt trên app)
   Được mindmap-don-hang-lite.html và mindmap-don-hang-v2.html nạp bằng <script src>. Cấu trúc bước: xem đầu DKOL/huong-dan-demo/huong-dan.js.
   Ảnh thật 09/12/2026: QC đặt đơn trên App Hi FPT staging (điện thoại), Claude chụp màn hình qua adb; hậu kỳ QC mở trên máy tính, Claude chụp.
   Đơn mẫu HCMXL0026Z5U · HĐ SGABP6816 · Internet Giga 13 tháng · PTTT Thanh toán khi triển khai (COD) · chính sách INT.26120059 (cùng chính sách với mẫu FPT.vn).
   Ảnh điện thoại 540 × 1230. Đã che SĐT, QR thanh toán, tài khoản nhân viên. */
(function () {
  const DIR = 'nghiep-vu/01-DON-HANG/kenh-ban/DKOL/HIFPT/huong-dan-demo/';
  const DKOL = 'nghiep-vu/01-DON-HANG/kenh-ban/DKOL/huong-dan-demo/';   // dùng lại ảnh chính sách của mẫu FPT.vn (cùng chính sách)
  const ph = (f, cap, marks) => ({ img: DIR + f, w: 540, h: 1230, cap, marks });
  const pc = (f, w, h, cap, marks) => ({ img: DIR + f, w, h, cap, marks });
  const CAP = 'Ảnh App Hi FPT staging ngày 09/12/2026.';

  (window.GD_GUIDES = window.GD_GUIDES || {})['dkol-hifpt'] = { node: 'ch-hifpt', tab: 'App Hi FPT', title: 'Lên đơn DKOL trên App Hi FPT', steps: [
    { phase: 'Chuẩn bị', t: 'Kiểm tra chính sách trên BP', src: 'real', who: 'qc',
      hit: ['policy'], rel: ['ch-hifpt'],
      badge: { policy: ['CS INT.26120059'] },
      goal: 'App chỉ bán được gói khi có chính sách thỏa khách hàng, kênh DKOL và địa chỉ; giá, gói cước, thiết bị, PTTT trên app đều load từ chính sách này.',
      screen: [{ n: 'BP › CS giá › Chính sách giá nền - dịch vụ (tìm theo Số QĐ / Mã CS)', url: 'http://bp-stag.fpt.net/Home' }],
      shots: [
        { img: DKOL + '01a-chinh-sach-thong-tin-chung.jpg', w: 1920, h: 1240, cap: 'BP staging 09/12/2026, chính sách INT.26120059 "Only-test FCP - 03/12", phần Thông tin chung (tên tài khoản đã che).', marks: [
          [395, 214, 702, 242, '① Mã CS', '', 't'],
          [727, 244, 925, 388, '② Cá nhân', '', 't'],
          [946, 244, 1146, 640, '③ Có Đối tượng khác', '', 't'],
          [1166, 244, 1366, 456, '④ Kênh bán hàng có DKOL', '', 'r'],
          [727, 688, 1146, 1202, '⑤ Đơn vị bán hàng có ĐKOL', '', 'l'],
          [1166, 688, 1366, 1221, '⑥ PT Thanh toán có Thanh toán khi triển khai', '', 'r']] },
        { img: DKOL + '01b-chinh-sach-khu-vuc-dich-vu.jpg', w: 1920, h: 1410, cap: 'Cùng chính sách, phần Khu vực, Dịch vụ, Thiết bị.', marks: [
          [244, 566, 1888, 592, '⑦ Khu vực: Hồ Chí Minh · Phường Phú Thuận', '', 'in'],
          [244, 970, 1888, 995, '⑧ Dịch vụ Giga: 1T 235.000 … 13T 2.700.000 · phí hòa mạng 299.000', 'green', 'in'],
          [244, 1120, 1888, 1385, '⑨ Thiết bị đi kèm (Trang bị 0đ)', 'dash', 'in']] }],
      act: ['Mở BP › CS giá, tìm mã chính sách.', 'Đối chiếu điều kiện với khách hàng và địa chỉ sẽ chọn trên app.'],
      qc: ['Chính sách thỏa: Cá nhân · Đối tượng khác · Kênh bán hàng <b>DKOL</b> · Đơn vị bán hàng <b>ĐKOL</b> · Khu vực <b>Hồ Chí Minh, Phường Phú Thuận</b>.', 'Giá các gói Giga, phí hòa mạng, thiết bị, PTTT trên app phải khớp chính sách.'],
      data: [['Mã chính sách', 'INT.26120059 (cùng chính sách mẫu FPT.vn)'], ['Giá Giga', '1T 235.000 · 3T 675.000 · 6T 1.350.000 · 13T 2.700.000'], ['Phí hòa mạng', '299.000']],
      terms: [
        ['App Hi FPT', 'App của khách hàng FPT. Khách tự đặt mua dịch vụ trên app; đơn thuộc kênh <b>DKOL</b>, người tạo đơn là tài khoản hệ thống <b>HCM.ECOM.hifpt</b>.'],
        ['COD', 'Thanh toán khi triển khai: khách chưa trả tiền lúc đặt; kỹ thuật thu tiền khi lắp đặt.'],
        ['Khoản thu', 'Số tiền khách phải trả cho đơn: có ngay khi có hợp đồng (Chưa thanh toán).'],
        ['Phiếu thi công (PTC)', 'Phiếu giao kỹ thuật đi lắp đặt. Đơn COD: sinh ngay, <b>không cần thanh toán trước</b>.'],
        ['BBĐT', 'Biên bản điện tử / hợp đồng: khách ký bằng VNeID trên trang Hi FPT (link gửi qua SMS).']] },

    { phase: 'Đặt đơn trên App Hi FPT', t: 'Vào cửa hàng Internet, chọn gói Internet Giga', src: 'real', who: 'qc',
      hit: ['ch-hifpt'], rel: ['policy'],
      badge: { 'ch-hifpt': ['App Hi FPT · Internet Giga'] },
      goal: 'Khách chọn sản phẩm muốn mua. Giá hiển thị là giá theo chính sách tại địa chỉ đang chọn ở đầu trang.',
      shots: [
        ph('01-cua-hang-internet.jpg', CAP + ' Cửa hàng › Internet.', [
          [30, 182, 522, 225, 'Địa chỉ đang chọn', 'dash', 'b'], [22, 257, 522, 305, 'Tab Bán chạy / Internet / Tiện ích', '', 'b'], [22, 845, 260, 1125, 'Internet Giga 235.000đ', 'green', 'r']]),
        ph('02-chi-tiet-san-pham.jpg', 'Chi tiết sản phẩm Internet Giga.', [
          [45, 795, 300, 830, 'Giá 235.000đ = Giga 1 tháng trong chính sách', 'green', 'r'], [45, 875, 495, 1000, 'Tốc độ 1.000 / 300 Mbps', 'dash', 't'], [22, 1057, 517, 1120, 'Mua ngay', '', 't']])],
      act: ['Trang chủ › cửa hàng › <b>Internet</b> › chọn <b>Internet Giga</b>.', 'Màn Chi tiết sản phẩm › bấm <b>Mua ngay</b>.'],
      qc: ['Giá "235.000đ" load theo chính sách: khớp Tiền dịch vụ dòng Giga 1 tháng.'] },

    { phase: 'Đặt đơn trên App Hi FPT', t: 'Chọn địa chỉ lắp đặt', src: 'real', who: 'qc',
      hit: ['ch-hifpt'], rel: ['policy', 'contract'],
      goal: 'Chọn nơi lắp đặt. App có 2 danh sách: <b>Địa chỉ đã thêm</b> (khách tự lưu) và <b>Địa chỉ trong hợp đồng</b> (các hợp đồng cũ của SĐT đăng nhập).',
      shots: [
        ph('03-chon-dia-chi.jpg', 'Thông tin khách hàng › Địa chỉ đã thêm (đã che SĐT).', [
          [22, 370, 517, 487, 'Địa chỉ được chọn', '', 'b'], [480, 200, 530, 240, 'Thêm địa chỉ mới', 'dash', 'l'], [22, 1057, 517, 1120, 'Tiếp tục', '', 't']]),
        ph('04-dia-chi-hop-dong.jpg', 'Thông tin khách hàng › Địa chỉ trong hợp đồng (đã che SĐT).', [
          [22, 212, 517, 1037, 'Địa chỉ theo các hợp đồng cũ của SĐT', 'dash', 'in']])],
      act: ['Chọn 1 địa chỉ trong <b>Địa chỉ đã thêm</b> (hoặc bấm + để thêm mới) › <b>Tiếp tục</b>.'],
      data: [['Khách hàng', 'qc test nha'], ['Địa chỉ', '115 Huỳnh Tấn Phát, Phường Phú Thuận, Hồ Chí Minh']],
      qc: ['Họ tên, SĐT, địa chỉ chọn ở đây là Thông tin khách hàng trên đơn (SPF) và Bên A trong BBĐT.', 'Địa chỉ phải thuộc Khu vực của chính sách thì mới có giá, gói để chọn.'] },

    { phase: 'Đặt đơn trên App Hi FPT', t: 'Thông tin đơn hàng: chọn gói cước, mua thêm, xác nhận', src: 'real', who: 'qc',
      hit: ['ch-hifpt'], rel: ['policy'],
      badge: { 'ch-hifpt': ['Internet Giga · Gói 13 tháng'] },
      goal: 'Chọn gói cước trả trước / trả sau và dịch vụ, thiết bị mua thêm (không bắt buộc). Giá, phí lắp đặt load theo chính sách.',
      shots: [
        ph('05-chon-goi.jpg', 'Thông tin đơn hàng › Chọn gói cước.', [
          [42, 765, 495, 830, 'Gói 13 tháng', 'green', 't'], [42, 895, 260, 1030, 'Phí lắp đặt 299.000 · Giga 2.700.000', '', 'r'], [20, 1065, 260, 1115, 'Tạm tính 2.999.000đ', '', 't'], [270, 1057, 515, 1120, 'Xác nhận', '', 't']]),
        ph('06-mua-them.jpg', 'Phần Mua thêm: F-Safe, tivi… (không bắt buộc).', [[25, 632, 525, 1070, 'Mua thêm: không bắt buộc', 'dash', 'in']]),
        ph('07-xac-nhan-don.jpg', 'Thông tin đơn hàng: khách hàng + gói dịch vụ (đã che SĐT).', [
          [45, 207, 495, 420, 'Thông tin khách hàng vừa chọn', '', 'b'], [45, 470, 495, 1045, 'Gói dịch vụ: bấm Sửa để đổi', 'dash', 'in']])],
      act: ['Chọn gói cước (1 / 3 / 6 / 13 tháng) › kéo xuống phần <b>Mua thêm</b> nếu cần › bấm <b>Xác nhận</b>.'],
      data: [['Gói', 'Internet Giga · Gói 13 tháng 2.700.000đ'], ['Phí lắp đặt', '299.000đ'], ['Tạm tính', '2.999.000đ']],
      qc: ['Đủ 4 gói cước Giga 1 / 3 / 6 / 13 tháng như bảng Dịch vụ của chính sách; 13 tháng = 2.700.000đ.', 'Phí lắp đặt 299.000đ = Phí hòa mạng của chính sách.'] },

    { phase: 'Đặt đơn trên App Hi FPT', t: 'Thông tin thanh toán: chọn PTTT, bấm Thanh toán', src: 'real', who: 'qc',
      hit: ['ch-hifpt', 'order'], rel: ['policy'],
      goal: 'Chọn phương thức thanh toán rồi đặt đơn. Mẫu này chọn <b>Thanh toán khi triển khai (COD)</b>: khách chưa trả tiền lúc đặt.',
      shots: [
        ph('08-chon-pttt.jpg', 'Bấm Phương thức thanh toán: danh sách PTTT online (thẻ VISA, ví, QR…).', [[22, 382, 517, 1132, 'PTTT online: thẻ, ví, QR', 'dash', 'in']]),
        ph('09-thanh-toan.jpg', 'Màn Thông tin thanh toán: đang chọn Thanh toán khi triển khai.', [
          [40, 282, 290, 345, 'Thanh toán khi triển khai (COD)', 'green', 'b'], [40, 435, 502, 487, 'Mã ưu đãi', 'dash', 'r'],
          [40, 620, 502, 795, 'Thiết bị 0đ · Giga 13T 2.700.000 · Phí lắp đặt 299.000', '', 'b'], [40, 835, 502, 895, 'Tổng 2.999.000đ', '', 'b'], [362, 1065, 512, 1115, 'Thanh toán', '', 't']])],
      act: ['Ở khung PTTT chọn <b>Thanh toán khi triển khai</b> (hoặc bấm Phương thức thanh toán để chọn thẻ, ví, QR).', 'Kiểm tra Chi tiết thanh toán › bấm <b>Thanh toán</b>.'],
      data: [['PTTT', 'Thanh toán khi triển khai (COD)'], ['Tổng thanh toán', '2.999.000đ (đã gồm VAT)']],
      qc: ['Danh sách PTTT hiện theo ô PT Thanh toán của chính sách.', 'Chi tiết thanh toán: thiết bị đi kèm 0đ, gói, phí lắp đặt đúng chính sách; tổng = tạm tính.'] },

    { phase: 'Đặt đơn trên App Hi FPT', t: 'Đặt đơn thành công: có đơn hàng, hợp đồng, khoản thu, BBĐT, phiếu thi công', src: 'real', who: 'qc',
      hit: ['order', 'contract', 'receipt', 'minutes', 'deploy'], rel: ['ch-hifpt'],
      badge: { order: ['Mã đơn HCMXL0026Z5U'], contract: ['Số HĐ SGABP6816'], receipt: ['2.999.000đ · Chưa TT'], minutes: ['BBĐT chờ ký'], deploy: ['PTC sinh ngay (COD)'] },
      goal: 'Đặt đơn xong, hệ thống sinh hợp đồng, khoản thu (Chưa thanh toán), BBĐT gửi khách ký. PTTT COD nên <b>phiếu thi công sinh luôn, không cần thanh toán trước</b>.',
      shots: [
        ph('10-dat-hang-thanh-cong.jpg', 'Màn Chi tiết giao dịch.', [[25, 157, 525, 395, '"Thanh toán thành công" = đặt đơn thành công (COD chưa thu tiền)', '', 'b'], [22, 1057, 517, 1120, 'Hoàn tất', '', 't']]),
        ph('11-chi-tiet-don-hang.jpg', 'Chi tiết đơn hàng trên app (phần dưới, đã che SĐT).', [
          [22, 200, 516, 515, 'Thông tin khách hàng', '', 'b'], [22, 540, 516, 720, 'PTTT: Thanh toán khi triển khai', 'green', 'b'], [22, 745, 516, 988, 'Tổng thanh toán 2.999.000đ', '', 't']])],
      act: ['Bấm <b>Hoàn tất</b>. Xem lại đơn ở Chi tiết đơn hàng.'],
      out: [
        'Có <b>hợp đồng</b> SGABP6816, <b>khoản thu</b> 2.999.000đ Chưa thanh toán, <b>BBĐT</b> chờ khách ký (link Hi FPT qua SMS).',
        'PTTT <b>COD</b>: <b>phiếu thi công sinh ngay</b>, không chờ thanh toán; kỹ thuật thu 2.999.000đ khi lắp đặt. (PTTT online: thanh toán xong mới có phiếu.)'],
      data: [['Mã đơn', 'HCMXL0026Z5U'], ['Hợp đồng', 'SGABP6816'], ['Phiếu thi công', 'TK.SGABP6816.2612091503']],
      warn: ['Màn kết quả ghi "Thanh toán thành công" kể cả khi chọn COD: thực tế khách chưa trả tiền.'],
      qc: ['Chi tiết đơn hàng: PTTT, tổng thanh toán đúng như đã chọn.'] },

    { phase: 'Hậu kỳ', t: 'Hậu kỳ: kiểm tra đơn hàng, hợp đồng, khoản thu, Hi FPT & BBĐT, phiếu thi công', src: 'real', who: 'qc',
      hit: ['order', 'contract', 'receipt', 'minutes', 'deploy'], rel: ['policy'],
      goal: 'Đơn COD vừa đặt (khách chưa trả tiền): kiểm từng nơi bên dưới. Ảnh chụp ngày 09/12/2026.',
      tabs: [
        { tab: 'Đơn hàng', hit: ['order'], rel: ['policy'], screen: [{ n: 'SPF Web Admin › Order › Chi tiết đơn hàng', url: '' }],
          shots: [pc('19-spf-thong-tin-chung.jpg', 1920, 993, 'SPF › Thông tin chung (đã che SĐT).', [
            [558, 275, 1205, 650, 'Thông tin khách hàng = thông tin chọn trên app', 'blue', 'tr'], [1220, 350, 1860, 372, 'PaymentType Thanh toán khi triển khai', 'green', 'b'],
            [563, 800, 840, 822, 'SaleChannel DKOL', 'green', 'r'], [290, 636, 425, 662, 'Người tạo HCM.ECOM.hifpt', 'dash', 'r']]),
            pc('20-spf-dich-vu.jpg', 1920, 993, 'SPF › Thông tin dịch vụ.', [
            [546, 72, 1120, 104, 'HiFPT đã xác nhận · Chưa thanh toán · Chưa ký', '', 'b'], [293, 312, 350, 330, 'Bán mới', '', 'r'], [290, 636, 425, 662, 'Người tạo HCM.ECOM.hifpt', 'dash', 'r'],
            [564, 310, 1860, 380, 'Dịch vụ: Trả trước 13T 2700k/13T, 299k PHM · PolicyId 28785', '', 'b'], [564, 500, 1860, 570, 'Sản phẩm: Internet Hub AX1800C, Access Point AC1200T = thiết bị trong chính sách', 'green', 'b']])],
          qc: ['Thông tin chung › Thông tin khách hàng load đúng họ tên, SĐT, địa chỉ chọn trên app; PaymentType <b>Thanh toán khi triển khai</b>; <b>SaleChannel DKOL</b>.', 'CREATEBY <b>HCM.ECOM.hifpt</b> (đơn khách tự đặt trên app), ORDERTYPE Bán mới, TOTALVAT 2.999.000.', 'Dịch vụ = câu lệnh giá 13T của chính sách INT.26120059; block Sản phẩm load theo thiết bị trong chính sách.'] },
        { tab: 'Hợp đồng', hit: ['contract'], screen: [{ n: 'Inside › Quản lý hợp đồng › Chi tiết tình trạng hợp đồng', url: '' }],
          shots: [pc('21-hop-dong.jpg', 1920, 993, 'Inside › Chi tiết tình trạng hợp đồng SGABP6816 (đã che SĐT, tài khoản).', [[405, 270, 585, 296, 'Số HĐ SGABP6816', '', 'r']])],
          qc: ['Hợp đồng đúng khách hàng, địa chỉ, loại thuê bao Giga.'] },
        { tab: 'Khoản thu', hit: ['receipt'], screen: [{ n: 'Inside › Foxpay › Đối soát khoản thu online', url: '' }],
          shots: [pc('22-khoan-thu.jpg', 1920, 993, 'Tìm theo số hợp đồng SGABP6816.', [[154, 538, 1918, 562, 'SG26O4854448 · 2.726.364 + VAT 272.636 = 2.999.000 · Chưa thanh toán', '', 'b']])],
          qc: ['Khoản thu = tổng tiền đơn, tình trạng <b>Chưa thanh toán</b> (COD: kỹ thuật thu khi lắp).'] },
        { tab: 'Hi FPT & BBĐT', hit: ['minutes'], rel: ['receipt'], screen: [{ n: 'Trang Hi FPT › Hợp đồng/Phụ lục (link gửi qua SMS)', url: '' }],
          shots: [
            pc('23-hifpt-thanh-toan.jpg', 1920, 1130, 'Tab Thanh Toán (đã che QR).', [[330, 280, 1580, 560, 'HĐ SGABP6816 · đơn HCMXL0026Z5U · 2.999.000đ', '', 'b'], [1440, 474, 1556, 494, 'Chưa thanh toán', '', 'r'], [850, 686, 1056, 894, 'QR: khách vẫn trả trước được', 'dash', 'r']]),
            pc('24-hifpt-xac-nhan.jpg', 1920, 1030, 'Tab Xác nhận HĐ/PLHĐ (đã che SĐT).', [[486, 340, 900, 372, 'HĐ số SGABP6816', '', 'r'], [1170, 944, 1584, 996, 'Xác thực với VNeID để ký', '', 't']]),
            pc('25-bbdt-trang-1-3.jpg', 1000, 4242, 'Hợp đồng / BBĐT trang 1–3 (bản đủ 23 trang, đã che SĐT).', [
              [130, 105, 470, 130, 'HĐ số', '', 'r'], [160, 1490, 980, 1525, 'Gói Giga-13T', '', 'b'], [200, 1784, 980, 1815, 'Tổng giá 2.999.000 VNĐ', 'green', 'b'], [110, 2948, 980, 2978, 'Tick "Thanh toán online" dù đơn COD', 'dash', 'b']]),
            ph('12-app-hop-dong-phu-luc.jpg', 'Trên App Hi FPT: Tài khoản › Hợp đồng/Phụ lục.', [[342, 255, 517, 290, 'Chọn hợp đồng', '', 'b'], [105, 750, 430, 790, 'Danh sách biên bản trống', 'dash', 'b']]),
            ph('13-app-tim-hop-dong.jpg', 'Tìm hợp đồng mới SGABP6816 trên app.', [[30, 160, 512, 205, 'Tìm SGABP6816', '', 'b'], [60, 235, 480, 270, 'Không có kết quả', 'dash', 'b']])],
          act: ['Khách mở link SMS: tab <b>Thanh Toán</b> (COD thì bỏ qua); tab <b>Xác nhận HĐ/PLHĐ</b> bấm Xác thực với VNeID để ký.'],
          qc: ['Thông tin HĐ, đơn, tổng tiền trên Hi FPT khớp đơn.', 'BBĐT: Bên A, địa chỉ lắp đặt, gói Giga-13T, tổng giá 2.999.000đ, phí lắp đặt 299.000đ.'],
          guess: ['BBĐT trang 3 tick <b>Thanh toán online</b> trong khi đơn chọn COD: QC đang kiểm tra.', 'Trên App Hi FPT, mục Hợp đồng/Phụ lục chưa tìm thấy hợp đồng mới SGABP6816 (danh sách biên bản trống): QC đang kiểm tra.'] },
        { tab: 'Phiếu thi công', hit: ['deploy'], badge: { deploy: ['TK.SGABP6816.2612091503'] }, screen: [{ n: 'Inside V5 › Thông tin triển khai', url: '' }],
          shots: [pc('26-phieu-thi-cong.jpg', 1920, 2060, 'Phiếu thi công sinh ngay sau khi đặt đơn COD (đã che SĐT, tài khoản).', [
            [366, 54, 545, 74, 'Mã PTC', '', 'r'], [350, 346, 725, 366, 'Tạo bởi Sale Online - HCM.ECOM.hifpt', 'dash', 'r'], [516, 376, 625, 400, 'Chưa phân công', '', 'r'],
            [345, 858, 1895, 910, 'Đơn HCMXL0026Z5U · Giga 13T + PLĐ · Bán mới · Kênh bán DKOL', '', 'b'], [345, 1080, 1895, 1146, 'Vật tư AC1200T, AX1800C · CS INT.26120059', 'green', 'b'],
            [1272, 1575, 1892, 1625, 'Khoản thu: Trả trước 2.700.000 + PLĐ 299.000', '', 'l'], [1272, 1955, 1892, 1980, 'Chưa thanh toán: kỹ thuật thu khi lắp', '', 't']])],
          qc: ['PTTT COD: phiếu thi công <b>sinh ngay</b> (khoảng 5 phút sau khi có hợp đồng), không cần thanh toán trước (QC xác nhận 09/12/2026).', 'Kênh bán trên phiếu = <b>DKOL</b>; vật tư mang mã chính sách INT.26120059.', 'Khung Khoản thu trên phiếu: còn phải thu 2.999.000đ, Chưa thanh toán.'] }
      ] }
  ] };
})();
