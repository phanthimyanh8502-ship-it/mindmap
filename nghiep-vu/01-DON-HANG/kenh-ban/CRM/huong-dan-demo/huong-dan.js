/* Hướng dẫn demo lên đơn · kênh CRM (Web CRM crm-stag.fpt.net, SaleChannelID 13) · FPT Play SME (Hospitality)
   Được mindmap-don-hang-lite.html và mindmap-don-hang-v2.html nạp bằng <script src>. Cấu trúc bước: xem DKOL/huong-dan-demo/huong-dan.js và CLAUDE.md §6.
   Ảnh thật 09/12/2026 theo đơn QC tạo 20/10/2026 (đã có Order ID SPF, phiếu thi công, khoản thu): chính sách FPS.26100017 (Id 28043) ·
   cơ hội CH2610200004 · báo giá CH2610200004_BG01 V1 · đơn CRM DH2610200004-002 · HĐ SGABP5055 · đơn SPF 3676916 / HCMSC0026T4K.
   QC mở các màn, Claude chụp trong Chrome của QC. Đã che SĐT, CCCD, email và tài khoản nhân viên. */
(function () {
  const DIR = 'nghiep-vu/01-DON-HANG/kenh-ban/CRM/huong-dan-demo/';   // đường dẫn ảnh tính từ file mindmap
  const pc = (f, w, h, cap, marks) => ({ img: DIR + f, w, h, cap, marks });
  const W = 1920, H = 993;

  (window.GD_GUIDES = window.GD_GUIDES || {})['crm'] = { node: 'ch-crm', title: 'Lên đơn CRM (FPT Play SME)', tool: 'CRM Data Tool', steps: [
    { phase: 'Chính sách', t: 'Kiểm tra chính sách giá trên BP', src: 'real', who: 'qc',
      hit: ['policy'], rel: ['ch-crm'],
      badge: { policy: ['FPS.26100017 · Id 28043'] },
      goal: 'Giá trên báo giá CRM lấy từ <b>chính sách giá nền</b> trên BP. Chính sách phải đúng kênh <b>CRM</b>, dịch vụ <b>FPT Play SME</b> và còn hiệu lực thì báo giá mới được ban hành.',
      screen: [{ n: 'BP › Chính sách › CS giá', url: 'http://bp-stag.fpt.net/', link: 1 }],
      shots: [pc('01-chinh-sach.jpg', 1905, 1280, 'Chính sách giá nền của báo giá (đã che tài khoản).', [
        [398, 218, 702, 264, 'Mã, tên chính sách', '', 'b'],
        [398, 266, 702, 288, 'Thời gian hiệu lực', 'dash', 'r'],
        [398, 346, 702, 370, 'Service FPT Play SME', '', 'r'],
        [1168, 244, 1368, 270, 'Kênh bán hàng CRM', '', 'b'],
        [1168, 430, 1368, 500, 'PT thanh toán', 'dash', 'r'],
        [243, 1185, 1890, 1272, 'Giá từng dịch vụ: 80.000 · 10.000 · 50.000', 'green', 't'],
        [1765, 126, 1900, 148, 'Hết hiệu lực sau 18/11', 'dash', 'l']])],
      act: ['BP › Chính sách › <b>CS giá</b> › tìm theo Id chính sách (lấy ở bảng version báo giá, bước 3).'],
      qc: ['Kênh bán hàng có <b>CRM</b>, Service <b>FPT Play SME</b>.', 'Giá từng dịch vụ trên chính sách = đơn giá trên báo giá và đơn hàng.', 'Chính sách còn hiệu lực ở ngày tạo đơn.'],
      data: [['Chính sách', 'FPS.26100017 · Id 28043'], ['Hiệu lực', '20/10/2026 – 18/11/2026']],
      terms: [
        ['CRM', 'Web bán hàng B2B: sale quản lý khách doanh nghiệp từ cơ hội → báo giá → đơn hàng. Hiện chỉ bán <b>FPT Play SME</b>.'],
        ['Cơ hội', 'Nhu cầu mua của 1 khách hàng; đi qua các giai đoạn Khảo sát → Demo → Chào giá → Đàm phán → Kết thúc.'],
        ['Version báo giá', 'Mỗi lần chào giá là 1 version (V1, V2…). Khách chọn version nào thì đánh dấu version đó; hệ thống tạo chính sách cho version đó; đơn hàng tạo từ version đã chọn.'],
        ['Mã triển khai', 'Mỗi địa chỉ lắp đặt của đơn = 1 mã triển khai (Số HĐ-TKx), có Order ID SPF riêng.'],
        ['Order ID (SPF)', 'Mã đơn bên SPF. Từ đây đơn đi tiếp như các kênh khác: phiếu thi công, khoản thu, BBĐT.'],
        ['CRM Data Tool', 'Tool ngoài repo tạo hộ cơ hội, báo giá, đánh dấu version, đơn hàng bằng API. Dừng trước Tạo Order ID (SPF).']] },

    { phase: 'Cơ hội', t: 'Tạo cơ hội (khách hàng, sản phẩm quan tâm)', src: 'real', who: 'tool',
      hit: ['ch-crm'],
      badge: { 'ch-crm': ['Cơ hội CH2610200004'] },
      goal: 'Sale ghi nhận nhu cầu của doanh nghiệp: khách hàng, người liên hệ, sản phẩm FPT Play SME quan tâm. Báo giá và đơn hàng đều đi từ cơ hội này.',
      screen: [{ n: 'Web CRM › Cơ hội › Danh sách cơ hội › Chi tiết', url: 'https://crm-stag.fpt.net/opportunity', link: 1 }],
      shots: [
        pc('02-co-hoi.jpg', W, H, 'Chi tiết cơ hội (đã che tài khoản nhân viên).', [
          [334, 245, 700, 295, 'Mã cơ hội', '', 'b'],
          [1108, 245, 1470, 295, 'Khách hàng', '', 'b'],
          [1560, 363, 1862, 397, 'Kết thúc - Thành công', 'green', 'b'],
          [1390, 500, 1862, 535, 'Hợp đồng SGABP5055', '', 'l'],
          [348, 840, 700, 890, 'Kênh bán hàng: Kinh doanh trực tiếp', '', 'r']]),
        pc('03-co-hoi-san-pham.jpg', W, H, 'Phần dưới cơ hội: sản phẩm / dịch vụ đề xuất.', [
          [350, 255, 1315, 405, 'Hospitality: Hotel 3 Basic, CMS Basic, lắp đặt CMS Basic', 'green', 'b'],
          [350, 460, 1315, 578, 'Nhân sự: AM là Sale chính', 'dash', 'b']])],
      act: ['Tool: <code>node src/cli.js run -u &lt;tài khoản&gt;</code> (copy cơ hội mẫu, chạy đến bước tạo đơn hàng).', 'Làm tay: Cơ hội › Tạo cơ hội: tên, AM, khách hàng, người liên hệ, Danh mục sản phẩm <b>FPT Play SME</b>, sản phẩm + dịch vụ quan tâm, người phê duyệt.'],
      out: ['Đơn hàng tạo xong thì cơ hội sang <b>Kết thúc - Thành công</b> và có số hợp đồng ở khung Danh sách hợp đồng.'],
      qc: ['Cơ hội có Mã cơ hội, AM, khách hàng, người liên hệ, Kênh bán hàng.', 'Sản phẩm / dịch vụ đề xuất đúng danh mục FPT Play SME.'],
      data: [['Cơ hội', 'CH2610200004'], ['Hợp đồng', 'SGABP5055']] },

    { phase: 'Báo giá', t: 'Tạo báo giá, đánh dấu version khách chọn', src: 'real', who: 'tool',
      hit: ['ch-crm', 'policy'],
      badge: { policy: ['Id 28043 · Đã ban hành'] },
      goal: 'Báo giá gồm các dòng dịch vụ và giá. Đánh dấu version khách chọn thì hệ thống tạo <b>chính sách</b> cho version đó (bước 1); chính sách <b>Đã ban hành</b> mới tạo được đơn hàng.',
      shots: [
        pc('04-bao-gia.jpg', W, H, 'Chi tiết báo giá (đã che tài khoản nhân viên).', [
          [334, 245, 700, 295, 'Mã báo giá', '', 'b'],
          [334, 323, 700, 372, 'Mã đơn hàng (có sau khi tạo đơn)', 'dash', 'r'],
          [330, 538, 820, 572, 'Version V1 · 190.000', '', 'b'],
          [1386, 538, 1500, 572, 'Id chính sách', '', 't'],
          [1505, 538, 1665, 572, 'Đã ban hành', 'green', 'b']]),
        pc('05-version.jpg', W, H, 'Bấm Version V1: chi tiết version báo giá.', [
          [330, 395, 600, 450, 'Id chính sách 28043', '', 'r'],
          [1106, 395, 1300, 450, 'Hệ thống duyệt', 'green', 'r'],
          [315, 630, 1880, 800, 'Cước thuê bao/tháng: 90.000', '', 't'],
          [315, 890, 1880, 970, 'Phí khởi tạo: lắp đặt 2 × 50.000', 'dash', 't']])],
      act: ['Tool tạo báo giá theo báo giá mẫu, rồi đánh dấu version mới nhất là <b>KH đã chọn</b>.', 'Làm tay: Cơ hội › tab Báo giá › Tạo báo giá; bảng version › <b>Đánh dấu version KH chọn</b>.'],
      out: ['Đánh dấu xong: version có Id chính sách, trạng thái <b>Đang được ban hành</b> → vài phút sau <b>Đã ban hành</b> (rule owner: chờ 5 phút).'],
      qc: ['Mỗi gói thuê bao phải có dòng phí khởi tạo tương ứng (số lượng thuê bao = số lượng phí khởi tạo), nếu không sẽ lỗi khi lưu.', 'Id chính sách trên version = chính sách ở bước 1.'],
      data: [['Báo giá', 'CH2610200004_BG01 · V1'], ['Giá trị', '190.000 (chưa VAT)']] },

    { phase: 'Đơn hàng', t: 'Tạo đơn hàng, rồi tạo Order ID (SPF) ở tab Triển khai', src: 'real', who: 'qc',
      hit: ['order', 'contract'], rel: ['policy', 'ch-crm'],
      badge: { order: ['DH2610200004-002 · Đang thực hiện'], contract: ['HĐ SGABP5055'] },
      goal: 'Từ version đã chọn, tạo đơn hàng CRM (tool làm được). Sau đó ở tab <b>Triển khai</b>, mỗi địa chỉ bấm <b>Tạo Order ID (SPF)</b> để đẩy đơn sang SPF (QC tự bấm).',
      shots: [
        pc('06-don-hang.jpg', W, H, 'Chi tiết đơn hàng › Tổng quan (đã che tài khoản nhân viên).', [
          [334, 245, 700, 295, 'Mã version báo giá', '', 'b'],
          [1505, 245, 1660, 295, 'Đang thực hiện', 'green', 'b'],
          [315, 465, 1895, 622, 'Dòng SPDV theo báo giá', '', 'b'],
          [1500, 640, 1890, 672, 'Tổng 190.000', '', 't']]),
        pc('07-trien-khai.jpg', W, H, 'Tab Triển khai sau khi đã tạo Order ID (SPF) (đã che SĐT, email).', [
          [355, 494, 735, 520, 'Mã triển khai · Đang triển khai', 'green', 'b'],
          [355, 595, 520, 645, 'Số hợp đồng', '', 'b'],
          [1095, 595, 1300, 645, 'Order ID (SPF)', '', 'b']])],
      act: ['Tạo đơn: dòng version › <b>Tạo đơn hàng</b> › 3 bước: Thông tin khách hàng · Hợp đồng/Phụ lục · Phân bổ đơn hàng (địa chỉ triển khai, SPDV, số lượng). Tool làm hộ được.', 'Đơn hàng › tab <b>Triển khai</b> › <b>Tạo Order ID (SPF)</b> › <b>Đồng ý</b>.'],
      out: ['Tạo đơn: trạng thái <b>Mới tạo</b>, có số hợp đồng; mã triển khai = Số HĐ-TK0001, nhãn "Chưa tạo đơn hàng SPF".', 'Tạo Order ID xong: mã triển khai <b>Đang triển khai</b>, có Order ID (SPF); đơn CRM sang <b>Đang thực hiện</b>.'],
      qc: ['Dòng SPDV, số lượng, đơn giá, VAT, gói tính cước (tháng / lần) đúng như version báo giá.', 'Mã triển khai đúng số hợp đồng, địa chỉ, người liên hệ; Order ID (SPF) có giá trị.'],
      warn: ['Đơn tool tạo 09/12/2026 (DH2612090001-001) bấm Tạo Order ID (SPF) báo "Tạo OrderID (SPF) không thành công. Vui lòng kiểm tra lại thông tin dữ liệu…", đơn vẫn Mới tạo.'],
      data: [['Đơn hàng CRM', 'DH2610200004-002'], ['Mã triển khai', 'SGABP5055-TK0001'], ['Order ID (SPF)', '3676916']] },

    { phase: 'Đơn hàng', t: 'Đơn bên SPF', src: 'real', who: 'qc',
      hit: ['order'], rel: ['contract'],
      badge: { order: ['SPF 3676916 · Chưa thanh toán'] },
      goal: 'Order ID (SPF) là đơn thật bên SPF, kênh <b>CRM</b>. Từ đây đơn đi như các kênh khác: chờ thanh toán, chờ ký BBĐT.',
      screen: [{ n: 'SPF Web Admin › Order › Order List › chi tiết', url: 'https://saleplatform-stag.fpt.net/web-admin/Order/ListOrder', link: 1 }],
      shots: [
        pc('08-spf.jpg', W, H, 'SPF Web Admin › chi tiết đơn › Thông tin chung (đã che CCCD, SĐT, tài khoản).', [
          [548, 72, 1184, 106, 'HiFPT chưa xác nhận · Chưa thanh toán · Chưa có BBĐT', '', 'b'],
          [288, 232, 445, 278, 'OrderCode', '', 'r'],
          [288, 478, 445, 526, 'Hợp đồng', '', 'r'],
          [288, 532, 445, 580, 'TotalVAT 209.000', 'green', 'r'],
          [560, 798, 1205, 824, 'SaleChannel CRM', '', 't'],
          [1216, 372, 1862, 400, 'PaymentType', 'dash', 'b'],
          [1216, 510, 1862, 538, 'Loại ký biên bản', 'dash', 'b']]),
        pc('09-spf-dich-vu.jpg', 1905, 560, 'Tab Thông tin dịch vụ: 3 dịch vụ FPT Play SME.', [
          [370, 275, 1878, 420, 'ServiceName 24 · SubServiceType 2401 / 2402', '', 'b']])],
      qc: ['SaleChannel = CRM; Contract = số HĐ trên CRM; ORDERTYPE Bán mới.', 'Dịch vụ, SubServiceType khớp dòng SPDV trên CRM.', 'TotalVAT = tổng tiền CRM cộng VAT 10% (190.000 → 209.000).'],
      data: [['Đơn SPF', '3676916 · HCMSC0026T4K'], ['TotalVAT', '209.000']] },

    { phase: 'Sau khi có đơn', t: 'Hậu kỳ: hợp đồng, khoản thu, phiếu thi công', src: 'real', who: 'qc',
      hit: ['contract', 'receipt', 'deploy', 'minutes'], rel: ['order'],
      badge: { receipt: ['SG26S2752731 · Chưa TT'], deploy: ['PTC Chưa phân công'], minutes: ['BBĐT cần kí', 'temp'] },
      goal: 'Có đơn SPF thì sinh cùng lúc hợp đồng (Inside), khoản thu và phiếu thi công. Đơn mẫu chưa thanh toán, chưa ký BBĐT nên chưa có hóa đơn.',
      tabs: [
        { tab: 'Hợp đồng', hit: ['contract'], rel: ['order'],
          shots: [pc('10-hop-dong.jpg', 1924, 997, 'Inside › Quản lý hợp đồng › Tình trạng (đã che CCCD, email, SĐT).', [
            [200, 268, 592, 298, 'Số HĐ SGABP5055', '', 'b'],
            [614, 268, 1005, 298, 'Ngày HĐ 20/10/2026', 'dash', 'b'],
            [200, 400, 728, 430, 'Tình trạng Bình thường', 'green', 'b']])],
          qc: ['Số HĐ = số hợp đồng trên CRM và SPF; tình trạng Bình thường.'] },
        { tab: 'Khoản thu', hit: ['receipt'], rel: ['order'],
          shots: [pc('11-khoan-thu.jpg', 1924, 650, 'Inside › Foxpay › Đối soát khoản thu online, tìm theo số hợp đồng.', [
            [900, 340, 1202, 378, 'Số hợp đồng', '', 'r'],
            [155, 537, 1920, 570, 'SG26S2752731 · 190.000 · Chưa thanh toán', 'green', 'b']])],
          qc: ['Có 1 khoản thu theo số HĐ, trạng thái <b>Chưa thanh toán</b>.'],
          guess: ['Khoản thu 190.000 đã tính VAT (172.727 + 17.273), còn SPF ghi TotalVAT 209.000 (190.000 + 10%): lệch nhau, cần hỏi owner.'] },
        { tab: 'Phiếu thi công', hit: ['deploy', 'minutes'], rel: ['order'],
          shots: [pc('12-phieu-thi-cong.jpg', W, 1039, 'Inside V5 › Thông tin triển khai theo số HĐ (đã che SĐT, tài khoản).', [
            [12, 505, 307, 706, 'Phiếu TK.SGABP5055… · Chưa phân công', '', 'r'],
            [350, 376, 632, 398, 'Tình trạng phiếu', 'green', 'b'],
            [1043, 241, 1236, 261, 'BBĐT cần kí', '', 'l'],
            [348, 820, 1890, 925, 'Dịch vụ: FPT Play SME, kênh PT-BOT', 'dash', 't']])],
          qc: ['Phiếu thi công Triển khai mới, đơn vị tạo FTEL.B2B-CRM.', 'Thông tin dịch vụ đúng 3 gói (Trả sau) như đơn.'] }],
      out: ['Khách thanh toán khoản thu + ký BBĐT → hóa đơn, gạch nợ (giống các kênh khác).', 'Đơn CRM <b>Hoàn thành</b> khi mọi địa chỉ "Hoàn tất triển khai".'],
      warn: ['Kênh CRM ngoài phạm vi test xuất hóa đơn (RULE-XHD §1.1).'],
      guess: ['URD: CRM lưu và hiện ID khoản thu Billing Hub; tab Triển khai trên CRM chưa thấy khoản thu (CRM.md, câu CRM-1, CRM-2).'] }
  ] };
})();
