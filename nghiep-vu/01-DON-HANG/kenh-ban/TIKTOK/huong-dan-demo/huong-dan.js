/* Hướng dẫn demo lên đơn · kênh TikTok (SaleChannelID 21) · tạo đơn bằng Retry Order trên SPF Web Admin
   Được mindmap-don-hang-lite.html và mindmap-don-hang-v2.html nạp bằng <script src>. Cấu trúc bước: xem DKOL/huong-dan-demo/huong-dan.js và CLAUDE.md §6.
   Ảnh thật 09/12/2026: QC retry đơn TikTok (refcode owner kéo từ PRO, combo FPT Play Box 650 + Gói Premium 6 tháng) →
   đơn SPF 3684770 / HCMXL0026Z6Q · HĐ SGABP6834 · chính sách FSA.26030010. Đơn tự ký BBĐT, TikTok thu hộ nên không có khoản thu.
   QC thao tác, Claude chụp trong Chrome của QC. Đã che tên, SĐT, địa chỉ khách và tài khoản. Thanh toán, hóa đơn: theo TIKTOK.md. */
(function () {
  const DIR = 'nghiep-vu/01-DON-HANG/kenh-ban/TIKTOK/huong-dan-demo/';   // đường dẫn ảnh tính từ file mindmap
  const pc = (f, w, h, cap, marks) => ({ img: DIR + f, w, h, cap, marks });
  const W = 1920, H = 993;

  (window.GD_GUIDES = window.GD_GUIDES || {})['tiktok'] = { node: 'ch-tiktok', title: 'Lên đơn TikTok (Retry Order)', steps: [
    { phase: 'Chuẩn bị', t: 'Kiểm tra chính sách trên BP', src: 'real', who: 'qc',
      hit: ['policy'], rel: ['ch-tiktok'],
      badge: { policy: ['FSA.26030010'] },
      goal: 'Đơn TikTok kéo từ PRO về; SPF chỉ tạo được đơn khi STG có <b>chính sách</b> đúng kênh TikTok, đúng gói và thiết bị, và SKU của sàn đã được map.',
      screen: [{ n: 'BP › Chính sách › CS giá', url: 'http://bp-stag.fpt.net/', link: 1 }],
      shots: [pc('01-chinh-sach.jpg', 1905, 1320, 'Chính sách giá nền của đơn (đã che tài khoản).', [
        [398, 218, 702, 264, 'Mã, tên chính sách', '', 'b'],
        [398, 346, 702, 370, 'Service FPT Play Stand Alone', '', 'r'],
        [1168, 244, 1368, 316, 'Kênh bán hàng có Tiktok', 'green', 'b'],
        [1168, 430, 1368, 500, 'PT thanh toán Tiktokshop Thu Hộ', '', 'r'],
        [243, 718, 845, 742, 'Phạm vi 12T / 6T', 'dash', 'r'],
        [243, 1180, 1890, 1206, 'Gói Premium', '', 't'],
        [243, 1279, 1890, 1304, 'Thiết bị FPT Play Box 650', '', 't']])],
      act: ['Nhờ owner kéo đơn từ PRO về (kèm <b>refcode</b>), sao chép chính sách về STG và <b>map SKU</b>.', 'BP › Chính sách › CS giá › mở chính sách áp cho gói của đơn.'],
      qc: ['Kênh bán hàng có <b>Tiktok</b>; PT thanh toán có <b>Tiktokshop Thu Hộ</b>.', 'Gói và thiết bị trên chính sách khớp SKU của đơn (sellerSku FPTPLAY_PREMIUM_6T).'],
      data: [['Chính sách', 'FSA.26030010'], ['Refcode', '584744308838270416']],
      terms: [
        ['Refcode', 'Mã đơn bên TikTok. Dùng để tìm đơn trên màn Retry Order.'],
        ['Retry Order', 'Màn SPF Web Admin (menu E-Comercial) dùng để tạo lại đơn sàn trên STG và sửa địa chỉ bị lỗi map.'],
        ['Map SKU', 'Gắn mã sản phẩm của sàn (SKU) với gói, thiết bị FPT; owner làm trước.'],
        ['Thu hộ', 'Khách trả tiền cho sàn; sàn quyết toán về FTEL sau. Đơn không có khoản thu.'],
        ['Order Transaction', 'Giao dịch ghi nhận tiền của đơn sàn: lần 1 Thanh toán tạm, lần 2 Đã thanh toán khi sàn quyết toán.']] },

    { phase: 'Tạo đơn', t: 'Retry Order: tìm đơn theo refcode', src: 'real', who: 'qc',
      hit: ['ch-tiktok'],
      goal: 'Tìm đơn TikTok theo refcode. Đơn đã từng tạo trên STG thì hiện dòng đơn cũ: ngắt kết nối trước rồi mới tạo lại.',
      screen: [{ n: 'SPF Web Admin › E-Comercial › Retry Order', url: 'https://saleplatform-stag.fpt.net/web-admin/Account/Login', link: 1 }],
      shots: [pc('02-retry-tim-don.jpg', W, H, 'Tab Cập nhật chính sách: đơn tìm theo refcode.', [
        [293, 226, 674, 264, 'Source Tiktok', '', 'b'],
        [689, 226, 1070, 264, 'View By RefCode', 'dash', 'b'],
        [1085, 226, 1466, 264, 'Refcode', '', 'b'],
        [293, 280, 390, 318, 'Search', '', 'r'],
        [293, 455, 1862, 497, 'Đơn SPF cũ đang gắn với refcode', 'green', 'b']])],
      act: ['Chọn Source <b>Tiktok</b>, View By <b>RefCode</b>, nhập refcode › <b>Search</b>.', 'Có dòng đơn cũ thì bấm <b>ngắt kết nối đơn hàng</b> (cột Action).'],
      qc: ['Dòng đơn có SaleChannel Tiktok, CreatedBy hcm.partner.tiktokshop.'] },

    { phase: 'Tạo đơn', t: 'Cập nhật địa chỉ, SĐT rồi Submit', src: 'real', who: 'qc',
      hit: ['ch-tiktok', 'order'],
      badge: { order: ['SPF 3684770', 'temp'] },
      goal: 'Địa chỉ trên sàn thường không map được vào địa giới của FPT. Chọn lại tỉnh, quận, phường, đường rồi Submit để SPF tạo đơn.',
      shots: [pc('03-cap-nhat-dia-chi.jpg', W, H, 'Tab Cập nhật địa chỉ/SDT (đã che SĐT, địa chỉ khách).', [
        [557, 228, 1070, 268, 'Refcode › Load', '', 'b'],
        [293, 400, 1070, 465, 'Địa chỉ khách nhập trên sàn', 'dash', 'r'],
        [293, 600, 1070, 640, 'Location · District · Ward', '', 't'],
        [293, 686, 1070, 726, 'Street · AddressNo', '', 'l'],
        [293, 827, 369, 865, 'Submit', 'green', 'r'],
        [1100, 505, 1860, 860, 'Đơn trên TikTok: giá gốc, giảm giá sàn, SKU', 'dash', 'l']])],
      act: ['Chuyển tab <b>Cập nhật địa chỉ/SDT</b> › chọn Source, nhập refcode › <b>Load</b>.', 'Chọn Location, District, Ward, Street, nhập AddressNo, Phone › <b>Submit</b>.'],
      out: ['SPF tạo đơn Bán mới, CreatedBy hcm.partner.tiktokshop; sinh cùng lúc hợp đồng và phiếu thi công.'],
      qc: ['Ecom Order Detail: status COMPLETED, giá gốc, giảm giá sàn, sellerSku đúng sản phẩm cần test.'],
      data: [['Giá trên TikTok', 'gốc 1.450.000 · sàn giảm 319.000 · khách trả 1.131.000']] },

    { phase: 'Đơn hàng', t: 'Đơn SPF: dịch vụ, thanh toán, ký BBĐT', src: 'real', who: 'qc',
      hit: ['order', 'contract', 'minutes'],
      badge: { order: ['3684770 · Chưa thanh toán'], contract: ['HĐ SGABP6834'], minutes: ['Tự động ký'] },
      goal: 'Đơn SPF lúc tạo ở <b>Chưa thanh toán</b>. Gói thuê bao FPT Play tự ký BBĐT nên đơn có nhãn <b>Đã ký</b> ngay, QC không phải ký.',
      screen: [{ n: 'SPF Web Admin › Order › Order List › chi tiết', url: 'https://saleplatform-stag.fpt.net/web-admin/Order/ListOrder', link: 1 }],
      shots: [
        pc('04-spf-dich-vu.jpg', W, H, 'Chi tiết đơn › Thông tin dịch vụ, ngay sau khi tạo.', [
          [548, 72, 1058, 106, 'HiFPT chưa xác nhận · Chưa thanh toán', '', 'b'],
          [288, 232, 445, 278, 'OrderCode', '', 'r'],
          [288, 505, 445, 552, 'Hợp đồng', '', 'r'],
          [288, 560, 445, 606, 'TotalVAT 1.450.000', 'green', 'b'],
          [564, 310, 1862, 347, 'Gói Premium 6 tháng', '', 'b'],
          [564, 465, 1862, 502, 'FPT Play Box 650', '', 'tr']]),
        pc('05-spf-thong-tin.jpg', W, H, 'Vài giây sau: đơn có nhãn Đã ký (đã che thông tin khách).', [
          [1018, 72, 1118, 106, 'Đã ký', 'green', 'b'],
          [1216, 349, 1862, 374, 'Tiktokshop Thu Hộ', '', 'b'],
          [1216, 487, 1862, 512, 'Dịch vụ sub tự động ký BBĐT', '', 'b'],
          [560, 821, 1205, 847, 'SaleChannel Tiktok', '', 't']])],
      qc: ['SaleChannel Tiktok; PaymentType <b>Tiktokshop Thu Hộ</b>; trạng thái <b>Chưa thanh toán</b>.', 'Loại kí biên bản "Dịch vụ sub tự động ký BBĐT" thì nhãn <b>Đã ký</b> có ngay, không có bước ký trên Hi FPT.', 'Dịch vụ, thiết bị khớp SKU trên sàn.'],
      data: [['Đơn SPF', '3684770 · HCMXL0026Z6Q'], ['TotalVAT', '1.450.000']],
      guess: ['TotalVAT 1.450.000 = giá gốc trên TikTok, chưa trừ 319.000 sàn giảm; số tiền lên hóa đơn: hỏi owner.'] },

    { phase: 'Sau khi có đơn', t: 'Hậu kỳ: hợp đồng, phiếu thi công, thanh toán', src: 'real', who: 'qc',
      hit: ['contract', 'deploy'], rel: ['order'],
      badge: { deploy: ['PTC Chưa phân công'], receipt: ['Không có khoản thu', 'guess'] },
      goal: 'Có đơn SPF thì sinh cùng lúc hợp đồng và phiếu thi công (Giao hàng). TikTok thu hộ nên <b>không có khoản thu</b>.',
      tabs: [
        { tab: 'Hợp đồng', hit: ['contract'], rel: ['order'],
          shots: [pc('06-hop-dong.jpg', 1924, 997, 'Inside › Quản lý hợp đồng › Tình trạng (đã che tên, SĐT, địa chỉ).', [
            [200, 150, 592, 180, 'Số HĐ', '', 'b'],
            [614, 150, 1005, 180, 'Ngày HĐ', 'dash', 'b'],
            [200, 282, 728, 312, 'Tình trạng Bình thường', 'green', 'b']])],
          qc: ['Số HĐ = Contract trên SPF; tình trạng Bình thường.'] },
        { tab: 'Phiếu thi công', hit: ['deploy'], rel: ['order'],
          shots: [pc('07-phieu-thi-cong.jpg', W, 1039, 'Inside V5 › Thông tin triển khai theo số HĐ (đã che thông tin khách, tài khoản).', [
            [12, 505, 307, 706, 'Phiếu triển khai mới · Chưa phân công', '', 'r'],
            [350, 375, 632, 398, 'Tình trạng phiếu', 'green', 'b'],
            [1162, 240, 1236, 262, 'BBĐT cần kí', 'dash', 'l'],
            [348, 872, 1890, 922, 'Gói Premium 6T · FPT Play Box 650 · Giao hàng', '', 't']])],
          qc: ['Phiếu Triển khai mới, loại giao dịch Giao hàng, đơn vị tạo hcm.partner.tiktokshop.', 'Gói dịch vụ, vật tư đúng như đơn.'],
          guess: ['Phiếu hiện nhãn "BBĐT cần kí" dù đơn SPF đã Đã ký; cột Kênh bán ghi SaleClub: hỏi owner.'] },
        { tab: 'Thanh toán', src: 'doc', hit: ['receipt', 'invoice'], rel: ['order', 'deploy'],
          act: ['Tạo <b>Order Transaction</b> trạng thái <b>Thanh toán tạm</b> (khách đã trả cho sàn) → đơn SPF sang <b>Đã thanh toán</b>.', 'Hoàn tất phiếu thi công (xem 00-CHUNG.md §5).'],
          out: ['Xuất hóa đơn theo RULE-XHD, gạch nợ hóa đơn tạm.', 'Sàn quyết toán: Order Transaction sang Đã thanh toán, Order Paid ghi phí sàn và tiền FTEL thực lãnh; IIA gạch nợ hóa đơn thật.'],
          qc: ['Không có khoản thu; tiền đi theo Order Transaction.'] }] }
  ] };
})();
