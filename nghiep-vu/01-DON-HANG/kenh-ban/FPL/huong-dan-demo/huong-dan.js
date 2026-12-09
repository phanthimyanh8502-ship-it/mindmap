/* Hướng dẫn demo lên đơn · kênh FPL (Web FPT Play dev.fptplay.vn, SaleChannelID 10) · mua gói FPT Play
   Được mindmap-don-hang-lite.html và mindmap-don-hang-v2.html nạp bằng <script src>. Cấu trúc bước: xem DKOL/huong-dan-demo/huong-dan.js và CLAUDE.md §6.
   Ảnh thật 09/12/2026: QC mua gói trên dev.fptplay.vn và mở hậu kỳ trong Chrome, Claude chụp màn hình qua cổng debug của Chrome.
   Đơn mẫu #3684745 · gói V.VIP 1 · 1 tháng · 130.000đ · thẻ tín dụng test (cổng Foxpay) · chính sách FSA.26060002 · gắn vào HĐ có sẵn LITEA010.
   Riêng ảnh 02-quyen-rieng-tu.jpg: tool data_tool/FPL chụp 19/10/2026 (lần chạy 09/12 không hiện popup này).
   Đã che SĐT, email, tài khoản nhân viên. Nguồn: FPL/FPL.md · 00-CHUNG.md §4.0 (trường hợp 6) */
