/* Hướng dẫn demo lên đơn · kênh CRM (Web CRM crm-stag.fpt.net, SaleChannelID 13) · FPT Play SME (Hospitality)
   Được mindmap-don-hang-lite.html và mindmap-don-hang-v2.html nạp bằng <script src>. Cấu trúc bước: xem DKOL/huong-dan-demo/huong-dan.js và CLAUDE.md §6.
   Ảnh thật 09/12/2026: tool CRM Data Tool (ngoài repo, chạy `run`, copy cơ hội mẫu Hospitality) tạo cơ hội → báo giá → đánh dấu version → đơn hàng;
   Claude mở từng màn trên CRM staging trong Chrome của QC rồi chụp. Đơn mẫu CH2612090001 · BG CH2612090001_BG01 V1 · ĐH DH2612090001-001 · HĐ BDAAF0393.
   Đã che SĐT và tài khoản nhân viên. Phần sau Tạo Order ID (SPF) theo URD B2B CRM Sprint 2 (CRM.md), chưa chạy thật. */
(function () {
  const DIR = 'nghiep-vu/01-DON-HANG/kenh-ban/CRM/huong-dan-demo/';   // đường dẫn ảnh tính từ file mindmap
  const W = 1920, H = 993;
  const pc = (f, cap, marks) => ({ img: DIR + f, w: W, h: H, cap, marks });

  (window.GD_GUIDES = window.GD_GUIDES || {})['crm'] = { node: 'ch-crm', title: 'Lên đơn CRM (FPT Play SME)', tool: 'CRM Data Tool', steps: [
    { phase: 'Cơ hội', t: 'Tạo cơ hội (khách hàng, sản phẩm quan tâm)', src: 'real', who: 'tool',
      hit: ['ch-crm'],
      badge: { 'ch-crm': ['Cơ hội CH2612090001'] },
      goal: 'Sale ghi nhận nhu cầu của doanh nghiệp: khách hàng, người liên hệ, sản phẩm FPT Play SME quan tâm. Mọi bước sau (báo giá, đơn hàng) đều đi từ cơ hội này.',
      screen: [{ n: 'Web CRM › Cơ hội › Danh sách cơ hội › Chi tiết', url: 'https://crm-stag.fpt.net/opportunity', link: 1 }],
      shots: [
        pc('01-co-hoi.jpg', 'Chi tiết cơ hội do tool tạo (đã che tài khoản nhân viên).', [
          [334, 245, 700, 295, 'Mã cơ hội', '', 'b'],
          [1108, 245, 1470, 295, 'Khách hàng (tool sinh ngẫu nhiên)', '', 'b'],
          [948, 363, 1255, 397, 'Giai đoạn hiện tại: Chào giá', 'green', 'b'],
          [1390, 500, 1860, 535, 'Hợp đồng sinh khi tạo đơn hàng', 'dash', 'l'],
          [350, 840, 700, 890, 'Kênh bán hàng: Kinh doanh trực tiếp', '', 'r']]),
        pc('02-co-hoi-san-pham.jpg', 'Phần dưới cơ hội: sản phẩm / dịch vụ đề xuất.', [
          [350, 345, 1315, 505, 'Hospitality: Gói nội dung Hotel 3 Basic, CMS Basic, lắp đặt CMS Basic', 'green', 'b'],
          [350, 558, 1315, 678, 'Nhân sự: AM là Sale chính', 'dash', 'b']])],
      act: ['Tool: <code>node src/cli.js run -u &lt;tài khoản&gt;</code> (copy cơ hội mẫu CH2610160004).', 'Làm tay: Cơ hội › Tạo cơ hội: tên, AM, khách hàng / KH tiềm năng, người liên hệ, Danh mục sản phẩm <b>FPT Play SME</b>, sản phẩm + dịch vụ quan tâm, người phê duyệt.'],
      qc: ['Cơ hội có Mã cơ hội, AM, khách hàng, người liên hệ, Kênh bán hàng.', 'Sản phẩm / dịch vụ đề xuất đúng danh mục FPT Play SME.'],
      data: [['Cơ hội', 'CH2612090001'], ['Cơ hội mẫu', 'CH2610160004 (Hospitality)']],
      terms: [
        ['CRM', 'Web bán hàng B2B: sale quản lý khách doanh nghiệp từ cơ hội → báo giá → đơn hàng. Hiện chỉ bán <b>FPT Play SME</b>.'],
        ['Cơ hội', 'Nhu cầu mua của 1 khách hàng; đi qua các giai đoạn Khảo sát → Demo → Chào giá → Đàm phán → Kết thúc.'],
        ['Version báo giá', 'Mỗi lần chào giá là 1 version (V1, V2…). Khách chọn version nào thì đánh dấu version đó; đơn hàng tạo từ version đã chọn.'],
        ['Mã triển khai', 'Mỗi địa chỉ lắp đặt của đơn = 1 mã triển khai (Số HĐ-TKx), có Order ID SPF riêng.'],
        ['CRM Data Tool', 'Tool ngoài repo tạo hộ cơ hội, báo giá, đánh dấu version, đơn hàng bằng API (QC không cần thao tác UI).']] },

    { phase: 'Báo giá', t: 'Tạo báo giá, đánh dấu version khách chọn', src: 'real', who: 'tool',
      hit: ['ch-crm', 'policy'],
      badge: { policy: ['CS 28971 · Đã ban hành'] },
      goal: 'Báo giá gửi khách gồm các dòng dịch vụ và giá. Đánh dấu version khách chọn thì hệ thống tạo <b>chính sách</b> cho version đó; chính sách "Đã ban hành" mới tạo được đơn hàng.',
      shots: [pc('03-bao-gia.jpg', 'Chi tiết báo giá (đã che tài khoản nhân viên).', [
        [334, 245, 700, 295, 'Mã báo giá', '', 'b'],
        [334, 323, 700, 372, 'Mã đơn hàng (có sau bước tạo đơn)', 'dash', 'b'],
        [330, 538, 820, 572, 'Version V1 · 190.000', '', 'b'],
        [1386, 538, 1500, 572, 'Id chính sách', '', 't'],
        [1505, 538, 1665, 572, 'Đã ban hành', 'green', 'b'],
        [1700, 538, 1815, 572, 'Xem · tải · KH đã chọn', 'dash', 'b']])],
      act: ['Tool tạo báo giá theo báo giá mẫu, rồi đánh dấu version mới nhất là <b>KH đã chọn</b>.', 'Làm tay: Cơ hội › tab Báo giá › Tạo báo giá; bảng version › <b>Đánh dấu version KH chọn</b>.'],
      out: ['Đánh dấu xong: version có Id chính sách, trạng thái <b>Đang được ban hành</b> → vài phút sau <b>Đã ban hành</b> (rule owner: chờ 5 phút).'],
      qc: ['Mỗi gói thuê bao phải có dòng phí khởi tạo tương ứng (số lượng thuê bao = số lượng phí khởi tạo), nếu không sẽ lỗi khi lưu.', 'Trạng thái chính sách <b>Đã ban hành</b> thì dòng version mới có nút Tạo đơn hàng.'],
      data: [['Báo giá', 'CH2612090001_BG01 · V1'], ['Giá trị', '190.000 (chưa VAT)'], ['Id chính sách', '28971 · Đã ban hành']] },

    { phase: 'Đơn hàng', t: 'Tạo đơn hàng từ version đã chọn', src: 'real', who: 'tool',
      hit: ['order', 'contract'], rel: ['policy', 'ch-crm'],
      badge: { order: ['DH2612090001-001 · Mới tạo'], contract: ['HĐ BDAAF0393'] },
      goal: 'Từ version đã chọn, tạo đơn hàng: nhập thông tin khách hàng, hợp đồng, địa chỉ triển khai. Tạo xong có <b>đơn hàng CRM</b> và <b>số hợp đồng</b>.',
      shots: [pc('04-don-hang.jpg', 'Chi tiết đơn hàng › Tổng quan (đã che tài khoản nhân viên).', [
        [334, 245, 700, 295, 'Mã version báo giá', '', 'b'],
        [1505, 245, 1660, 295, 'Mới tạo', 'green', 'b'],
        [315, 470, 1895, 636, 'Dòng SPDV lấy theo báo giá: Hotel 3 Basic 80.000 · CMS Basic 10.000 · lắp đặt 2 × 50.000', '', 'b'],
        [1500, 648, 1890, 685, 'Tổng 190.000', '', 't'],
        [1727, 165, 1875, 200, 'Hủy đơn hàng', 'dash', 'l']])],
      act: ['Tool tạo đơn (lần đầu tải danh sách đường ~30–40 giây).', 'Làm tay: dòng version › <b>Tạo đơn hàng</b> › 3 bước: Thông tin khách hàng · Hợp đồng/Phụ lục (loại HĐ, hình thức TT, địa chỉ thu cước) · Phân bổ đơn hàng (địa chỉ triển khai, SPDV, số lượng) › Tạo đơn hàng.'],
      out: ['Mã đơn = <code>DH</code> + số đuôi cơ hội + <code>-001</code>. Đơn ở trạng thái <b>Mới tạo</b>; cơ hội có thêm số hợp đồng.'],
      qc: ['Dòng SPDV, đơn vị, số lượng, đơn giá, VAT, gói tính cước (tháng / lần) đúng như version báo giá.', 'Trạng thái đơn <b>Mới tạo</b> khi chưa địa chỉ nào tạo đơn hàng SPF.'],
      data: [['Đơn hàng CRM', 'DH2612090001-001'], ['Hợp đồng', 'BDAAF0393'], ['Khách hàng', 'TK2612090001 (tool sinh)']] },

    { phase: 'Đơn hàng', t: 'Tab Triển khai: tạo Order ID (SPF) cho từng địa chỉ', src: 'real', who: 'qc',
      hit: ['order', 'deploy'], rel: ['contract'],
      badge: { deploy: ['BDAAF0393-TK0001 · chưa có SPF', 'temp'] },
      goal: 'Mỗi địa chỉ lắp đặt là 1 <b>mã triển khai</b>. Bấm <b>Tạo Order ID (SPF)</b> để CRM đẩy đơn sang SPF; tool CRM dừng trước bước này.',
      shots: [pc('05-trien-khai.jpg', 'Chi tiết đơn hàng › tab Triển khai (đã che SĐT, tài khoản nhân viên).', [
        [355, 505, 780, 532, 'Mã triển khai · Chưa tạo đơn hàng SPF', '', 'b'],
        [355, 607, 520, 658, 'Số hợp đồng', '', 'b'],
        [1095, 607, 1300, 658, 'Order ID (SPF) đang trống', 'dash', 'b'],
        [1618, 702, 1811, 738, 'Tạo Order ID (SPF)', '', 't']])],
      act: ['Đơn hàng › tab <b>Triển khai</b> › ở từng mã triển khai bấm <b>Tạo Order ID (SPF)</b>.'],
      out: ['Có Order ID SPF thì mã triển khai đổi trạng thái; đơn CRM sang <b>Đang thực hiện</b> khi có địa chỉ đang triển khai.'],
      qc: ['Mỗi địa chỉ có mã triển khai = Số HĐ-TKx, đúng số hợp đồng, địa chỉ, người liên hệ.', 'Trước khi bấm: Order ID (SPF) trống, nhãn "Chưa tạo đơn hàng SPF".'],
      guess: ['Chưa bấm Tạo Order ID (SPF) cho đơn mẫu: màn sau khi tạo chưa có ảnh.'] },

    { phase: 'Sau khi có đơn', t: 'Kích hoạt triển khai → phiếu thi công → khoản thu Billing Hub', src: 'doc', who: 'qc',
      hit: ['deploy', 'receipt', 'invoice'], rel: ['order'],
      badge: { deploy: ['PTC qua tool PTC'], receipt: ['ID khoản thu Billing Hub'] },
      goal: 'Sau khi có Order ID SPF: kích hoạt triển khai để có phiếu thi công, rồi CRM gọi Billing Hub tạo khoản thu (theo URD, chưa chạy thật).',
      act: ['Bấm <b>Kích hoạt triển khai</b> (hoặc hệ thống tự kích hoạt) ở mã triển khai.'],
      out: ['CRM gọi tool PTC tạo <b>phiếu thi công</b>.', 'PTC trả thông tin → CRM gọi <b>Billing Hub</b> tạo <b>ID khoản thu</b> → CRM lưu và hiển thị khoản thu.', 'Đơn <b>Hoàn thành</b> khi mọi địa chỉ "Hoàn tất triển khai".'],
      warn: ['Kênh CRM ngoài phạm vi test xuất hóa đơn (RULE-XHD §1.1).'],
      guess: ['Khoản thu tạo ở trạng thái nào, PTTT nào; nút Kích hoạt triển khai gọi tool PTC hay SPF: URD chưa rõ (CRM.md, câu CRM-1, CRM-2).'] }
  ] };
})();
