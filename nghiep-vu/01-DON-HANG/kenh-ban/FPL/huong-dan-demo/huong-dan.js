/* Hướng dẫn demo lên đơn · kênh FPL (Web FPT Play dev.fptplay.vn, SaleChannelID 10) · mua gói FPT Play
   Được mindmap-don-hang-lite.html nạp bằng <script src>. Cấu trúc bước: xem DKOL/huong-dan-demo/huong-dan.js và CLAUDE.md §6.
   Ảnh: khảo sát của tool data_tool/FPL (khao-sat/*.png, 19/10/2026, gói v-vip2, SĐT test của tool), cắt bỏ chân trang.
   Thanh toán thẻ: tool đã chạy thành công (giao dịch 1792404474-38297814) nhưng chưa có ảnh màn cổng thẻ / màn kết quả.
   Nguồn: data_tool/FPL (README, CLAUDE.md, khao-sat/KHAO_SAT.md) · FPL/FPL.md · 00-CHUNG.md §4.0 (trường hợp 6) */
(function () {
  const WEB = 'https://dev.fptplay.vn/dich-vu/v-vip2?from_source=main';
  const SPF = 'http://saleplatform-stag.fpt.net/web-admin/Account/Login';
  const DIR = 'nghiep-vu/01-DON-HANG/kenh-ban/FPL/huong-dan-demo/';   // đường dẫn ảnh tính từ file mindmap
  const CAP = 'Ảnh thật do tool data_tool/FPL chụp trên dev.fptplay.vn ngày 19/10/2026 (SĐT test của tool).';
  const shot = (img, w, h, marks, cap) => ({ img: DIR + img, w, h, cap: cap || CAP, marks });
  (window.GD_GUIDES = window.GD_GUIDES || {})['fpl'] = Object.assign({ node: 'ch-fpl' }, {
    title: 'Lên đơn FPL (mua gói FPT Play)',
    steps: [
      { phase: 'Web FPL', t: 'Mở link gói → đồng ý Quyền riêng tư', src: 'real',
        hit: ['ch-fpl'], rel: ['policy'],
        screen: [{ n: 'Trang gói (vd V.VIP 2)', url: WEB, link: 1 }],
        shots: [shot('01-quyen-rieng-tu.jpg', 1440, 880, [
          [462, 288, 960, 333, 'Bắt buộc tick (đã tick sẵn)', 'green', 'r'],
          [462, 345, 960, 632, 'Không bắt buộc', 'dash', 'r'],
          [728, 726, 976, 773, 'Tiếp tục', '', 'r']])],
        act: ['Mở link gói <code>/dich-vu/&lt;gói&gt;</code>.', 'Popup <b>Dữ liệu & Quyền riêng tư</b>: giữ ô đầu → <b>Tiếp tục</b>.'],
        out: ['Chưa đăng nhập thì trang gói chỉ hiện khung trống, phải đăng nhập mới thấy giá.'] },
      { phase: 'Web FPL', t: 'Đăng nhập bằng SĐT + OTP', src: 'real',
        hit: ['ch-fpl'],
        shots: [
          shot('02-dang-nhap.jpg', 1440, 720, [
            [522, 360, 918, 416, 'Nhập SĐT của khách', '', 'r'],
            [522, 448, 918, 496, 'Tiếp tục', '', 'r'],
            [520, 546, 900, 608, 'Đồng ý điều khoản (đã tick sẵn)', 'green', 'r']]),
          shot('03-otp.jpg', 1440, 720, [
            [522, 430, 854, 486, 'Nhập OTP gửi qua Zalo', '', 'l'],
            [522, 518, 918, 566, 'Xác nhận', '', 'r']])],
        act: ['Nhập SĐT → <b>Tiếp tục</b>.', 'Nhập <b>OTP</b> (Zalo) → <b>Xác nhận</b>.'],
        data: [['SĐT test', '0964633310 (dev có OTP mặc định, hỏi người phụ trách tool)']],
        warn: ['SĐT khác SĐT test thì báo "Mã OTP không đúng".'] },
      { phase: 'Kỳ hạn và thanh toán', t: 'Chọn kỳ hạn, PTTT → Thanh toán', src: 'real',
        hit: ['ch-fpl', 'policy'],
        shots: [shot('04-ky-han-pttt.jpg', 1440, 930, [
          [945, 175, 982, 212, 'Đóng popup mời lắp Internet (không bắt buộc)', '', 'r'],
          [90, 229, 440, 310, 'Chọn kỳ hạn', '', 't'],
          [90, 386, 440, 554, 'Chọn PTTT: Thẻ tín dụng / Ví MoMo', '', 'b'],
          [896, 779, 1325, 827, 'Thanh toán', '', 'l']])],
        act: ['Đóng popup <b>Thông tin đăng ký</b> (mời lắp Internet).', 'Chọn <b>kỳ hạn</b> và <b>PTTT</b> (mã khuyến mãi, tự gia hạn nếu cần).', 'Bấm <b>Thanh toán</b>.'],
        out: ['Chuyển sang cổng thanh toán (thẻ: Foxpay/NAPAS; MoMo: mở ví / quét QR).'],
        data: [['Gói', 'V.VIP 2 · 1 tháng · 160.000đ (đã gồm VAT)'], ['PTTT', 'Thẻ tín dụng (INTERNATIONAL)']],
        warn: ['Chưa đóng popup thì nút Thanh toán bị che.', 'Tài khoản đang có gói: số tiền thực trừ phần gói cũ còn lại (tool ghi nhận 80.000đ thay vì 160.000đ).'] },
      { phase: 'Thanh toán', t: 'Trả tiền thành công → đơn, khoản thu Đã TT, BBĐT', src: 'doc',
        hit: ['order', 'contract', 'receipt', 'minutes'], rel: ['ch-fpl'],
        badge: { order: ['Tạo khi TT thành công'], contract: ['Active gói', 'guess'], receipt: ['160.000đ · Đã TT'], minutes: ['BBĐT auto ký'], deploy: ['Không có phiếu', 'temp'] },
        act: ['Nhập thẻ test + OTP trên cổng thanh toán (tool tự làm, ~10 đến 60 giây).'],
        out: ['<b>Trả trước</b>: khách trả tiền ngay lúc đăng ký, không có thanh toán sau.', 'Thanh toán thành công thì hệ thống tạo <b>đơn hàng</b> + <b>khoản thu Đã thanh toán</b>, gói lên tài khoản ngay.', '<b>Không có giao & lắp đặt</b> (không phiếu), <b>BBĐT tự ký</b>.'],
        data: [['Mã giao dịch (tool)', '1792404474-38297814 · SUCCESS'], ['Gói trên tài khoản', 'V.VIP 2, gia hạn tới 19/12/2026']],
        warn: ['Chưa có ảnh cổng thẻ / màn kết quả (tool chạy ngầm). Tra đơn trên SPF bằng mã giao dịch: chưa xác nhận.'],
        guess: ['Có sinh số hợp đồng không và định dạng thế nào: chưa có dữ liệu (00-CHUNG §4.4 chỉ nói active dịch vụ trong hợp đồng).'] },
      { phase: 'Sau khi có đơn', t: 'Cọc → hóa đơn (sau 2 giờ) → gạch nợ', src: 'doc',
        hit: ['receipt', 'invoice', 'postproc', 'revenue'], rel: ['minutes'],
        screen: [{ n: 'SPF Web admin › chi tiết đơn', url: SPF, link: 1 }],
        badge: { invoice: ['Sau 2 giờ từ lúc tạo đơn'], postproc: ['Gạch nợ theo cọc'] },
        act: ['Khách muốn lấy hóa đơn: bấm <b>Xuất hóa đơn</b> ở thông báo tạo đơn thành công, hoặc <b>Tài khoản & cài đặt › Quản lý thanh toán và gói › Xuất hóa đơn</b> (trong 2 giờ).'],
        out: ['Tiền vào <b>cọc</b> → sau <b>2 giờ</b> xuất hóa đơn (worker 2 giờ/lần, mốc 22:05; sau 22h là realtime) → <b>gạch nợ theo cọc</b> → trả trước thì add tiền trả trước.', 'Không nhập / quá 2 giờ: xuất theo thông tin hợp đồng.'],
        warn: ['Kiểm tra thanh toán: Inside › Foxpay › Thanh toán online › Đối soát khoản thu online.'] }
    ]
  });
})();