(function () {
  const DIR = 'nghiep-vu/01-DON-HANG/kenh-ban/FPL/huong-dan-demo/';   // đường dẫn ảnh tính từ file mindmap
  const CAP = 'Ảnh dev.fptplay.vn ngày 09/12/2026 (đã che SĐT).';
  const pc = (f, w, h, cap, marks) => ({ img: DIR + f, w, h, cap: cap || CAP, marks });
  const W = 1920, H = 894;

  (window.GD_GUIDES = window.GD_GUIDES || {})['fpl'] = { node: 'ch-fpl', title: 'Lên đơn FPL (mua gói FPT Play)', steps: [
    { phase: 'Chuẩn bị', t: 'Kiểm tra chính sách trên BP', src: 'real', who: 'qc',
      hit: ['policy'], rel: ['ch-fpl'],
      badge: { policy: ['CS FSA.26060002'] },
      goal: 'Web FPT Play chỉ bán được gói khi có chính sách cho kênh FPL; giá từng gói, kỳ hạn và PTTT trên web đều load từ chính sách này.',
      screen: [{ n: 'BP › CS giá › Chính sách giá nền - dịch vụ (tìm theo Số QĐ / Mã CS)', url: 'http://bp-stag.fpt.net/' }],
      shots: [pc('01-chinh-sach.jpg', 1905, 1360, 'BP staging 09/12/2026, chính sách FSA.26060002 "Bán Gói (SA - Web) - Mặc định" (đã che tài khoản).', [
        [398, 218, 702, 264, '① Mã CS, tên chính sách', '', 't'],
        [398, 346, 702, 368, '② Service FPT Play Stand Alone', '', 'b'],
        [1168, 244, 1368, 270, '③ Kênh bán hàng FPL', 'green', 'r'],
        [728, 430, 1148, 480, '④ Đơn vị bán hàng FPL Partner', '', 'b'],
        [1168, 430, 1368, 568, '⑤ PT Thanh toán', '', 'r'],
        [244, 1253, 1890, 1300, '⑥ Gói V.VIP 1: 1 tháng 130.000 · 12 tháng 1.560.000', 'green', 'in']])],
      act: ['Mở BP › CS giá, tìm mã chính sách.', 'Đối chiếu kênh, gói, giá với trang gói trên web FPT Play.'],
      qc: ['Chính sách có Kênh bán hàng <b>FPL</b>, Service <b>FPT Play Stand Alone</b>, phạm vi toàn quốc.', 'Giá gói, kỳ hạn trên web phải khớp bảng Dịch vụ: V.VIP 1 1 tháng = 130.000đ, 12 tháng = 1.560.000đ.'],
      data: [['Mã chính sách', 'FSA.26060002'], ['Gói mẫu', 'V.VIP 1 · 1 tháng 130.000 · 12 tháng 1.560.000']],
      terms: [
        ['FPL', 'Kênh web / app FPT Play: khách tự đăng nhập bằng SĐT và mua gói xem truyền hình, phim.'],
        ['Trả trước', 'Khách trả tiền ngay lúc mua gói; thanh toán xong mới có đơn.'],
        ['Khoản thu', 'Số tiền khách trả cho đơn. FPL trả online nên khoản thu <b>Đã thanh toán</b> ngay.'],
        ['Không triển khai', 'Gói FPT Play kích hoạt trên tài khoản, không có giao & lắp đặt (không có phiếu thi công), BBĐT hệ thống tự ký.']] },

    { phase: 'Web FPL', t: 'Mở trang gói, đăng nhập bằng SĐT + OTP', src: 'real', who: 'tool',
      hit: ['ch-fpl'], rel: ['policy'],
      goal: 'Khách đăng nhập tài khoản FPT Play bằng số điện thoại. Chưa đăng nhập thì trang gói không hiện giá.',
      screen: [{ n: 'Trang gói (vd V.VIP 1)', url: 'https://dev.fptplay.vn/dich-vu/v-vip1?from_source=main', link: 1 }],
      shots: [
        pc('02-quyen-rieng-tu.jpg', 1440, 880, 'Popup Dữ liệu & Quyền riêng tư (ảnh tool chụp 19/10/2026; chỉ hiện ở lần vào đầu).', [
          [462, 288, 960, 333, 'Bắt buộc tick (đã tick sẵn)', 'green', 'r'],
          [462, 345, 960, 632, 'Không bắt buộc', 'dash', 'r'],
          [728, 726, 976, 773, 'Tiếp tục', '', 'r']]),
        pc('03-dang-nhap.jpg', W, H, 'Đăng nhập hoặc đăng ký (đã che SĐT).', [
          [762, 357, 1158, 412, 'Nhập SĐT của khách', '', 'r'],
          [762, 445, 1158, 492, 'Tiếp tục', '', 'r'],
          [760, 543, 1132, 604, 'Đồng ý điều khoản (đã tick sẵn)', 'green', 'r']]),
        pc('04-otp.jpg', W, H, 'Xác thực tài khoản FPT ID: nhập mã gửi qua SMS.', [
          [1277, 495, 1604, 543, 'Nhập OTP (hết hạn sau 120 giây)', '', 'l']])],
      act: ['Mở link gói <code>/dich-vu/&lt;gói&gt;</code>; popup Quyền riêng tư (nếu có): giữ ô đầu › <b>Tiếp tục</b>.', 'Nhập SĐT › <b>Tiếp tục</b> › nhập <b>OTP</b> gửi qua SMS.'],
      out: ['Đăng nhập xong quay lại trang gói, góc phải hiện tài khoản và gói đang dùng.'],
      qc: ['Đăng nhập bằng SĐT test có nhận OTP; SĐT này là tài khoản FPT Play của khách.'] },

    { phase: 'Kỳ hạn và thanh toán', t: 'Chọn kỳ hạn, PTTT → Thanh toán', src: 'real', who: 'tool',
      hit: ['ch-fpl', 'policy'],
      badge: { 'ch-fpl': ['V.VIP 1 · 1 tháng · 130.000đ'] },
      goal: 'Chọn kỳ hạn gói và phương thức thanh toán. Giá từng kỳ hạn load theo chính sách.',
      shots: [
        pc('05-thong-tin-dang-ky.jpg', W, H, 'Popup Thông tin đăng ký: mời lắp thêm Internet (đã che SĐT).', [
          [1180, 172, 1216, 208, 'Đóng: không đăng ký lắp Internet', '', 'r'],
          [707, 312, 1000, 342, 'Tick = đăng ký lắp Internet (không bắt buộc)', 'dash', 'l'],
          [707, 660, 1201, 708, 'Tiếp tục: gửi đăng ký lắp Internet', 'dash', 'b']]),
        pc('06-ky-han-pttt.jpg', W, H, 'Màn Kỳ hạn và thanh toán (đã che SĐT).', [
          [324, 229, 695, 315, 'Kỳ hạn 1 tháng 130.000đ', 'green', 't'],
          [324, 390, 1081, 875, 'PTTT: thẻ tín dụng, MoMo, ZaloPay, chuyển khoản, Viettel Money', '', 'in'],
          [1106, 300, 1583, 410, 'Dịch vụ V.VIP 1 · 1 tháng', '', 'l'],
          [1130, 779, 1559, 827, 'Thanh toán', '', 't'],
          [918, 128, 1588, 154, 'Đang có gói khác: gói mới kích hoạt khi gói cũ hết hạn', 'dash', 'b']])],
      act: ['Popup <b>Thông tin đăng ký</b> (mời lắp Internet): bấm <b>✕</b> nếu chỉ mua gói.', 'Chọn <b>kỳ hạn</b> và <b>PTTT</b> (mã khuyến mãi, tự gia hạn nếu cần) › bấm <b>Thanh toán</b>.'],
      out: ['Chuyển sang cổng thanh toán (thẻ: cổng Foxpay; ví: mở ví / quét QR).'],
      data: [['Gói', 'V.VIP 1 · 1 tháng · 130.000đ (đã gồm VAT)'], ['PTTT', 'Thẻ tín dụng']],
      qc: ['Kỳ hạn và giá khớp chính sách: 1 tháng 130.000đ, 12 tháng 1.560.000đ.', 'Tổng thanh toán = giá kỳ hạn đã chọn (trừ khuyến mãi nếu có).'],
      warn: ['Chưa đóng popup thì nút Thanh toán bị che.'] },

    { phase: 'Thanh toán', t: 'Trả tiền bằng thẻ trên cổng thanh toán', src: 'real', who: 'tool',
      hit: ['ch-fpl', 'order', 'receipt'],
      goal: 'Khách nhập thẻ và OTP trên cổng thanh toán của FPT Telecom. Trả tiền thành công thì hệ thống mới tạo đơn.',
      shots: [
        pc('07-nhap-the.jpg', W, H, 'Cổng thanh toán: nhập thông tin thẻ (thẻ test).', [
          [569, 278, 997, 328, 'Số thẻ test', '', 'l'],
          [569, 390, 997, 440, 'Tên in trên thẻ', '', 'l'],
          [569, 518, 997, 568, 'Ngày hết hạn, CVV', '', 'l'],
          [553, 602, 1013, 642, 'Thanh toán 130.000đ', '', 'b'],
          [1029, 40, 1353, 310, 'Mã đơn hàng trên cổng, số tiền', 'dash', 'r']]),
        pc('08-otp-the.jpg', W, H, 'Xác thực chủ thẻ (thẻ test hiện sẵn OTP).', [
          [798, 525, 1093, 617, 'Nhập OTP › Submit', '', 'r']]),
        pc('09-cong-tt-thanh-cong.jpg', W, H, 'Cổng thanh toán báo thành công, tự quay lại FPT Play.', [
          [560, 80, 1360, 355, 'Thanh toán thành công · 130.000đ', 'green', 'b']])],
      act: ['Nhập số thẻ, tên, ngày hết hạn, CVV › <b>Thanh toán</b>.', 'Nhập <b>OTP</b> › Submit. Cổng tự quay lại FPT Play.'],
      out: ['Trả tiền thành công thì hệ thống tạo <b>đơn hàng</b> và <b>khoản thu Đã thanh toán</b>; gói lên tài khoản.'],
      data: [['Mã giao dịch', '1796805300-38297815'], ['Thời gian', '09/12/2026 15:35 (tạo) · 15:36 (thành công)']] },

    { phase: 'Thanh toán', t: 'Giao dịch thành công: có đơn, khoản thu Đã TT', src: 'real', who: 'qc',
      hit: ['order', 'contract', 'receipt', 'minutes'], rel: ['ch-fpl'],
      badge: { order: ['#3684745 · Bán thêm'], contract: ['HĐ có sẵn LITEA010'], receipt: ['130.000đ · Đã TT'], minutes: ['Không có BBĐT để ký', 'temp'], deploy: ['Không có phiếu', 'temp'] },
      goal: 'Màn kết quả trên FPT Play. Từ đây khách có thể bấm <b>Xuất hóa đơn</b> để tự nhập thông tin hóa đơn.',
      shots: [pc('10-giao-dich-thanh-cong.jpg', W, H, 'Giao dịch thành công (đã che SĐT).', [
        [674, 370, 1234, 520, 'Mã giao dịch · gói V.VIP 1 · 15:36 09/12/2026', '', 'r'],
        [674, 699, 948, 747, 'Xuất hóa đơn', '', 'l'],
        [674, 765, 1234, 815, 'Quá 2 giờ không hỗ trợ xuất hóa đơn', 'dash', 'b']])],
      out: [
        'Có <b>đơn hàng</b> (SPF: loại Bán thêm, người tạo HCM.fplsystem) gắn vào <b>hợp đồng có sẵn</b> của tài khoản; <b>khoản thu Đã thanh toán</b>.',
        '<b>Không có phiếu thi công</b>, <b>không có BBĐT để khách ký</b> (hệ thống tự ký).'],
      qc: ['Số tiền, gói, kỳ hạn trên màn kết quả đúng như đã chọn.'] },

    { phase: 'Hóa đơn', t: 'Khách tự xuất hóa đơn (trong 2 giờ)', src: 'real', who: 'qc',
      hit: ['invoice'], rel: ['ch-fpl', 'receipt'],
      badge: { invoice: ['Khách nhập trong 2 giờ'] },
      goal: 'Khách muốn hóa đơn mang thông tin riêng thì nhập trong 2 giờ sau khi thanh toán. Không nhập hoặc quá 2 giờ thì hóa đơn phát hành theo thông tin hợp đồng.',
      shots: [
        pc('11-xuat-hoa-don-ds.jpg', W, H, 'Tài khoản › Quản lý thanh toán và gói › Xuất hóa đơn.', [
          [532, 246, 1490, 312, 'Giao dịch vừa mua: gói, mã giao dịch, thời gian, giá', '', 'b'],
          [1518, 263, 1626, 295, 'Xuất hóa đơn', '', 'b']]),
        pc('12-thong-tin-hoa-don.jpg', W, H, 'Popup Cung cấp thông tin hóa đơn (phần trên).', [
          [704, 165, 1206, 235, 'Loại hóa đơn: Công ty / Cá nhân', '', 'r'],
          [704, 255, 1206, 435, 'Họ tên, địa chỉ bắt buộc', '', 'r'],
          [704, 445, 1206, 630, 'Hộ chiếu, mã định danh: không bắt buộc', 'dash', 'r']]),
        pc('13-thong-tin-hoa-don-email.jpg', W, H, 'Phần dưới popup (đã che email).', [
          [704, 465, 1206, 550, 'Email nhận hóa đơn bắt buộc', '', 'r'],
          [966, 733, 1216, 781, 'Xác nhận', '', 't']]),
        pc('14-xuat-hoa-don-that-bai.jpg', W, H, 'Kết quả sau khi bấm Xác nhận lúc 15:37 (2 phút sau thanh toán).', [
          [1468, 136, 1868, 279, 'Yêu cầu xuất hóa đơn thất bại: "quá thời gian hỗ trợ"', '', 'b'],
          [970, 395, 1230, 500, 'Danh sách trống', 'dash', 'l']])],
      act: ['Bấm <b>Xuất hóa đơn</b> ở màn kết quả, hoặc vào <b>Tài khoản & cài đặt › Quản lý thanh toán và gói › Xuất hóa đơn</b>.', 'Chọn loại hóa đơn, nhập họ tên, địa chỉ, email › <b>Xác nhận</b>.'],
      qc: ['Danh sách hiện đúng giao dịch vừa mua, giá 130.000đ.', 'Gửi thông tin trong 2 giờ thì phải thành công; quá 2 giờ thì ẩn nút Xuất hóa đơn.'],
      guess: ['Lần chạy 09/12/2026: bấm Xác nhận lúc 15:37, chỉ 2 phút sau khi thanh toán, vẫn báo <b>thất bại do quá thời gian hỗ trợ</b> rồi danh sách trống. Trái với quy định 2 giờ: QC đang kiểm tra.'] },

    { phase: 'Hậu kỳ', t: 'Hậu kỳ: kiểm tra đơn hàng, hợp đồng, khoản thu, hóa đơn', src: 'real', who: 'qc',
      hit: ['order', 'contract', 'receipt', 'invoice'], rel: ['policy'],
      goal: 'Đơn FPL đã trả tiền: kiểm từng nơi bên dưới. Không có phiếu thi công, không có BBĐT để ký. Ảnh chụp ngày 09/12/2026.',
      tabs: [
        { tab: 'Đơn hàng', hit: ['order'], rel: ['policy'], screen: [{ n: 'SPF Web Admin › Order › Chi tiết đơn hàng', url: '' }],
          shots: [pc('15-spf-don-hang.jpg', W, H, 'SPF › Chi tiết đơn hàng #3684745 › Thông tin dịch vụ.', [
            [546, 72, 1092, 104, 'HiFPT chưa xác nhận · Đã thanh toán · Đã ký (tự ký)', '', 'b'],
            [290, 334, 356, 356, 'Bán thêm', '', 'r'],
            [290, 552, 366, 574, 'HĐ LITEA010', '', 'r'],
            [290, 662, 404, 684, 'Người tạo HCM.fplsystem', 'dash', 'r'],
            [564, 310, 1862, 347, 'FPTPlaySA · FPTPlaySAExtraOTT · Gói V.VIP 1 · 1 tháng', 'green', 'b'],
            [1446, 178, 1553, 207, 'Không có phiếu thi công', 'dash', 'b']])],
          qc: ['Trạng thái <b>Đã thanh toán</b>; ORDERTYPE <b>Bán thêm</b> vì tài khoản đã có hợp đồng; CREATEBY <b>HCM.fplsystem</b>; TOTALVAT 130.000.', 'Dịch vụ: FPTPlaySA, gói V.VIP 1, 1 tháng, PromotionName 1 tháng 130.000 theo chính sách.'] },
        { tab: 'Hợp đồng', hit: ['contract'], screen: [{ n: 'Inside › Quản lý hợp đồng › Chi tiết tình trạng hợp đồng', url: '' }],
          shots: [pc('16-hop-dong.jpg', W, H, 'Inside › Chi tiết tình trạng hợp đồng LITEA010 (đã che tài khoản).', [
            [409, 269, 585, 297, 'Số HĐ LITEA010', '', 'r'],
            [750, 269, 995, 297, 'Ngày HĐ 17/04/2025: HĐ có sẵn', 'dash', 'b'],
            [750, 237, 995, 265, 'Loại thuê bao Offnet', '', 't']])],
          qc: ['Đơn gắn vào hợp đồng có sẵn của tài khoản FPT Play, <b>không sinh hợp đồng mới</b>.'] },
        { tab: 'Khoản thu', hit: ['receipt'], screen: [{ n: 'Inside › Foxpay › Thanh toán online › Đối soát khoản thu online', url: '' }],
          shots: [pc('17-khoan-thu.jpg', 1924, 898, 'Tìm theo số hợp đồng LITEA010, ngày phát hành 09/12/2026.', [
            [154, 538, 1922, 585, 'SG26L3389043 · 120.370 + VAT 9.630 = 130.000 · Đã thanh toán', 'green', 'b']])],
          qc: ['Khoản thu = tổng tiền đơn 130.000đ, tình trạng <b>Đã thanh toán</b> ngay khi mua.'] },
        { tab: 'Hóa đơn', hit: ['invoice', 'postproc'], badge: { invoice: ['HĐơn U26SG00003999'], postproc: ['Gạch nợ theo cọc'] },
          screen: [{ n: 'Inside › Quản lý Kế toán › Liệt kê cước › tìm theo số hợp đồng › Chi tiết của Hóa đơn', url: '' }],
          shots: [pc('18-hoa-don.jpg', 1924, 997, 'Inside › Chi tiết của hóa đơn U26SG00003999, hợp đồng LITEA010 (QC mở 09/12/2026).', [
            [425, 108, 595, 144, 'Số hóa đơn', '', 't'],
            [909, 108, 1080, 182, 'Ngày phát hành 04/12/2026 · 130.000', 'dash', 'b'],
            [909, 182, 1810, 256, 'Kính gửi, địa chỉ = thông tin hợp đồng', '', 'b'],
            [211, 410, 1787, 568, 'Khoản thu 120.370 + VAT 8% 9.630 = 130.000', 'green', 'in'],
            [211, 769, 1787, 838, 'Cước FPT Play · Gói V.VIP 1 · sale HCM.Fplsystem', '', 'b']])],
          act: ['Inside › Liệt kê cước: Tìm theo <b>Số hợp đồng</b> › Xem báo cáo › tab <b>Chi tiết của Hóa đơn</b>.'],
          out: ['Tiền vào <b>cọc</b> → sau <b>2 giờ</b> xuất hóa đơn (worker 2 giờ/lần, mốc 22:05; sau 22h là realtime) → <b>gạch nợ theo cọc</b>.', 'Khách không nhập thông tin hoặc quá 2 giờ: hóa đơn phát hành theo thông tin hợp đồng.'],
          qc: ['Hóa đơn: tổng 130.000đ (120.370 + VAT 8% 9.630), loại dịch vụ Cước FPT Play, gói V.VIP 1, tên sale HCM.Fplsystem.', 'Kính gửi / địa chỉ: khách không nhập được thông tin hóa đơn nên phát hành theo thông tin hợp đồng.'],
          guess: ['Hóa đơn đang xem có ngày phát hành và khoản thu <b>04/12/2026</b>, trong khi đơn mẫu và khoản thu SG26L3389043 là <b>09/12/2026</b>: có thể là hóa đơn của lần mua V.VIP 1 trước trên cùng hợp đồng LITEA010. QC đang đối chiếu.'] }
      ] }
  ] };
})();
