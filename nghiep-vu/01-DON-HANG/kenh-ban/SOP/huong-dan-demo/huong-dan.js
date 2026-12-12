/* Hướng dẫn demo lên đơn · kênh SOP · 4 hướng dẫn: Desktop (Web SOP, ảnh thật 09/12/2026) Bán mới / Bán thêm · Mobile (App SOP) Bán mới / Bán thêm
   Viết cho QC mới vào: mỗi bước có "Bước này để làm gì", ai thao tác (tool Don_SOP chạy hộ / QC tự làm), điểm QC cần kiểm tra.
   Cấu trúc bước: xem đầu file _demo/demo.js. Toạ độ đánh dấu theo pixel ảnh (540 × 1230).
   Nguồn: ảnh thật 09/12/2026 (Desktop: Web SOP trong Chrome của QC · Mobile Bán mới: tool Don_SOP tab Mobile, đơn HCMXL0026Z57 · Mobile Bán thêm: App SOP qua adb, đơn HCMXL0026Z5H)
   · SOP/MOBILE.md · SOP/DESKTOP.md · 00-CHUNG.md · QC cung cấp 19–20/11/2026. Ảnh đã che số điện thoại và dữ liệu của người khác. */
(function () {
  const DIR = 'nghiep-vu/01-DON-HANG/kenh-ban/SOP/huong-dan-demo/';   // đường dẫn ảnh tính từ file mindmap
  /* CS-SYNC:CS_SOPM:BEGIN (sinh bởi scripts/sync-chinh-sach-demo.py từ Mo-ta-thong-tin-chinh-sach.xlsx, không sửa tay) */
  const CS_SOPM = {
    shots: [{ img: DIR + 'mc01a-chinh-sach-thong-tin-chung.jpg', w: 1664, h: 510, cap: 'BP › CS giá › Chính sách giá nền - dịch vụ INT.26120081 "QC test NET only - Khu vực - 09/12", phần Thông tin chung (ảnh không có dòng Tình trạng). Ô chỉ có số: rê chuột vào số hoặc vào ô để xem mô tả.', marks: [
      [162, 38, 465, 59, '①', 'gray', 'nb', null, 'Mã chính sách do hệ thống tự sinh'],
      [162, 62, 465, 83, '②', 'gray', 'nb', null, 'Tên chính sách'],
      [162, 86, 465, 107, '④', '', 'nb', null, 'Ngày hiện tại phải nằm trong thời gian hiệu lực'],
      [492, 64, 692, 207, '⑤ Loại khách được bán trên kênh', '', 'b', null, null, 400],
      [712, 64, 912, 203, '⑥ Đối tượng bán', '', 't'],
      [932, 64, 1132, 203, '⑦ Kênh được dùng chính sách. VD các kênh phổ biến là DKOL, Desktop, Mobile', '', 'r', null, null, 500],
      [492, 250, 912, 390, '⑧ Đơn vị bán hàng.', '', 'in'],
      [932, 250, 1132, 508, '⑨ Quyết định 1 phần các PTTT hiển thị lên kênh', '', 'r', null, null, 500],
      [162, 111, 465, 136, '⑩', '', 'nb', null, 'Chính sách dành cho KH mới (bán mới), KH cũ (bán thêm)'],
      [162, 140, 465, 160, '⑪', '', 'nb', null, 'Chính sách bán riêng 1 dịch vụ (Only) hay bán gộp nhiều dịch vụ thành combo (Combo).'],
      [162, 165, 465, 189, '⑫', '', 'nb', null, 'Dịch vụ mà chính sách áp dụng (chọn được nhiều dịch vụ).'],
      [162, 264, 465, 285, '⑬', '', 'nb', null, 'Cho phép (Có) hoặc không cho phép (Không) bán cho khách ở tỉnh/thành khác với nơi đơn vị bán hàng đặt.']] }, { img: DIR + 'mc01b-chinh-sach-khu-vuc-dich-vu.jpg', w: 1664, h: 720, cap: 'Cùng chính sách: Phạm vi áp dụng, Khu vực (rút gọn, giữ dòng Phường Phú Thuận), Dịch vụ, Thiết bị. Ô chỉ có số: rê chuột vào số hoặc vào ô để xem mô tả.', marks: [
      [6, 86, 1656, 215, '⑭ Khu vực áp dụng chính sách này', '', 'in', null, null, 700],
      [6, 262, 1640, 402, '⑮ Quyết định thông tin dịch vụ bán theo khu vực (Dịch vụ, chu kỳ 1T, 3T, 6T, 12T…, giá bán, phí hoà mạng…)', 'green', 'tr', null, null, 1500],
      [6, 452, 1640, 718, '⑯ Quyết định thiết bị đi kèm với dịch vụ nào (Gói dịch vụ, Tên thiết bị, Đơn vị triển khai (TinPNC, Quầy…), Loại hình, Số lượng…)', 'green', 'tr', null, null, 1560]] }],
    n: { 'Mã CS': '①', 'Tên chính sách': '②', 'Tình trạng': '③', 'Hiệu lực': '④', 'Loại KH': '⑤', 'Đối tượng KH': '⑥', 'Kênh bán hàng': '⑦', 'Đơn vị bán hàng': '⑧', 'PT Thanh toán': '⑨', 'Phân loại KH': '⑩', 'Only/Combo': '⑪', 'Service': '⑫', 'Bán chéo': '⑬', 'Khu vực': '⑭', 'Block Dịch vụ': '⑮', 'Block Thiết bị': '⑯' },
    N(...k) { const v = k.map(x => this.n[x]).filter(Boolean); return v.length ? ' (' + v.join(' ') + ')' : ''; } };
  /* CS-SYNC:CS_SOPM:END */
  /* CS-SYNC:CS_SOPD:BEGIN (sinh bởi scripts/sync-chinh-sach-demo.py từ Mo-ta-thong-tin-chinh-sach.xlsx, không sửa tay) */
  const CS_SOPD = {
    shots: [{ img: DIR + 'dc01a-chinh-sach-thong-tin-chung.jpg', w: 1475, h: 774, cap: 'BP › CS giá › Chính sách giá nền - dịch vụ INT.26070136 "FTQ test khai báo 2 mức cước - 15/07", phần Thông tin chung (ảnh không có dòng Tình trạng). Ô chỉ có số: rê chuột vào số hoặc vào ô để xem mô tả.', marks: [
      [173, 123, 475, 144, '①', 'gray', 'nb', null, 'Mã chính sách do hệ thống tự sinh'],
      [173, 147, 475, 168, '②', 'gray', 'nb', null, 'Tên chính sách'],
      [173, 171, 475, 193, '④', '', 'nb', null, 'Ngày hiện tại phải nằm trong thời gian hiệu lực'],
      [503, 149, 703, 506, '⑤ Loại khách được bán trên kênh', '', 'b', null, null, 200],
      [723, 149, 923, 572, '⑥ Đối tượng bán', '', 't'],
      [943, 149, 1143, 362, '⑦ Kênh được dùng chính sách. VD các kênh phổ biến là DKOL, Desktop, Mobile', '', 'r', null, null, 290],
      [503, 614, 923, 736, '⑧ Đơn vị bán hàng.', '', 'b'],
      [943, 614, 1143, 756, '⑨ Quyết định 1 phần các PTTT hiển thị lên kênh', '', 'r', null, null, 290],
      [173, 197, 475, 221, '⑩', '', 'nb', null, 'Chính sách dành cho KH mới (bán mới), KH cũ (bán thêm)'],
      [173, 224, 475, 246, '⑪', '', 'nb', null, 'Chính sách bán riêng 1 dịch vụ (Only) hay bán gộp nhiều dịch vụ thành combo (Combo).'],
      [173, 250, 475, 274, '⑫', '', 'nb', null, 'Dịch vụ mà chính sách áp dụng (chọn được nhiều dịch vụ).'],
      [173, 348, 475, 370, '⑬', '', 'nb', null, 'Cho phép (Có) hoặc không cho phép (Không) bán cho khách ở tỉnh/thành khác với nơi đơn vị bán hàng đặt.']] }, { img: DIR + 'dc01b-chinh-sach-khu-vuc-dich-vu.jpg', w: 1685, h: 442, cap: 'Cùng chính sách: Phạm vi áp dụng (Khu vực), Dịch vụ, Thiết bị. Ô chỉ có số: rê chuột vào số hoặc vào ô để xem mô tả.', marks: [
      [18, 90, 1665, 147, '⑭ Khu vực áp dụng chính sách này', '', 'in', null, null, 700],
      [18, 197, 1665, 323, '⑮ Quyết định thông tin dịch vụ bán theo khu vực (Dịch vụ, chu kỳ 1T, 3T, 6T, 12T…, giá bán, phí hoà mạng…)', 'green', 'tr', null, null, 1300],
      [18, 370, 1665, 440, '⑯ Quyết định thiết bị đi kèm với dịch vụ nào (Gói dịch vụ, Tên thiết bị, Đơn vị triển khai (TinPNC, Quầy…), Loại hình, Số lượng…)', 'green', 'tr', null, null, 1560]] }],
    n: { 'Mã CS': '①', 'Tên chính sách': '②', 'Tình trạng': '③', 'Hiệu lực': '④', 'Loại KH': '⑤', 'Đối tượng KH': '⑥', 'Kênh bán hàng': '⑦', 'Đơn vị bán hàng': '⑧', 'PT Thanh toán': '⑨', 'Phân loại KH': '⑩', 'Only/Combo': '⑪', 'Service': '⑫', 'Bán chéo': '⑬', 'Khu vực': '⑭', 'Block Dịch vụ': '⑮', 'Block Thiết bị': '⑯' },
    N(...k) { const v = k.map(x => this.n[x]).filter(Boolean); return v.length ? ' (' + v.join(' ') + ')' : ''; } };
  /* CS-SYNC:CS_SOPD:END */
  const SOP = 'https://portal-sop-stg.fpt.vn/user/login/basic-auth';
  const W = 540, H = 1230;
  const shot = (f, cap, marks) => ({ img: DIR + f, w: W, h: H, cap, marks });
  const G = (window.GD_GUIDES = window.GD_GUIDES || {});

  /* Thuật ngữ dùng chung 2 hướng dẫn */
  const TERMS = [
    ['SOP', 'Công cụ bán hàng của nhân viên kinh doanh: <b>Web SOP</b> trên máy tính (kênh Desktop) và <b>App SOP</b> trên điện thoại (kênh Mobile). Hai nơi có cùng các bước.'],
    ['Bán mới', 'Khách <b>chưa có hợp đồng</b>: tạo đơn mới, sau đó tạo hợp đồng mới.'],
    ['Bán thêm', 'Khách <b>đã có hợp đồng</b>: thêm dịch vụ hoặc thiết bị vào hợp đồng đó, không tạo hợp đồng mới.'],
    ['Báo giá', 'Bản chào giá gửi khách. Bấm Tạo báo giá là có <b>mã đơn hàng</b>. Chỉ bán mới mới có bước này.'],
    ['Hợp đồng (HĐ)', 'Mã dạng SGABPxxxx. Bán mới phải bấm <b>Tạo hợp đồng</b> mới có.'],
    ['PTTT', 'Phương thức thanh toán: <b>Thanh toán khi triển khai</b> (trả tiền lúc lắp) hoặc <b>Online</b>. PTTT quyết định lúc nào có khoản thu, phiếu thi công.'],
    ['Khoản thu', 'Số tiền khách phải trả cho đơn: có từ lúc tạo hợp đồng (Chưa thanh toán); khách thanh toán xong mới có thông tin thanh toán (Đã thanh toán).'],
    ['Phiếu thi công (PTC)', 'Phiếu giao kỹ thuật đi lắp đặt hoặc giao thiết bị.'],
    ['BBĐT', 'Biên bản điện tử: khách ký xác nhận dịch vụ, thiết bị.']
  ];

  /* ================= WEB SOP DESKTOP (ảnh chụp thật 09/12/2026, Chrome của QC, đã che SĐT, email / tài khoản nhân viên, link + QR) ================= */
  const ds = (f, w, h, cap, marks) => ({ img: DIR + f, w, h, cap, marks });
  const D9 = (f, cap, marks) => ds(f, 1920, 993, cap, marks);
  const POL = 'Chính sách load theo <b>địa chỉ + đối tượng khách hàng + kênh bán Desktop</b>; PTTT, giá ở Thông tin dịch vụ và danh sách phiếu mua hàng load theo <b>chính sách đã chọn</b>.';

  // Bước 1 (giống DKOL): phải có chính sách thỏa điều kiện thì mới tạo được đơn. Ảnh BP staging 09/12/2026, CS INT.26070136 (ID 22131)
  const POLICY_SHOTS = () => CS_SOPD.shots;   // khung + mô tả sinh từ Mo-ta-thong-tin-chinh-sach.xlsx (khối CS-SYNC ở đầu file)
  // Phiếu mua hàng cũng phải có chính sách PMH thỏa điều kiện thì mới load lên danh sách phiếu. Ảnh BP 09/12/2026, CS V.26080010 (mã PMH CA5024TESTNET)
  const PMH_TAB = { tab: 'Phiếu mua hàng', badge: null,
    goal: '<b>Phiếu mua hàng cũng phải có chính sách thì mới load lên</b> danh sách phiếu trên Web SOP. Mua đúng dịch vụ trong Chi tiết điều kiện thì được giảm giá.',
    screen: [{ n: 'BP › Phiếu mua hàng › Chính sách PMH (tìm theo Số QĐ / Mã CS)', url: 'http://bp-stag.fpt.net/Home' }],
    shots: [
      ds('dc02a-pmh-thong-tin-chung.jpg', 1485, 644, 'BP › Phiếu mua hàng V.26080010 "Báo test voucher bán hàng ko HM", phần Thông tin chung: ① mã CS · ② hiệu lực 20/05/2026 → 30/12/2026 · ③ Phân loại KH · ④ Hình thức, Service · ⑤ Loại KH · ⑥ Đối tượng KH · ⑦ Kênh bán hàng · ⑧ Đơn vị bán hàng · ⑨ PT Thanh toán.', [
        [170, 77, 463, 145, '① Mã CS V.26080010', '', 't'],
        [170, 148, 463, 168, '② Hiệu lực', '', 'l'],
        [170, 222, 405, 242, '③ KH mới', '', 'l'],
        [167, 285, 463, 380, '④ Giảm tiền · Internet', 'dash', 'b'],
        [605, 242, 675, 262, '⑤ Gia đình', '', 'l'],
        [735, 222, 840, 242, '⑥ Đối tượng khác', '', 'b'],
        [1030, 105, 1100, 125, '⑦ Desktop', 'green', 'r'],
        [502, 572, 540, 591, '⑧ IBB', '', 'l'],
        [734, 595, 812, 615, '⑨ VNPay-QR', '', 'r']]),
      ds('dc02b-pmh-khu-vuc-dieu-kien.jpg', 1685, 245, 'Cùng chính sách: Khu vực và Chi tiết điều kiện (dịch vụ được giảm, mã PMH, tiền giảm).', [
        [18, 40, 318, 60, '⑩ Khu vực: all', '', 'r'],
        [18, 62, 1665, 85, '07.Hồ Chí Minh · Tất cả', '', 'in'],
        [175, 172, 295, 192, '⑪ Điều kiện: F-Game', 'green', 'r'],
        [695, 200, 1040, 245, '⑫ CA5024TESTNET · giảm 40.000đ', 'green', 'r']])],
    act: ['Mở BP › Phiếu mua hàng, tìm chính sách PMH (theo mã PMH hoặc chiến dịch).', 'Đối chiếu từng điều kiện với khách hàng, địa chỉ, gói và PTTT sẽ chọn trên Web SOP.'],
    qc: ['Phiếu <b>load lên</b> khi đủ: Loại KH có <b>Gia đình</b> · Đối tượng KH có <b>Đối tượng khác</b> · Kênh bán hàng có <b>Desktop</b> · Đơn vị bán hàng có <b>IBB</b> · PT Thanh toán có <b>VNPay-QR</b> · Phân loại KH có <b>KH mới</b> · đang trong <b>hiệu lực</b> · Khu vực có <b>Hồ Chí Minh</b>.',
      'Chi tiết điều kiện: mua <b>đúng dịch vụ</b> trong danh sách (F-Game có trong SPDV của dòng Net) thì được giảm <b>40.000đ</b> (mã CA5024TESTNET).',
      'Thiếu 1 điều kiện (vd đổi PTTT không có trong chính sách, gói không nằm trong SPDV): phiếu không hiện ở Danh sách phiếu.'],
    data: [['Mã chính sách PMH', 'V.26080010'], ['Chiến dịch', 'ISC bán hàng 2025 (01/07/2025 → 30/12/2026)'], ['Hiệu lực', '20/05/2026 → 30/12/2026'], ['Hình thức', 'Giảm tiền trực tiếp · Only · Internet'], ['Mã PMH', 'CA5024TESTNET · giảm 40.000đ · kì hạn SD 1–10']] };
  const POLICY_STEP = (kh, ch, extra) => Object.assign({ phase: 'Chuẩn bị', t: 'Kiểm tra chính sách trên BP', src: 'real', who: 'qc',
    hit: ['policy'], rel: ['grp-sop'],
    badge: { policy: ['CS INT.26070136 (ID 22131)'], 'grp-sop': [ch] },
    goal: '<b>Phải có chính sách thì mới tạo được đơn.</b> Web SOP chỉ hiện gói khi có chính sách thỏa địa chỉ, đối tượng khách hàng và kênh bán Desktop; giá, thiết bị, PTTT, phiếu mua hàng trên Web SOP đều load từ chính sách này.',
    screen: [{ n: 'BP › CS giá › Chính sách giá nền - dịch vụ (tìm theo Số QĐ / Mã CS)', url: 'http://bp-stag.fpt.net/Home' }],
    shots: POLICY_SHOTS(kh),
    act: ['Mở BP › CS giá, tìm mã chính sách (hoặc tra theo dịch vụ, kênh).', 'Đối chiếu từng điều kiện với khách hàng, địa chỉ sẽ nhập trên Web SOP.'],
    qcTitle: 'Các điểm cần lưu ý',
    qc: ['<b>Cách tạo</b>: BP › CS giá, sao chép 1 chính sách có sẵn cùng dịch vụ, sửa rồi Lưu → Gửi đề xuất → Bán hàng › tab Bán hàng › Tạo quyết định. Chỉ chính sách <b>Đã ban hành</b> mới lên kênh' + CS_SOPD.N('Tình trạng') + '.',
      '<b>Hiệu lực</b>: phải chứa ngày khách đặt đơn' + CS_SOPD.N('Hiệu lực') + '.',
      '<b>Phân loại KH</b>: KH mới cho Bán mới, KH cũ cho Bán thêm. <b>Only/Combo</b>, <b>Service</b>: đúng dịch vụ muốn bán' + CS_SOPD.N('Phân loại KH', 'Only/Combo', 'Service') + '.',
      '<b>Loại KH</b>: Cá nhân › Gia đình. <b>Đối tượng KH</b>: có Đối tượng khác (thường chọn hết)' + CS_SOPD.N('Loại KH', 'Đối tượng KH') + '.',
      '<b>Kênh bán hàng</b>: Desktop. <b>Đơn vị bán hàng</b>: IBB (theo đơn vị của nhân viên lên đơn)' + CS_SOPD.N('Kênh bán hàng', 'Đơn vị bán hàng') + '.',
      '<b>PT Thanh toán</b>: có PTTT nhân viên sẽ chọn (vd VNPay-QR); kênh cũng phải bật PTTT đó' + CS_SOPD.N('PT Thanh toán') + '.',
      '<b>Khu vực</b>: phải chứa địa chỉ khách sẽ nhập. Địa chỉ ngoài khu vực thì sẽ không lên đơn được' + CS_SOPD.N('Khu vực') + '.',
      '<b>Block Dịch vụ</b>: đủ chu kỳ, giá, phí hòa mạng; kênh lấy giá từ đây' + CS_SOPD.N('Block Dịch vụ') + '.',
      '<b>Block Thiết bị</b>: thiết bị đi kèm, Triển khai TIN/PNC' + CS_SOPD.N('Block Thiết bị') + '.',
      '<b>Phiếu mua hàng</b>: muốn giảm giá thì tạo thêm chính sách PMH cùng điều kiện kênh, đơn vị, PTTT, khu vực (tab Phiếu mua hàng).',
      '<b>Kiểm tra</b>: trên Web SOP nhập địa chỉ, đối tượng khách: hiện gói và câu lệnh giá là được.', '<i>Ghi chú: nếu có nhiều chính sách thỏa điều kiện thì load chính sách nào là do kênh quyết định.</i>'],
    data: [['Mã chính sách', 'INT.26070136 (ID 22131)'], ['Loại', 'Chính sách giá nền - dịch vụ · Only · Internet'], ['Hiệu lực', '15/07/2026 → 31/07/2030'], ['Giá F-Game', '1T 300.000 · 3T 900.000'], ['Phí hòa mạng', '299.000'], ['Câu lệnh cùng điều kiện', 'INT.26070137 (cũng hiện ở danh sách câu lệnh giá)']] }, extra);

  G['sop-desktop-ban-moi'] = { node: 'grp-sop', group: 'Desktop', tab: 'Bán mới', tool: 'Web SOP', title: 'Lên đơn Web SOP Desktop: Bán mới Internet F-Game 3T', steps: [
    POLICY_STEP('KH mới', 'Web SOP · chưa chọn gói', {
      t: 'Kiểm tra chính sách giá và phiếu mua hàng trên BP',
      tabs: [{ tab: 'Chính sách giá' }, PMH_TAB],
      out: ['Đơn mẫu tạo tay trên Web SOP ngày 09/12/2026: <b>Internet F-Game Gói 3T</b>, khách Gia đình, PTTT VNPay-QR, phiếu mua hàng CA5024TESTNET. Bước 2 → 10 tạo đơn, bước 11 Hậu kỳ.', POL],
      terms: TERMS }),

    { phase: 'Tạo đơn', t: 'Chi tiết khách hàng › Thêm đơn hàng › Bán mới', src: 'real', who: 'qc',
      hit: ['grp-sop'],
      goal: 'Mở luồng bán mới từ hồ sơ khách hàng.',
      shots: [D9('dm01-chon-ban-moi.jpg', 'Quản lý khách hàng › Khách hàng của tôi › Chi tiết khách hàng › tab Đơn hàng.', [
        [1471, 174, 1612, 206, 'Bấm Thêm đơn hàng.'],
        [784, 501, 948, 549, 'Chọn Bán mới (khách chưa có hợp đồng).']])],
      act: ['Chi tiết khách hàng › tab <b>Đơn hàng</b> › <b>Thêm đơn hàng</b> › <b>Bán mới</b>.'],
      out: ['Mở màn <b>Tạo báo giá</b>; chưa có địa chỉ nên Combo gợi ý báo "Không tìm thấy dữ liệu phù hợp".'] },

    { phase: 'Tạo đơn', t: 'Nhập địa chỉ lắp đặt', src: 'real', who: 'qc',
      hit: ['grp-sop'], rel: ['policy'],
      goal: 'Địa chỉ là điều kiện đầu tiên để load chính sách (gói, giá bán được).',
      shots: [D9('dm02-nhap-dia-chi.jpg', 'Tạo báo giá › kính lúp › tab Nhập địa chỉ.', [
        [20, 167, 1900, 218, 'Loại nhà.'], [20, 276, 1900, 327, 'Xã/Phường.'], [20, 385, 1900, 436, 'Đường.'], [20, 493, 1900, 543, 'Số nhà.'],
        [20, 600, 1900, 651, 'Toạ độ: không bắt buộc, dùng để book port.', 'dash'], [20, 925, 1900, 973, 'Xác nhận.']])],
      data: [['Địa chỉ mẫu', '22 Huỳnh Tấn Phát, Phường Phú Thuận, Hồ Chí Minh · Nhà phố']] },

    { phase: 'Tạo đơn', t: 'Chọn đối tượng khách hàng, bấm Internet', src: 'real', who: 'qc',
      hit: ['grp-sop'], rel: ['policy'],
      goal: 'Đối tượng khách hàng + địa chỉ quyết định Combo gợi ý và chính sách sẽ áp.',
      shots: [D9('dm03-chon-dich-vu.jpg', 'Màn Tạo báo giá sau khi có địa chỉ.', [
        [23, 130, 1897, 198, 'Địa chỉ vừa nhập.'], [23, 287, 1897, 338, 'Đối tượng khách hàng (mẫu: Gia đình).'],
        [23, 472, 1146, 682, 'Combo gợi ý theo địa chỉ + đối tượng.', 'dash'], [200, 800, 320, 890, 'Combo tùy chọn › Internet để tự chọn gói.']])],
      qc: ['Đổi đối tượng khách hàng thì Combo gợi ý đổi theo.'] },

    { phase: 'Tạo đơn', t: 'Chọn gói F-Game · Gói 3T, xem giỏ hàng', src: 'real', who: 'qc',
      hit: ['grp-sop'], rel: ['policy'],
      badge: { 'grp-sop': ['Gói F-Game · 3T (3T+0)'] },
      goal: 'Chốt gói dịch vụ và gói tính cước.',
      shots: [D9('dm04-gio-hang.jpg', 'Giỏ hàng (màn Chi tiết) sau khi chọn Gói dịch vụ F-Game, Gói tính cước Gói 3T (3T+0).', [
        [15, 150, 1905, 180, 'F-Game (Gói 3T (3T+0)), SL 1.'], [15, 930, 1905, 978, 'Xác nhận để về màn Tạo báo giá.']])],
      data: [['Gói', 'Internet F-Game · Gói 3T (3T+0)']] },

    { phase: 'Tạo đơn', t: 'Nhập thông tin khách hàng', src: 'real', who: 'qc',
      hit: ['grp-sop'],
      goal: 'Người mua và SĐT nhận SMS (link thanh toán, ký hợp đồng trên Hi FPT).',
      shots: [D9('dm05-thong-tin-khach-hang.jpg', 'Tạo báo giá › Thông tin khách hàng › Cập nhật.', [
        [23, 362, 1897, 413, 'Họ tên (bắt buộc).'], [23, 471, 1897, 521, 'SĐT giao dịch, nhận SMS (bắt buộc): dùng SĐT test.'],
        [23, 579, 1897, 630, 'Email: không bắt buộc.', 'dash'], [23, 922, 1897, 970, 'Xác nhận & Lưu.']])] },

    { phase: 'Tạo đơn', t: 'Đối tượng khách hàng → chính sách → PTTT', src: 'real', who: 'qc',
      hit: ['grp-sop', 'policy'],
      badge: { policy: ['CS INT.26070136 · INT.26070137'] },
      goal: 'Thấy rõ chuỗi load: đối tượng khách hàng → chính sách → phương thức thanh toán.',
      shots: [
        D9('dm06-doi-tuong-khach-hang.jpg', 'Popup Đối tượng khách hàng.', [[678, 600, 1243, 650, 'Cá nhân › Gia đình.']]),
        D9('dm07-chon-pttt.jpg', 'Popup Chọn phương thức thanh toán: danh sách load theo chính sách.', [
          [662, 180, 1258, 240, 'Mẫu chọn VNPay-QR (thanh toán online).'], [662, 250, 1258, 320, 'Thanh toán khi triển khai (trả lúc lắp).', 'dash']])],
      act: ['Chọn <b>Đối tượng khách hàng</b>.', 'Mở ô PTTT, chọn phương thức (mẫu: <b>VNPay-QR</b>).'],
      out: [POL],
      qc: ['Đổi đối tượng khách hàng → chính sách đổi → danh sách PTTT đổi theo.'] },

    { phase: 'Tạo đơn', t: 'Bút sửa giá: danh sách câu lệnh giá thỏa điều kiện', src: 'real', who: 'qc',
      hit: ['policy'], rel: ['grp-sop'],
      badge: { policy: ['CS INT.26070136 (ID 22131)'] },
      goal: 'Chọn câu lệnh giá (chính sách) cho gói. Giá ở Thông tin dịch vụ lấy theo câu lệnh đã chọn.',
      shots: [D9('dm08-cau-lenh-gia.jpg', 'Bấm icon bút cạnh giá F-Game: popup Danh sách câu lệnh giá.', [
        [1560, 380, 1905, 418, 'Icon bút cạnh giá.'], [662, 670, 1258, 805, 'Câu lệnh 1: INT.26070136 · 900.000đ.'],
        [662, 812, 1258, 945, 'Câu lệnh 2: INT.26070137 · 900.000đ.', 'dash'], [1164, 688, 1238, 713, 'Chọn.']])],
      data: [['Thông tin dịch vụ', 'F-Game 3T 900.000 + PLĐ Net 299.000 + Access Point AC1200C 0đ = 1.199.000đ']],
      qc: ['Chỉ hiện câu lệnh thỏa địa chỉ, đối tượng, kênh bán, gói.'] },

    { phase: 'Tạo đơn', t: 'Danh sách phiếu: chọn phiếu mua hàng', src: 'real', who: 'qc',
      hit: ['policy'], rel: ['grp-sop'],
      badge: { policy: ['CS INT.26070136 · PMH CA5024TESTNET'] },
      goal: 'Áp phiếu giảm giá. Danh sách phiếu cũng load theo chính sách.',
      shots: [
        D9('dm09-phieu-mua-hang.jpg', 'Thông tin thanh toán › Danh sách phiếu.', [[662, 337, 1258, 425, 'Mẫu chọn Test NET · CA5024TESTNET.'], [662, 907, 1258, 955, 'Áp dụng.']]),
        D9('dm10-ap-dung-phieu.jpg', 'Sau khi áp phiếu.', [[22, 507, 182, 538, 'Phiếu đã áp.'], [1700, 670, 1900, 695, 'Phiếu mua hàng −40.000đ.'],
          [1700, 718, 1900, 745, 'Thành tiền 1.159.000đ.'], [967, 915, 1897, 963, 'Bấm Tạo báo giá.']])],
      qc: ['Danh sách phiếu chỉ có phiếu thỏa chính sách PMH (bước 1, tab Phiếu mua hàng): đúng loại KH, đối tượng KH, kênh bán, đơn vị bán hàng, PTTT, phân loại KH, hiệu lực, khu vực.', 'Gói đang chọn nằm trong điều kiện của phiếu thì mới được giảm (F-Game → −40.000đ).'],
      data: [['Phiếu', 'CA5024TESTNET −40.000đ'], ['Thành tiền', '1.159.000đ']] },

    { phase: 'Tạo đơn', t: 'Tạo báo giá: có mã đơn, link báo giá', src: 'real', who: 'qc',
      hit: ['order'], rel: ['grp-sop', 'policy'],
      badge: { order: ['Mã đơn HCMXL0026Z4S'], policy: ['CS INT.26070136 (ID 22131) · PMH CA5024TESTNET'] },
      goal: 'Có mã đơn hàng và link báo giá gửi khách. Chính sách (câu lệnh giá, PTTT, phiếu mua hàng) được chốt vào đơn từ bước này. <b>Chưa có hợp đồng.</b>',
      shots: [
        ds('dm11-chi-tiet-bao-gia.jpg', 1920, 2126, 'Chi tiết báo giá ngay sau khi tạo.', [
          [22, 132, 950, 228, 'Mã đơn hàng.'], [970, 132, 1897, 228, 'Mã hợp đồng còn trống.'], [22, 335, 1897, 385, 'Link báo giá + QR gửi khách.', 'dash'],
          [22, 1498, 1897, 1550, 'PTTT VNPay-QR.'], [22, 1915, 1897, 1960, 'Chưa thanh toán.'], [20, 2047, 1897, 2096, 'Bấm Tạo hợp đồng.']]),
        ds('dm12-link-bao-gia.jpg', 1920, 1055, 'Mở link báo giá: trang khách xem trên staging.fpt.vn.', [
          [524, 295, 1396, 347, 'Mã đơn.'], [539, 665, 1380, 815, 'Internet FGame 3 tháng + phí lắp đặt + thiết bị WiFi.'],
          [539, 845, 1380, 905, 'Ưu đãi CA5024TESTNET.'], [539, 940, 1380, 990, 'Cần thanh toán 1.159.000đ.']])],
      data: [['Mã đơn', 'HCMXL0026Z4S'], ['Trạng thái', 'Báo giá đã khởi tạo · Chưa thanh toán']] },

    { phase: 'Tạo đơn', t: 'Tạo hợp đồng: có số HĐ, nút Thanh toán', src: 'real', who: 'qc',
      hit: ['contract', 'receipt', 'minutes'], rel: ['order'],
      badge: { contract: ['Số HĐ SGABP6796'], receipt: ['1.159.000đ · Chưa TT'], minutes: ['BBĐT chờ ký'] },
      goal: 'Báo giá thành hợp đồng: có <b>số hợp đồng</b>, <b>khoản thu Chưa thanh toán</b>, BBĐT gửi khách ký trên Hi FPT.',
      shots: [ds('dm13-co-hop-dong.jpg', 1920, 2196, 'Chi tiết báo giá sau khi tạo hợp đồng.', [
        [968, 132, 1897, 228, 'Mã hợp đồng SGABP6796.'], [22, 1425, 1897, 1490, 'Book Port (mẫu là bookport ảo).', 'dash'],
        [20, 2125, 1897, 2175, 'Nút đổi thành Thanh toán.']])],
      act: ['Bấm <b>Tạo hợp đồng</b> (trả lời định danh nếu được hỏi).'],
      out: ['Có số hợp đồng, khoản thu Chưa thanh toán, BBĐT chờ ký (kiểm ở bước Hậu kỳ ①).', 'PTTT online (VNPay-QR): khách thanh toán xong mới sinh <b>khoản thu</b> và <b>phiếu thi công</b>.'],
      data: [['Hợp đồng', 'SGABP6796'], ['Book Port', 'HCMP622.0382/HO (ảo)']] },

    { phase: 'Hậu kỳ', t: 'Hậu kỳ: kiểm đơn, hợp đồng, khoản thu, BBĐT, phiếu thi công', src: 'real', who: 'qc',
      hit: ['order', 'contract', 'receipt', 'minutes', 'deploy'],
      goal: 'Kiểm từng chủ thể hệ thống sinh ra từ đơn trên đúng công cụ.',
      tabs: [
        { tab: 'Đơn hàng', hit: ['order'], screen: [{ n: 'SPF Web Admin › Order › Chi tiết đơn hàng', url: '' }],
          shots: [
            D9('dh01-don-hang-chung.jpg', 'SPF › Thông tin chung.', [[558, 275, 1205, 650, 'Thông tin khách hàng = thông tin đã nhập (họ tên, SĐT, email, địa chỉ, loại nhà)', 'blue', 'tr'], [558, 690, 1205, 830, 'Phân loại = đối tượng KH đã chọn', 'dash', 'r'], [546, 74, 1090, 104, 'HiFPT đã xác nhận · Chưa thanh toán · Đã ký.'], [293, 312, 350, 330, 'Bán mới.'],
              [1220, 375, 1860, 398, 'PaymentType VNPay-QR.'], [563, 800, 1200, 822, 'SaleChannel Desktop.']]),
            D9('dh02-don-hang-dich-vu.jpg', 'SPF › Thông tin dịch vụ: PolicyId 22131 (INT.26070136).', [[564, 312, 1860, 384, 'Dịch vụ: PolicyId 22131 = chính sách đã chọn', '', 'b'], [564, 502, 1860, 540, 'Sản phẩm: Access Point AC1200C = thiết bị trong chính sách', 'green', 'b']]),
            D9('dh03-don-hang-khac.jpg', 'SPF › Thông tin khác.', [[564, 235, 1860, 355, 'Voucher CA5024TESTNET −40.000.'], [564, 445, 1860, 560, 'Hợp đồng điện tử: Đã ký, Đã gen.']])],
          qc: ['Tab Thông tin chung › <b>Thông tin khách hàng</b> load đúng thông tin khách hàng đã nhập: FullName, PhoneSMS, Email (bước Thông tin KH), FullAddressMain, TypeHouseMain (bước Nhập địa chỉ).', 'Phân loại: CusType Cá nhân, CusTypeL2 Gia đình, ObjectType Đối tượng khác đúng đối tượng KH đã chọn.', 'ORDERTYPE Bán mới, SaleChannel Desktop, PaymentType đúng PTTT đã chọn.', 'Thông tin dịch vụ › block <b>Sản phẩm</b> load theo <b>thiết bị trong chính sách</b> (bảng Thiết bị của chính sách giá): Access Point AC1200C (bước 1, ⑩).'] },
        { tab: 'Hợp đồng', hit: ['contract'], screen: [{ n: 'Inside › Quản lý hợp đồng › Tình trạng', url: '' }],
          shots: [D9('dh04-hop-dong.jpg', 'Inside › Chi tiết tình trạng hợp đồng.', [[196, 270, 590, 298, 'Số HĐ SGABP6796.'], [612, 238, 995, 265, 'Loại thuê bao F-Game.']])] },
        { tab: 'Khoản thu', hit: ['receipt'], badge: { receipt: ['1.159.000đ · Đã TT'] }, goal: 'Thanh toán xong mới sinh thông tin khoản thu.', screen: [{ n: 'Inside › Foxpay › Đối soát khoản thu online', url: '' }],
          shots: [D9('dh05-khoan-thu.jpg', 'Lọc Tình trạng: Đã thanh toán, tìm theo số hợp đồng SGABP6796 (chụp sau khi khách trả VNPay-QR).', [[154, 537, 1918, 566, 'SG26S4120037 · 1.053.636 + VAT 105.364 = 1.159.000đ · Đã thanh toán.', 'green']])],
          qc: ['Lúc đầu đơn Chưa thanh toán; khách thanh toán xong mới sinh thông tin khoản thu (Đã thanh toán).'] },
        { tab: 'Thanh toán & BBĐT', hit: ['minutes', 'receipt'], screen: [{ n: 'Hi FPT › Hợp đồng/Phụ lục (link gửi qua SMS)', url: '' }],
          shots: [
            D9('dh08-xac-nhan-vneid.jpg', 'Hi FPT › tab Xác nhận HĐ/PLHĐ. Ảnh minh hoạ: nút Xác thực với VNeID ghép từ màn chưa ký (đơn mẫu đã ký).', [[1169, 907, 1585, 960, 'Xác thực với VNeID để ký.']]),
            ds('dh07-bbdt.jpg', 1000, 4262, 'Hợp đồng / BBĐT trang 1–3 (đã ký).', [
              [55, 95, 470, 128, 'HĐ số SGABP6796', '', 'r'],
              [120, 240, 945, 560, 'Bên sử dụng dịch vụ (Bên A) = thông tin nhập trên Web SOP', 'green', 'in'],
              [160, 1500, 640, 1532, 'Gói F-Game-3T', '', 'r'],
              [110, 1942, 980, 1974, 'Ưu đãi đã tick (phiếu mua hàng)', 'dash', 'b'],
              [140, 2200, 960, 2345, 'Tổng giá 1.159.000 · chi phí lắp đặt 299.000', 'green', 'in'],
              [160, 3810, 990, 3880, 'Đã ký: thời gian, SĐT xác nhận OTP', 'green', 't']])],
          qc: ['Bên A (họ tên, địa chỉ lắp đặt) = thông tin khách hàng nhập trên Web SOP.', 'HĐ số = số hợp đồng; gói F-Game-3T; Tổng giá 1.159.000 (đã trừ phiếu 40.000), chi phí lắp đặt 299.000.'],
          act: ['Khách mở link SMS: tab <b>Thanh Toán</b> quét QR VNPay; tab <b>Xác nhận HĐ/PLHĐ</b> ký.'] },
        { tab: 'Phiếu thi công', hit: ['deploy'], screen: [{ n: 'Inside V5 › Thông tin triển khai', url: '' }],
          badge: { deploy: ['TK.SGABP6796.2612091124'] },
          shots: [ds('dh06-phieu-thi-cong.jpg', 1920, 1974, 'Phiếu thi công sinh sau khi thanh toán.', [
            [336, 52, 560, 75, 'Mã PTC.'], [512, 372, 625, 395, 'Chưa phân công.'], [345, 1000, 1875, 1040, 'Vật tư Access Point AC1200C · CS INT.26070136.'],
            [1262, 1800, 1880, 1835, 'Khoản thu trên phiếu: Không có khoản thu (đã trả online).']])],
          qc: ['PTTT online: PTC chỉ có sau khi thanh toán.', 'Vật tư triển khai mang <b>mã chính sách INT.26070136</b> (đúng chính sách ở bước 1).'] }
      ] }
  ] };

  G['sop-desktop-ban-them'] = { node: 'grp-sop', group: 'Desktop', tab: 'Bán thêm', tool: 'Web SOP', title: 'Lên đơn Web SOP Desktop: Bán thêm Internet vào HĐ có sẵn', steps: [
    POLICY_STEP('KH cũ', 'Web SOP · chưa chọn gói', { terms: TERMS }),

    { phase: 'Tạo đơn', t: 'Thêm đơn hàng › Bán thêm', src: 'real', who: 'qc',
      hit: ['grp-sop'], rel: ['contract'],
      goal: 'Khách <b>đã có hợp đồng</b>: thêm dịch vụ vào HĐ đó. Không có báo giá, không tạo HĐ mới.',
      shots: [D9('bt01-chon-ban-them.jpg', 'Chi tiết khách hàng › Thêm đơn hàng.', [[972, 501, 1136, 549, 'Chọn Bán thêm.']]),
        D9('bt02-trang-chu.jpg', 'Bán thêm mở trang Sale Platform.', [[40, 128, 190, 158, 'Vào menu Bán hàng.']])],
      data: [['HĐ gốc', 'SGABP6639 (bán mới ngày 02/12/2026)'], ['Mã đơn bán thêm', 'HCMXL0026Z4Z']] },

    { phase: 'Tạo đơn', t: 'Tìm hợp đồng theo Số hợp đồng, bấm +', src: 'real', who: 'qc',
      hit: ['contract'], rel: ['grp-sop'],
      badge: { contract: ['HĐ gốc SGABP6639'] },
      goal: 'Chọn đúng HĐ sẽ bán thêm. Địa chỉ, khách hàng, đối tượng KH lấy theo HĐ.',
      shots: [D9('bt03-tim-hop-dong.jpg', 'Bán hàng › Tìm theo: Số hợp đồng.', [[980, 185, 1135, 205, 'Đổi Tìm theo → Số hợp đồng.'], [223, 218, 1890, 266, 'Nhập số HĐ.'], [222, 311, 1890, 375, 'Bấm HĐ tìm được.']]),
        D9('bt04-thong-tin-hop-dong.jpg', 'Thông tin hợp đồng.', [[15, 235, 400, 260, 'Đối tượng KH: Gia đình.'], [1560, 428, 1910, 466, 'Bấm + ở Địa chỉ chính.']])] },

    { phase: 'Tạo đơn', t: 'Chọn Internet, gói F-Game', src: 'real', who: 'qc',
      hit: ['grp-sop'], rel: ['policy'],
      badge: { 'grp-sop': ['Gói F-Game · 3T (3T+0)'] },
      goal: 'Chọn dịch vụ bán thêm.',
      shots: [D9('bt05-chon-dich-vu.jpg', 'Màn Dịch vụ: địa chỉ, đối tượng KH lấy từ HĐ.', [[23, 276, 1897, 326, 'Đối tượng khách hàng.'], [200, 440, 320, 520, 'Internet.']]),
        D9('bt06-chon-goi.jpg', 'Chọn gói dịch vụ.', [[662, 170, 1258, 242, 'F-Game (gói tính cước Gói 3T).']])] },

    { phase: 'Tạo đơn', t: 'Tạo đơn hàng: PTTT, câu lệnh giá', src: 'real', who: 'qc',
      hit: ['grp-sop', 'policy'],
      badge: { policy: ['CS INT.26070136 (ID 22131)'] },
      goal: 'Bán thêm vào thẳng màn <b>Tạo đơn hàng</b> (đã có số HĐ). PTTT, giá vẫn load theo chính sách.',
      shots: [
        ds('bt07-tao-don-hang.jpg', 1920, 1530, 'Màn Tạo đơn hàng (full).', [[969, 79, 1897, 175, 'Mã hợp đồng SGABP6639 có sẵn.'], [22, 765, 1897, 815, 'PTTT.'], [22, 870, 1897, 1050, 'F-Game 3T 900.000 + PLĐ 299.000 + AP 0đ.']]),
        D9('bt08-chon-pttt.jpg', 'Danh sách PTTT load theo chính sách.', [[662, 180, 1258, 240, 'VNPay-QR.']]),
        D9('bt09-cau-lenh-gia.jpg', 'Icon bút: Danh sách câu lệnh giá.', [[662, 672, 1258, 805, 'INT.26070136.'], [1164, 688, 1238, 713, 'Chọn.']])],
      out: [POL] },

    { phase: 'Tạo đơn', t: 'Thông tin thanh toán, bấm Tạo đơn hàng', src: 'real', who: 'qc',
      hit: ['order'], rel: ['contract', 'policy'],
      badge: { order: ['Mã đơn HCMXL0026Z4Z'], policy: ['CS INT.26070136 (ID 22131) · không PMH'] },
      goal: 'Có mã đơn bán thêm gắn HĐ gốc. Bán thêm không có báo giá: bấm <b>Tạo đơn hàng</b> là chính sách (câu lệnh giá, PTTT) được chốt vào đơn, giống bước Tạo báo giá của Bán mới.',
      shots: [D9('bt10-thong-tin-thanh-toan.jpg', 'Mẫu không chọn phiếu mua hàng.', [[1560, 172, 1905, 202, 'Cập nhật giá (sau khi chọn lại câu lệnh).', 'dash'], [1560, 517, 1905, 547, 'Danh sách phiếu (load theo chính sách).', 'dash'], [967, 915, 1897, 963, 'Tạo đơn hàng.']]),
        ds('bt11-chi-tiet-don.jpg', 1920, 1810, 'Chi tiết đơn hàng ngay sau khi tạo.', [[23, 133, 950, 229, 'Mã đơn HCMXL0026Z4Z.'], [970, 133, 1897, 229, 'HĐ gốc SGABP6639.'], [1700, 1590, 1897, 1615, 'Chưa thanh toán.'], [20, 1740, 1900, 1787, 'Gen BBĐT/PLHĐ.']])],
      data: [['Thành tiền', '1.199.000đ'], ['PTTT', 'VNPay-QR']] },

    { phase: 'Tạo đơn', t: 'Gen BBĐT/PLHĐ: có khoản thu, BBĐT, nút Thanh toán', src: 'real', who: 'qc',
      hit: ['receipt', 'minutes'], rel: ['order', 'contract'],
      badge: { receipt: ['1.199.000đ · Chưa TT'], minutes: ['BBĐT / PLHĐ chờ ký'] },
      goal: 'Gắn đơn vào HĐ gốc: có <b>khoản thu Chưa thanh toán</b>, biên bản / phụ lục để khách ký.',
      shots: [D9('bt12-gen-bbdt.jpg', 'Đang gen BBĐT/PLHĐ.', [[40, 375, 500, 465, 'Kiểm tra đơn → tạo phiếu thông tin KH → …']]),
        ds('bt13-sau-gen-bbdt.jpg', 1920, 1810, 'Sau khi gen.', [[20, 1740, 1900, 1787, 'Nút đổi thành Thanh toán.']])],
      out: ['Số HĐ giữ nguyên SGABP6639.', 'PTTT online: phiếu thi công chỉ sinh sau khi khách thanh toán.'] },

    { phase: 'Hậu kỳ', t: 'Hậu kỳ: kiểm đơn, Hi FPT, hợp đồng, khoản thu, phiếu thi công', src: 'real', who: 'qc',
      hit: ['order', 'contract', 'receipt', 'minutes', 'deploy'],
      goal: 'Kiểm từng chủ thể của đơn bán thêm.',
      tabs: [
        { tab: 'Đơn hàng', hit: ['order'], screen: [{ n: 'SPF Web Admin › Chi tiết đơn hàng', url: '' }],
          shots: [D9('bh01-don-hang-chung.jpg', 'SPF › Thông tin chung.', [[558, 275, 1205, 650, 'Thông tin khách hàng = khách hàng của HĐ gốc SGABP6639', 'blue', 'tr'], [293, 312, 355, 330, 'Bán thêm.'], [1220, 375, 1860, 398, 'VNPay-QR.'], [563, 800, 1200, 822, 'SaleChannel Desktop.']]),
            D9('bh02-don-hang-dich-vu.jpg', 'SPF › Thông tin dịch vụ.', [[564, 312, 1860, 384, 'Dịch vụ: PolicyId 22131 = chính sách đã chọn', '', 'b'], [564, 502, 1860, 540, 'Sản phẩm: Access Point AC1200C = thiết bị trong chính sách', 'green', 'b']]),
            D9('bh03-don-hang-khac.jpg', 'SPF › Thông tin khác.', [[564, 235, 1860, 290, 'Không có voucher.'], [564, 460, 1860, 495, 'Hợp đồng điện tử: Chờ ký, Đã gen.']])],
          qc: ['Tab Thông tin chung › <b>Thông tin khách hàng</b> load theo khách hàng của HĐ gốc (họ tên, SĐT, địa chỉ lắp đặt).', 'ORDERTYPE Bán thêm, SaleChannel Desktop, PaymentType VNPay-QR.', 'Thông tin dịch vụ › block <b>Sản phẩm</b> load theo <b>thiết bị trong chính sách</b> (bảng Thiết bị của chính sách giá): Access Point AC1200C.'] },
        { tab: 'Thanh toán & BBĐT', hit: ['minutes', 'receipt'], screen: [{ n: 'Hi FPT › Hợp đồng/Phụ lục', url: '' }],
          shots: [ds('bh04-hifpt-thanh-toan.jpg', 1920, 1200, 'Tab Thanh Toán.', [[329, 275, 1577, 562, 'HĐ SGABP6639 · đơn HCMXL0026Z4Z · 1.199.000đ · Chưa thanh toán.'], [840, 676, 1066, 905, 'QR VNPay.', 'dash']]),
            D9('bh05-hifpt-xac-nhan.jpg', 'Tab Xác nhận HĐ/PLHĐ.', [[305, 890, 1600, 975, 'Tick đồng ý › Xác nhận.']]),
            ds('bh06-bbdt.jpg', 1000, 4282, 'BBĐT trang 1–3: gói F-Game-3T, tổng 1.199.000đ.', [
              [55, 95, 470, 128, 'HĐ số = HĐ gốc SGABP6639', '', 'r'],
              [120, 240, 945, 560, 'Bên A = khách hàng của HĐ gốc', 'green', 'in'],
              [160, 1500, 640, 1532, 'Gói F-Game-3T', '', 'r'],
              [140, 2210, 960, 2355, 'Tổng giá 1.199.000 · chi phí lắp đặt 299.000', 'green', 'in']])],
          qc: ['HĐ số giữ nguyên HĐ gốc SGABP6639; Bên A là khách hàng của HĐ gốc.', 'Gói F-Game-3T; Tổng giá 1.199.000, chi phí lắp đặt 299.000.'] },
        { tab: 'Hợp đồng', hit: ['contract'], screen: [{ n: 'Inside › Tình trạng hợp đồng', url: '' }],
          shots: [ds('bh07-hop-dong.jpg', 1920, 2045, 'HĐ gốc SGABP6639.', [[196, 270, 590, 298, 'Số HĐ không đổi.']])] },
        { tab: 'Khoản thu', hit: ['receipt'], badge: { receipt: ['1.199.000đ · Đã TT'] }, goal: 'Thanh toán xong mới sinh thông tin khoản thu.', screen: [{ n: 'Inside › Foxpay › Đối soát khoản thu online', url: '' }],
          shots: [D9('bh08-khoan-thu.jpg', 'Lọc Tình trạng: Đã thanh toán, tìm theo số hợp đồng SGABP6639 (chụp sau khi khách trả VNPay-QR).', [[154, 537, 1918, 566, 'SG26S3583742 · 1.090.000 + VAT 109.000 = 1.199.000đ · Đã thanh toán.', 'green']])] },
        { tab: 'Phiếu thi công', hit: ['deploy'], screen: [{ n: 'Inside V5 › Thông tin triển khai', url: '' }],
          badge: { deploy: ['TK.SGABP6639.2612091145'] },
          shots: [ds('bh09-phieu-thi-cong.jpg', 1920, 2120, 'PTC của đơn bán thêm.', [
            [13, 530, 320, 735, 'PTC mới; phiếu cũ của lần bán mới vẫn nằm dưới.'], [347, 935, 1890, 1003, 'Loại giao dịch: Bán thêm.'],
            [347, 1155, 1890, 1192, 'Vật tư AP AC1200C · INT.26070136.'], [1270, 1958, 1890, 1990, 'Không có khoản thu (đã trả online).']])] }
      ] }
  ] };

  /* ================= APP SOP MOBILE · BÁN MỚI =================
     Ảnh thật 09/12/2026: tool Don_SOP (tab Mobile) điều khiển App SOP staging, tạo đơn HCMXL0026Z57 / HĐ SGABP6748
     (Internet Giga · Gói 3T, Gia đình, VNPay-QR, 974.000đ). Hậu kỳ: QC mở từng nơi, Claude chụp. Đã che SĐT, link + QR báo giá, đơn / HĐ của người khác. */
  const MPOL = 'Chính sách load theo <b>địa chỉ + đối tượng khách hàng + kênh bán Mobile</b>; gói, giá, thiết bị, PTTT trên App SOP đều load theo chính sách đó.';
  G['sop-ban-moi'] = { node: 'grp-sop', group: 'Mobile', tab: 'Bán mới', tool: 'App SOP', title: 'Lên đơn App SOP Mobile: Bán mới Internet Giga 3T', steps: [
    { phase: 'Chuẩn bị', t: 'Kiểm tra chính sách trên BP', src: 'real', who: 'qc',
      hit: ['policy'], rel: ['grp-sop'],
      badge: { policy: ['CS INT.26120081 (ID 28920)'], 'grp-sop': ['App SOP · chưa chọn gói'] },
      goal: '<b>Phải có chính sách thì mới tạo được đơn.</b> App SOP chỉ hiện gói khi có chính sách thỏa địa chỉ, đối tượng khách hàng và <b>kênh bán Mobile</b>; giá, thiết bị, PTTT trên App SOP đều load từ chính sách này.',
      screen: [{ n: 'BP › CS giá › Chính sách giá nền - dịch vụ (tìm theo Số QĐ / Mã CS)', url: 'http://bp-stag.fpt.net/Home' }],
      // Ảnh BP staging 09/12/2026 do QC chụp (SOP/demo-mobile-giga/h08-chinh-sach.png), CS INT.26120081 (PolicyId 28920)
      shots: CS_SOPM.shots,
      act: ['Mở BP › CS giá, tìm mã chính sách INT.26120081 (hoặc tra theo dịch vụ, kênh).', 'Đối chiếu từng điều kiện với khách hàng, địa chỉ sẽ nhập trên App SOP.'],
      qcTitle: 'Các điểm cần lưu ý',
      qc: ['<b>Cách tạo</b>: BP › CS giá, sao chép 1 chính sách có sẵn cùng dịch vụ, sửa rồi Lưu → Gửi đề xuất → Bán hàng › tab Bán hàng › Tạo quyết định. Chỉ chính sách <b>Đã ban hành</b> mới lên kênh' + CS_SOPM.N('Tình trạng') + '.',
        '<b>Hiệu lực</b>: phải chứa ngày khách đặt đơn' + CS_SOPM.N('Hiệu lực') + '.',
        '<b>Phân loại KH</b>: KH mới cho Bán mới, KH cũ cho Bán thêm. <b>Only/Combo</b>, <b>Service</b>: đúng dịch vụ muốn bán' + CS_SOPM.N('Phân loại KH', 'Only/Combo', 'Service') + '.',
        '<b>Loại KH</b>: Cá nhân › Gia đình. <b>Đối tượng KH</b>: có Đối tượng khác (thường chọn hết)' + CS_SOPM.N('Loại KH', 'Đối tượng KH') + '.',
        '<b>Kênh bán hàng</b>: Mobile. <b>Đơn vị bán hàng</b>: ISC (theo đơn vị của nhân viên lên đơn)' + CS_SOPM.N('Kênh bán hàng', 'Đơn vị bán hàng') + '.',
        '<b>PT Thanh toán</b>: có PTTT nhân viên sẽ chọn (vd VNPay-QR); kênh cũng phải bật PTTT đó' + CS_SOPM.N('PT Thanh toán') + '.',
        '<b>Khu vực</b>: phải chứa địa chỉ khách sẽ nhập. Địa chỉ ngoài khu vực thì sẽ không lên đơn được' + CS_SOPM.N('Khu vực') + '.',
        '<b>Block Dịch vụ</b>: đủ chu kỳ, giá, phí hòa mạng; kênh lấy giá từ đây' + CS_SOPM.N('Block Dịch vụ') + '.',
        '<b>Block Thiết bị</b>: thiết bị đi kèm, Triển khai TIN/PNC' + CS_SOPM.N('Block Thiết bị') + '.',
        '<b>Kiểm tra</b>: trên App SOP nhập địa chỉ, đối tượng khách: hiện gói là được.', '<i>Ghi chú: nếu có nhiều chính sách thỏa điều kiện thì load chính sách nào là do kênh quyết định.</i>'],
      out: ['Đơn mẫu tạo trên App SOP ngày 09/12/2026: <b>Internet Giga · Gói 3T</b>, khách Gia đình, PTTT VNPay-QR. Bước 2 → 8 tạo đơn, bước 9 – 10 Hậu kỳ.', MPOL],
      data: [['Mã chính sách', 'INT.26120081 (PolicyId 28920)'], ['Loại', 'Chính sách giá nền - dịch vụ · Only · Internet'], ['Hiệu lực', '09/12/2026 → 31/12/2026'], ['Giá Giga', '1T 235.000 · 3T 675.000 · 6T 1.350.000 · 13T 2.700.000'], ['Phí hòa mạng', '299.000'], ['Thiết bị trang bị', 'Access Point AC1200T · Internet Hub AX1800C']],
      terms: TERMS },

    { phase: 'Tạo đơn', t: 'Theo dõi đơn hàng › tab Bán mới › bấm +', src: 'real', who: 'tool',
      hit: ['grp-sop'],
      goal: 'Vào đúng chỗ tạo đơn bán mới. Danh sách này cũng là nơi tìm lại đơn đã tạo.',
      shots: [
        shot('mm01-theo-doi-don-hang.jpg', 'Trang chủ › ô Đơn hàng › Theo dõi đơn hàng.', [
          [30, 142, 147, 192, 'Tab Bán mới', '', 'b'],
          [15, 217, 525, 1050, 'Danh sách đơn đã tạo', 'dash', 'in'],
          [442, 1065, 518, 1143, 'Bấm +', 'green', 'l']]),
        shot('mm02-popup-don-cu.jpg', 'Popup hỏi tiếp tục đơn cũ chưa hoàn thành.', [
          [63, 670, 255, 735, 'Không = tạo đơn mới', 'green', 'b']])],
      act: ['Trang chủ › ô <b>Đơn hàng</b> › tab <b>Bán mới</b> › bấm <b>+</b>.', 'Popup "Bạn đang có một đơn hàng trước đó chưa hoàn thành…": bấm <b>Không</b>.'],
      out: ['App mở màn <b>Tạo báo giá</b>.'],
      warn: ['Popup "Cảnh báo!!! … phiếu chưa nhập cọc / chưa xác nhận OTP…": bấm <b>Xác nhận</b> để đi tiếp.'] },

    { phase: 'Tạo đơn', t: 'Nhập địa chỉ lắp đặt', src: 'real', who: 'tool',
      hit: ['grp-sop'], rel: ['policy'],
      goal: 'Địa chỉ là điều kiện đầu tiên để load chính sách (gói, giá bán được).',
      shots: [
        shot('mm03-tao-bao-gia.jpg', 'Màn Tạo báo giá khi chưa có địa chỉ.', [
          [472, 150, 518, 195, 'Kính lúp', '', 'l'],
          [20, 400, 520, 680, 'Chưa có địa chỉ: không có gói gợi ý', 'dash', 'in']]),
        shot('mm04-nhap-dia-chi.jpg', 'Thông tin địa chỉ › tab Nhập địa chỉ.', [
          [273, 135, 510, 192, 'Tab Nhập địa chỉ', '', 'b'],
          [27, 264, 510, 320, 'Loại nhà', '', 'in'], [27, 381, 510, 437, 'Xã/Phường', '', 'in'],
          [27, 498, 510, 554, 'Đường', '', 'in'], [27, 615, 510, 671, 'Số nhà', '', 'in'],
          [27, 733, 510, 789, 'Toạ độ: để book port', 'dash', 'in'],
          [27, 1072, 510, 1137, 'Xác nhận', 'green', 't']])],
      act: ['Kính lúp › tab <b>Nhập địa chỉ</b> › Loại nhà › Xã/Phường › Đường › Số nhà › <b>Xác nhận</b>.'],
      data: [['Địa chỉ mẫu', '55 Huỳnh Tấn Phát, Phường Phú Thuận, Hồ Chí Minh · Nhà phố']],
      qc: ['Địa chỉ không có chính sách: không có gói để chọn.'] },

    { phase: 'Tạo đơn', t: 'Chọn đối tượng khách hàng, bấm Internet', src: 'real', who: 'tool',
      hit: ['grp-sop'], rel: ['policy'],
      goal: 'Đối tượng khách hàng + địa chỉ quyết định Combo gợi ý và chính sách sẽ áp.',
      shots: [shot('mm05-chon-dich-vu.jpg', 'Màn Tạo báo giá sau khi có địa chỉ.', [
        [22, 217, 518, 300, 'Địa chỉ vừa nhập', '', 'b'],
        [22, 385, 518, 440, 'Đối tượng KH: Gia đình', '', 'b'],
        [22, 457, 518, 840, 'Combo gợi ý theo địa chỉ + đối tượng', 'dash', 'in'],
        [37, 945, 128, 1072, 'Combo tùy chọn › Internet', 'green', 'r']])],
      act: ['Chọn <b>Đối tượng khách hàng</b>.', 'Bấm 1 gói ở <b>Combo gợi ý</b>, hoặc <b>Internet</b> ở <b>Combo tùy chọn</b> để tự chọn gói.'],
      qc: ['Đổi đối tượng khách hàng thì Combo gợi ý đổi theo.'] },

    { phase: 'Tạo đơn', t: 'Chọn gói Giga · Gói 3T, xem giỏ hàng', src: 'real', who: 'tool',
      hit: ['grp-sop'], rel: ['policy'],
      badge: { 'grp-sop': ['Gói Giga · 3T (3T+0)'] },
      goal: 'Chốt gói dịch vụ và gói tính cước.',
      shots: [
        shot('mm06-chon-goi.jpg', 'Khung chọn gói Internet.', [
          [18, 262, 262, 308, 'Gói dịch vụ Giga', '', 'b'],
          [277, 262, 525, 308, 'Gói tính cước 3T (3T+0)', '', 'b'],
          [483, 324, 521, 362, 'Extra', 'dash', 'l'],
          [20, 1065, 520, 1130, 'Xác nhận', 'green', 't']]),
        shot('mm07-gio-hang.jpg', 'Giỏ hàng (màn Chi tiết).', [
          [0, 187, 532, 270, 'Giga (Gói 3T (3T+0)) · SL 1', '', 'b'],
          [15, 1085, 525, 1152, 'Xác nhận', 'green', 't']])],
      act: ['Chọn <b>Gói dịch vụ</b> và <b>Gói tính cước</b> › <b>Xác nhận</b>.', 'Mở giỏ hàng kiểm tra › <b>Xác nhận</b>.'],
      data: [['Gói', 'Internet Giga · Gói 3T (3T+0)']] },

    { phase: 'Tạo đơn', t: 'Nhập thông tin khách hàng', src: 'real', who: 'tool',
      hit: ['grp-sop'],
      goal: 'Lưu người mua: tên, số điện thoại nhận SMS. Hợp đồng, BBĐT và link Hi FPT gửi theo số này.',
      shots: [shot('mm08-thong-tin-khach-hang.jpg', 'Màn Thông tin khách hàng.', [
        [20, 180, 495, 352, 'Ảnh CCCD / Quét QR', 'dash', 'b'],
        [20, 520, 520, 578, 'Họ tên', '', 'b'],
        [20, 639, 520, 696, 'SĐT nhận SMS', '', 'b'],
        [20, 757, 520, 815, 'Email', 'dash', 'b'],
        [20, 1080, 520, 1145, 'Xác nhận & Lưu', 'green', 't']])],
      act: ['Màn Tạo báo giá › <b>Cập nhật</b> phần Thông tin khách hàng › nhập Họ tên, Số điện thoại › <b>Xác nhận &amp; Lưu</b>.'],
      data: [['Họ tên', 'QC test'], ['Số điện thoại', 'SĐT test của QC (nhận SMS)']],
      qc: ['Bỏ trống Họ tên hoặc Số điện thoại thì không lưu được.'] },

    { phase: 'Tạo đơn', t: 'Chọn PTTT, bấm Tạo báo giá', src: 'real', who: 'tool',
      hit: ['order'], rel: ['grp-sop', 'policy'],
      badge: { order: ['Báo giá · 974.000đ'] },
      goal: 'Chốt báo giá: chính sách (giá, PTTT) được chốt vào đơn, có <b>mã đơn hàng</b>, chưa có hợp đồng.',
      shots: [shot('mm09-canh-bao-trung-don.jpg', 'Bấm Tạo báo giá, app cảnh báo trùng đơn.', [
        [60, 468, 485, 562, 'Trùng địa chỉ / SĐT với đơn khác', 'dash', 'b'],
        [270, 819, 480, 885, 'Xác nhận để vẫn tạo', 'green', 'b'],
        [21, 1002, 519, 1047, 'Tổng 974.000đ', '', 't'],
        [277, 1072, 519, 1137, 'Tạo báo giá', '', 't']])],
      act: ['Chọn <b>PTTT</b> (mẫu: VNPay-QR) trên màn Tạo báo giá.', 'Bấm <b>Tạo báo giá</b>; gặp cảnh báo trùng đơn thì bấm <b>Xác nhận</b>.'],
      out: ['Có <b>mã đơn hàng</b>, trạng thái "Báo giá đã khởi tạo".', MPOL],
      warn: ['STG hay gặp cảnh báo trùng vì nhiều người dùng chung địa chỉ, SĐT. Đây không phải lỗi.'],
      qc: ['Tổng tiền = giá trong chính sách (675.000 + 299.000 = 974.000đ).'] },

    { phase: 'Tạo đơn', t: 'Tạo hợp đồng: định danh, có số HĐ, nút Thanh toán', src: 'real', who: 'tool',
      hit: ['order', 'contract', 'receipt', 'minutes'],
      badge: { order: ['Mã đơn HCMXL0026Z57'], contract: ['Số HĐ SGABP6748'], receipt: ['974.000đ · Chưa TT'], minutes: ['BBĐT chờ ký'] },
      goal: 'Báo giá thành hợp đồng: có <b>số hợp đồng</b>, <b>khoản thu Chưa thanh toán</b>, BBĐT gửi khách ký trên Hi FPT.',
      shots: [
        shot('mm10-dinh-danh.jpg', 'Màn Định danh khách hàng.', [
          [20, 157, 520, 960, '3 câu bắt buộc', '', 'in'],
          [27, 1085, 513, 1152, 'Hoàn tất', 'green', 't']]),
        shot('mm11-co-hop-dong.jpg', 'Chi tiết báo giá sau khi tạo hợp đồng.', [
          [20, 225, 262, 348, 'Mã đơn', '', 'b'],
          [277, 225, 520, 348, 'Số HĐ', 'green', 'b'],
          [337, 397, 517, 435, 'Báo giá đã khởi tạo', 'dash', 'l'],
          [20, 975, 520, 1050, 'Đối tượng KH', '', 't'],
          [27, 1077, 513, 1145, 'Nút đổi thành Thanh toán', 'green', 't']])],
      act: ['Ở Chi tiết báo giá bấm <b>Tạo hợp đồng</b>.', 'Trả lời 3 câu định danh › <b>Hoàn tất</b>.'],
      out: ['Có số hợp đồng, khoản thu Chưa thanh toán, BBĐT chờ ký (kiểm ở bước Hậu kỳ ①).', 'PTTT online (VNPay-QR): khách thanh toán xong mới sinh <b>khoản thu</b> và <b>phiếu thi công</b>.'],
      data: [['Mã đơn hàng', 'HCMXL0026Z57'], ['Hợp đồng', 'SGABP6748'], ['Định danh mẫu', '1 tầng · Nhà riêng · Không chia phòng']],
      warn: ['Tạo hợp đồng có thể báo lỗi tạm thời ("Đã có lỗi xảy ra!"): bấm Thử lại.'] },

    { phase: 'Hậu kỳ', t: 'Hậu kỳ: kiểm đơn, Hi FPT, hợp đồng, khoản thu, phiếu thi công', src: 'real', who: 'qc',
      hit: ['order', 'contract', 'receipt', 'minutes', 'deploy'],
      goal: 'Kiểm từng chủ thể hệ thống sinh ra từ đơn trên đúng công cụ.',
      tabs: [
        { tab: 'Đơn hàng', src: 'real', hit: ['order'], rel: ['grp-sop'], badge: { order: ['Mã đơn HCMXL0026Z57'], 'grp-sop': ['Gói Giga · 3T (3T+0)'] }, screen: [{ n: 'SPF Web Admin › Order › Chi tiết đơn hàng', url: '' }],
          shots: [
            D9('mh01-don-hang-chung.jpg', 'SPF › Thông tin chung.', [[546, 74, 1090, 104, 'HiFPT đã xác nhận · Chưa thanh toán · Chưa ký', '', 'b'], [293, 312, 350, 330, 'Bán mới'],
              [558, 275, 1205, 650, 'Thông tin khách hàng = thông tin đã nhập trên app', 'blue', 'tr'], [1220, 375, 1860, 398, 'PaymentType VNPay-QR', '', 'b'], [563, 800, 1200, 822, 'SaleChannel Mobile', 'green', 'r']]),
            D9('mh02-don-hang-dich-vu.jpg', 'SPF › Thông tin dịch vụ: PolicyId 28920 (INT.26120081).', [[564, 312, 1860, 384, 'Dịch vụ: Net 3T 675k/3T + phí lắp đặt · PolicyId 28920', '', 'b'], [564, 502, 1860, 574, 'Sản phẩm: AC1200T, AX1800C = thiết bị trong chính sách', 'green', 'b']]),
            D9('mh03-don-hang-khac.jpg', 'SPF › Thông tin khác.', [[564, 240, 1860, 280, 'Không có voucher', 'dash', 'r']])],
          qc: ['Tab Thông tin chung › Thông tin khách hàng load đúng thông tin nhập trên app (họ tên, SĐT, địa chỉ, loại nhà).', 'ORDERTYPE Bán mới · <b>SaleChannel Mobile</b> · PaymentType VNPay-QR.', 'Thông tin dịch vụ: gói Giga 3T, PolicyId 28920.', 'Thông tin dịch vụ › block <b>Sản phẩm</b> load theo <b>thiết bị trong chính sách</b> (bảng Thiết bị của chính sách giá): Access Point AC1200T, Internet Hub AX1800C (chính sách INT.26120081).'] },
        { tab: 'Thanh toán & BBĐT', src: 'real', hit: ['minutes', 'receipt'], screen: [{ n: 'Hi FPT › Hợp đồng/Phụ lục (link gửi qua SMS)', url: '' }],
          shots: [
            ds('mh04-hifpt-thanh-toan.jpg', 1920, 1200, 'Hi FPT › tab Thanh Toán.', [[329, 275, 1577, 562, 'HĐ SGABP6748 · đơn HCMXL0026Z57 · 974.000đ · Chưa thanh toán', '', 'b'], [840, 676, 1066, 905, 'QR VNPay', 'dash', 'r']]),
            D9('mh05-hifpt-xac-nhan.jpg', 'Hi FPT › tab Xác nhận HĐ/PLHĐ.', [[1170, 906, 1584, 960, 'Xác thực với VNeID để ký', '', 't']]),
            ds('mh06-bbdt.jpg', 1000, 4242, 'Hợp đồng / BBĐT trang 1–3.', [
              [55, 95, 470, 128, 'HĐ số SGABP6748', '', 'r'],
              [120, 240, 945, 560, 'Bên sử dụng dịch vụ (Bên A) = thông tin nhập trên app', 'green', 'in'],
              [160, 1490, 640, 1522, 'Gói Giga-3T', '', 'r'],
              [140, 2190, 960, 2335, 'Tổng giá 974.000 · chi phí lắp đặt 299.000', 'green', 'in']])],
          qc: ['Bên A (họ tên, địa chỉ lắp đặt) = thông tin khách hàng nhập trên App SOP.', 'HĐ số = số hợp đồng; gói Giga-3T; Tổng giá 974.000, chi phí lắp đặt 299.000.'],
          act: ['Khách mở link SMS: tab <b>Thanh Toán</b> quét QR VNPay; tab <b>Xác nhận HĐ/PLHĐ</b> bấm Xác thực với VNeID để ký.'] },
        { tab: 'Hợp đồng', src: 'real', hit: ['contract'], badge: { contract: ['Số HĐ SGABP6748'] }, screen: [{ n: 'Inside › Quản lý hợp đồng › Chi tiết tình trạng hợp đồng', url: '' }],
          shots: [ds('mh07-hop-dong.jpg', 1920, 1058, 'Inside › Chi tiết tình trạng hợp đồng (cắt tới dòng Khuyến mãi).', [
            [400, 272, 590, 294, 'Số HĐ SGABP6748', '', 'r'], [756, 240, 880, 262, 'Loại thuê bao Giga', '', 'r'], [415, 1022, 1025, 1050, 'Khuyến mãi: Trả trước 3T 675k/3T, 299k PHM', 'green', 't']])],
          qc: ['Khuyến mãi trên hợp đồng = câu lệnh giá của chính sách (trả trước 3T 675.000, phí lắp đặt 299.000).'] },
        { tab: 'Khoản thu', src: 'real', hit: ['receipt'], badge: { receipt: ['974.000đ · Đã TT'] }, screen: [{ n: 'Inside › Foxpay › Đối soát khoản thu online', url: '' }],
          shots: [D9('mh08-khoan-thu.jpg', 'Lọc Tình trạng: Đã thanh toán, tìm theo số hợp đồng SGABP6748.', [[154, 585, 1918, 612, 'SG26S4620046 · 885.455 + VAT 88.545 = 974.000đ · Đã thanh toán', 'green', 'b']])],
          goal: 'Thanh toán xong mới sinh thông tin khoản thu.',
          qc: ['Lúc đầu đơn Chưa thanh toán; khách thanh toán xong mới sinh thông tin khoản thu SG26S4620046 (Đã thanh toán).'] },
        { tab: 'Phiếu thi công', src: 'real', hit: ['deploy'], badge: { deploy: ['TK.SGABP6748.2612091405'] }, screen: [{ n: 'Inside V5 › Thông tin triển khai', url: '' }],
          shots: [ds('mh09-phieu-thi-cong.jpg', 1920, 2045, 'Phiếu thi công sinh sau khi thanh toán.', [
            [336, 52, 560, 75, 'Mã PTC', '', 'r'], [520, 375, 625, 396, 'Chưa phân công', '', 'r'], [345, 856, 1890, 910, 'Đơn HCMXL0026Z57 · Giga 3T + PLĐ · Bán mới', '', 'b'],
            [345, 1083, 1890, 1142, 'Vật tư AC1200T, AX1800C · CS INT.26120081', 'green', 'b'], [1262, 1918, 1890, 1946, 'Không có khoản thu (đã trả online)', '', 't']])],
          qc: ['PTTT online: PTC chỉ có sau khi thanh toán.', 'Vật tư triển khai mang mã chính sách INT.26120081.'],
          guess: ['Cột Kênh bán trên phiếu ghi <b>SaleClub</b>, SPF ghi SaleChannel Mobile: QC đang kiểm tra có đúng không.'] }
      ] }
  ] };

  /* ================= BÁN THÊM ================= */
  G['sop-ban-them'] = { node: 'grp-sop', group: 'Mobile', tab: 'Bán thêm', tool: 'App SOP', title: 'Lên đơn App SOP Mobile: Bán thêm thiết bị vào HĐ có sẵn', steps: [
    { phase: 'Chuẩn bị', t: 'Kiểm tra chính sách thiết bị trên BP', src: 'real', who: 'qc',
      hit: ['policy'], rel: ['grp-sop'],
      badge: { policy: ['CS TB.26120012 (ID 28903)'], 'grp-sop': ['App SOP · chưa chọn thiết bị'] },
      goal: '<b>Phải có chính sách thì mới bán được thiết bị.</b> Danh sách Sản phẩm khác trên App SOP load theo <b>chính sách giá nền thiết bị</b> có kênh bán Mobile, đúng khu vực.',
      screen: [{ n: 'BP › CS giá › Chính sách giá nền - thiết bị (tìm theo Số QĐ / Mã CS)', url: 'http://bp-stag.fpt.net/Home' }],
      shots: [ds('bh12-chinh-sach-thiet-bi.jpg', 1920, 993, 'BP › CS giá › Chính sách giá nền - thiết bị TB.26120012 "QC-CS test thiết bị lẻ - moderm - 08/12".', [
        [395, 215, 620, 240, 'Mã CS', '', 'l'], [1165, 245, 1320, 290, 'Kênh Mobile, Desktop, DKOL', 'green', 'b'], [230, 870, 1900, 915, 'Thiết bị AX1800AZ: 1.000.000 / 1.100.000', 'green', 't']])],
      act: ['Mở BP › CS giá › Chính sách giá nền - thiết bị, tìm TB.26120012.', 'Đối chiếu kênh, khu vực, thiết bị với hợp đồng sẽ bán thêm.'],
      qc: ['Kênh bán hàng có <b>Mobile</b>; khu vực có <b>Hồ Chí Minh</b>; đang trong hiệu lực.', 'Bảng Thiết bị: Access Point AX1800AZ giá <b>1.000.000</b> (chưa VAT) / <b>1.100.000</b> (có VAT) = tổng tiền của đơn.', 'Thiết bị không có trong chính sách: không hiện ở khung Sản phẩm khác.'],
      out: ['Đơn mẫu tạo tay trên App SOP ngày 09/12/2026: bán thêm <b>Access Point AX1800AZ</b> vào HĐ SGABP6647, PTTT VNPay-QR. Bước 2 → 7 tạo đơn, bước 8 – 9 Hậu kỳ.'],
      data: [['Chính sách', 'TB.26120012 (ID 28903)'], ['Thiết bị', 'Access Point AX1800AZ · 1.100.000đ']],
      terms: TERMS },

    // Ảnh thật: đơn HCMXL0026Z5H bán thêm Access Point AX1800AZ vào HĐ SGABP6647, Claude thao tác App SOP staging qua adb ngày 09/12/2026; hậu kỳ QC mở, Claude chụp (đã che SĐT, tài khoản)
    { phase: 'Tạo đơn', t: 'Mở Theo dõi đơn hàng, tab Bán thêm, bấm +', src: 'real', who: 'qc',
      hit: ['grp-sop'], rel: ['contract'],
      badge: { 'grp-sop': ['App SOP · Bán thêm'] },
      goal: 'Bán thêm cho khách <b>đã có hợp đồng</b>: thêm dịch vụ / thiết bị vào hợp đồng đó, không tạo hợp đồng mới, không qua báo giá.',
      shots: [shot('bm01-tab-ban-them.jpg', 'App SOP › Theo dõi đơn hàng › tab Bán thêm. Ảnh App SOP staging ngày 09/12/2026.', [
        [150, 135, 270, 195, 'Tab Bán thêm', '', 'b'], [442, 1066, 520, 1144, 'Bấm +', '', 'l']])],
      act: ['Trang chủ › ô <b>Đơn hàng</b> › tab <b>Bán thêm</b> › bấm <b>+</b>.'] },

    { phase: 'Tạo đơn', t: 'Tìm hợp đồng theo số hợp đồng, mở hợp đồng, bấm + ở địa chỉ', src: 'real', who: 'qc',
      hit: ['contract'], rel: ['grp-sop'],
      badge: { contract: ['HĐ gốc SGABP6647'] },
      goal: 'Chọn đúng hợp đồng sẽ được bán thêm. Địa chỉ, khách hàng, đối tượng KH của đơn lấy theo hợp đồng này.',
      shots: [
        shot('bm02-tim-hop-dong.jpg', 'Màn Bán hàng: đổi Tìm theo = Số hợp đồng, nhập SGABP6647, bấm Tìm kiếm.', [
          [14, 264, 526, 301, 'Tìm theo: Số hợp đồng', 'dash', 'b'], [14, 316, 512, 352, 'Nhập số HĐ', '', 'b'], [0, 380, 540, 693, 'Bấm hợp đồng tìm được', '', 'b']]),
        shot('bm03-thong-tin-hop-dong.jpg', 'Màn Thông tin hợp đồng (app tự che SĐT, địa chỉ).', [
          [10, 55, 525, 80, 'Số HĐ gốc', '', 'b'], [55, 343, 270, 371, 'Đối tượng KH của HĐ', 'dash', 'r'], [488, 582, 528, 622, 'Bấm + ở địa chỉ', '', 'l']])],
      act: ['Bấm <b>Tìm theo</b> › chọn <b>Số hợp đồng</b> › nhập số HĐ › <b>Tìm kiếm</b>.', 'Bấm hợp đồng › màn <b>Thông tin hợp đồng</b> › bấm <b>+</b> ở dòng địa chỉ.'],
      warn: ['Hợp đồng đã chấm dứt thì không bán thêm được.'],
      qc: ['Thông tin hợp đồng hiện đúng khách, đối tượng KH, địa chỉ.'] },

    { phase: 'Tạo đơn', t: 'Chọn Sản phẩm khác, chọn thiết bị', src: 'real', who: 'qc',
      hit: ['grp-sop'], rel: ['policy', 'contract'],
      badge: { policy: ['CS TB.26120012 (ID 28903)'], 'grp-sop': ['Access Point AX1800AZ · SL 1'] },
      goal: 'Chọn thiết bị bán thêm. Danh sách thiết bị load theo <b>chính sách giá nền thiết bị</b> có kênh bán Mobile, đúng khu vực.',
      shots: [
        shot('bm04-chon-dich-vu.jpg', 'Màn Dịch vụ: địa chỉ, đối tượng KH lấy theo hợp đồng.', [[270, 703, 395, 809, 'Sản phẩm khác = thiết bị lẻ', '', 't']]),
        shot('bm05-chon-thiet-bi.jpg', 'Khung Sản phẩm khác: Modem › Access Point AX1800AZ · SL 1 · Mới · TIN/PNC · Thu hồi Không.', [
          [14, 300, 526, 340, 'Loại thiết bị · Thiết bị', '', 'b'], [14, 372, 526, 412, 'Số lượng · Tình trạng', '', 'b'], [14, 443, 526, 483, 'Đơn vị triển khai · Thu hồi', 'dash', 'b'], [20, 1065, 520, 1130, 'Xác nhận', '', 't']])],
      act: ['Bấm <b>Sản phẩm khác</b> › chọn Loại thiết bị <b>Modem</b> › Thiết bị <b>Access Point AX1800AZ</b> › nhập Số lượng <b>1</b> › <b>Xác nhận</b>.'],
      data: [['Thiết bị', 'Access Point AX1800AZ · Mới · TIN/PNC · SL 1'], ['Chính sách', 'TB.26120012 (ID 28903)']],
      qc: ['Danh sách thiết bị = bảng Thiết bị của chính sách giá nền thiết bị (kênh Mobile, khu vực HCM).', 'Tình trạng, Đơn vị triển khai, Thu hồi tự điền theo chính sách.'] },

    { phase: 'Tạo đơn', t: 'Xem giỏ hàng, chọn PTTT, bấm Tạo đơn hàng', src: 'real', who: 'qc',
      hit: ['order'], rel: ['policy', 'contract'],
      goal: 'Kiểm giỏ hàng rồi tạo đơn. Khác bán mới: <b>không có bước báo giá</b>.',
      shots: [
        shot('bm06-gio-hang.jpg', 'Màn Chi tiết giỏ hàng.', [[14, 240, 526, 293, 'AX1800AZ (Mới + TIN/PNC) · SL 1', '', 'b'], [14, 1086, 526, 1151, 'Xác nhận', '', 't']]),
        shot('bm07-tao-don-hang.jpg', 'Màn Tạo đơn hàng: chưa có mã đơn, đã có mã hợp đồng gốc.', [
          [20, 150, 260, 272, 'Chưa có mã đơn', 'dash', 'b'], [276, 150, 519, 272, 'HĐ gốc SGABP6647', '', 'b'], [20, 912, 520, 962, 'PTTT VNPay-QR', '', 't'], [277, 1072, 520, 1138, 'Tạo đơn hàng', '', 't']])],
      act: ['Bấm <b>Chi tiết giỏ hàng</b> › <b>Xác nhận</b>.', 'Màn <b>Tạo đơn hàng</b>: chọn PTTT › bấm <b>Tạo đơn hàng</b>.'],
      data: [['PTTT', 'VNPay-QR'], ['Tổng tiền', '1.100.000đ']],
      qc: ['Màn Tạo đơn hiện đúng số hợp đồng gốc, khách hàng, địa chỉ của hợp đồng.', 'Tổng tiền = giá thiết bị trong chính sách (1.100.000đ).'] },

    { phase: 'Tạo đơn', t: 'Trả lời định danh khách hàng: có mã đơn hàng', src: 'real', who: 'qc',
      hit: ['order'], rel: ['contract'],
      badge: { order: ['Mã đơn HCMXL0026Z5H'] },
      goal: 'App hỏi định danh khách hàng (như bán mới), trả lời xong mở Chi tiết đơn hàng có <b>mã đơn</b>.',
      shots: [
        shot('bm08-dinh-danh.jpg', 'Màn Định danh khách hàng: 1 tầng · Nhà riêng · Không chia phòng.', [[20, 1086, 520, 1150, 'Hoàn tất', '', 't']]),
        shot('bm09-co-ma-don.jpg', 'Màn Chi tiết đơn hàng.', [[0, 203, 540, 369, 'Mã đơn HCMXL0026Z5H · HĐ SGABP6647', '', 'b'], [40, 986, 500, 1041, 'AX1800AZ · 1.100.000đ', '', 't'], [27, 1079, 513, 1145, 'Gen BBĐT/PLHĐ', '', 't']])],
      act: ['Chọn đáp án 3 câu định danh › <b>Hoàn tất</b> › <b>Đóng</b> thông báo "Hợp đồng đã được định danh".'],
      data: [['Mã đơn hàng', 'HCMXL0026Z5H'], ['Hợp đồng', 'SGABP6647 (không đổi)']],
      qc: ['Đơn gắn đúng số hợp đồng đã chọn, đúng thiết bị và tổng tiền.'] },

    { phase: 'Tạo đơn', t: 'Bấm Gen BBĐT/PLHD: gắn đơn vào HĐ gốc, có nút Thanh toán', src: 'real', who: 'qc',
      hit: ['receipt'], rel: ['order', 'contract'],
      badge: { receipt: ['1.100.000đ · Chưa TT'] },
      goal: 'Gắn đơn vào hợp đồng gốc: có khoản thu Chưa thanh toán, nút <b>Thanh toán</b>. Đơn chỉ mua thiết bị thì <b>không có BBĐT để ký</b>.',
      shots: [shot('bm10-sau-gen.jpg', 'Sau khi Gen: nút đổi thành Thanh toán.', [[27, 1079, 513, 1145, 'Nút Thanh toán', 'green', 't']])],
      act: ['Bấm <b>Gen BBĐT/PLHĐ</b>.'],
      out: [
        'Đơn được cập nhật vào hợp đồng gốc (không có hợp đồng mới); nút Gen BBĐT/PLHĐ đổi thành <b>Thanh toán</b>.',
        'Đơn chỉ mua thiết bị (Sản phẩm khác): <b>không sinh BBĐT</b>, khách không phải ký (QC xác nhận 09/12/2026). Bán thêm dịch vụ mới có BBĐT / phụ lục HĐ.',
        '<b>PTTT Online:</b> khách thanh toán xong mới có phiếu thi công.'],
      qc: ['Số hợp đồng sau khi gen vẫn là hợp đồng gốc.', 'Đơn chỉ mua thiết bị: không có BBĐT để ký.'] },

    { phase: 'Hậu kỳ', t: 'Hậu kỳ ① Chưa thanh toán: đơn hàng, hợp đồng, khoản thu', src: 'real', who: 'qc',
      hit: ['order', 'contract', 'receipt'], rel: ['policy'],
      badge: { receipt: ['1.100.000đ · Chưa TT'] },
      goal: 'Ngay sau khi Gen (chưa thanh toán): đã có đơn hàng trên SPF, khoản thu <b>Chưa thanh toán</b> gắn vào HĐ gốc. Chưa có phiếu thi công.',
      act: ['Mở từng tab bên dưới để kiểm.'],
      tabs: [
        { tab: 'Đơn hàng', hit: ['order'], screen: [{ n: 'SPF Web Admin › Order › Chi tiết đơn hàng', url: '' }],
          shots: [D9('bh11-spf-san-pham.jpg', 'SPF › Thông tin dịch vụ.', [
            [546, 74, 1090, 104, 'Chưa thanh toán · Đã ký', '', 'b'], [293, 312, 350, 330, 'Bán thêm', '', 'r'], [564, 230, 760, 255, 'Dịch vụ: 0', 'dash', 'r'], [564, 430, 1860, 458, 'Sản phẩm: AX1800AZ · PolicyId 28903 · Mới · TIN/PNC', 'green', 'b']])],
          qc: ['ORDERTYPE <b>Bán thêm</b>, CONTRACT = HĐ gốc SGABP6647, TOTALVAT 1.100.000.', 'Block Dịch vụ trống; block <b>Sản phẩm</b> load theo thiết bị trong chính sách TB.26120012 (PolicyId 28903).', 'Nhãn ký hiện <b>Đã ký</b> dù không có BBĐT (đơn chỉ mua thiết bị).'] },
        { tab: 'Hợp đồng', hit: ['contract'], screen: [{ n: 'Inside › Quản lý hợp đồng › Chi tiết tình trạng hợp đồng', url: '' }],
          shots: [D9('bh13-hop-dong.jpg', 'Inside › Chi tiết tình trạng hợp đồng SGABP6647.', [[405, 270, 585, 296, 'HĐ gốc SGABP6647', '', 'r']])],
          qc: ['Vẫn là hợp đồng gốc, không sinh hợp đồng mới.'] },
        { tab: 'Khoản thu', hit: ['receipt'], screen: [{ n: 'Inside › Foxpay › Đối soát khoản thu online', url: '' }],
          shots: [D9('bh14-khoan-thu-chua-tt.jpg', 'Tìm theo số hợp đồng SGABP6647.', [[154, 538, 1918, 562, 'SG26S9619487 · 1.000.000 + VAT 100.000 = 1.100.000 · Chưa thanh toán', '', 'b']])],
          qc: ['Khoản thu gắn vào HĐ gốc, đúng tổng tiền đơn, tình trạng Chưa thanh toán.'] }
      ] },

    { phase: 'Hậu kỳ', t: 'Hậu kỳ ② Đã thanh toán: khoản thu, phiếu thi công', src: 'real', who: 'qc',
      hit: ['receipt', 'deploy'], rel: ['contract'],
      badge: { receipt: ['1.100.000đ · Đã TT'] },
      goal: 'Khách thanh toán xong (nút Thanh toán trên app, VNPay-QR): khoản thu chuyển <b>Đã thanh toán</b>, sau đó mới có phiếu thi công giao thiết bị.',
      tabs: [
        { tab: 'Khoản thu', src: 'real', hit: ['receipt'], screen: [{ n: 'Inside › Foxpay › Đối soát khoản thu online', url: '' }],
          shots: [D9('bh15-khoan-thu-da-tt.jpg', 'Sau khi khách thanh toán, tìm lại theo SGABP6647.', [[154, 538, 1918, 562, 'SG26S9619487 · 1.100.000 · Đã thanh toán', 'green', 'b']])],
          qc: ['Cùng số khoản thu, tình trạng chuyển Đã thanh toán.'] },
        { tab: 'Phiếu thi công', src: 'real', hit: ['deploy'], badge: { deploy: ['TK.SGABP6647.2612091440'] }, screen: [{ n: 'Inside V5 › Thông tin triển khai', url: '' }],
          shots: [ds('bh16-phieu-thi-cong.jpg', 1920, 2000, 'Phiếu thi công sinh sau khi thanh toán.', [
            [366, 54, 545, 74, 'Mã PTC', '', 'r'], [120, 508, 300, 552, 'Loại TK: Khách hàng mua đổi thiết bị', 'green', 'r'], [516, 376, 625, 400, 'Chưa phân công', '', 'r'],
            [345, 856, 1895, 892, 'Đơn HCMXL0026Z5H · Sản phẩm khác · Bán thêm · Kênh SaleClub', '', 'b'], [345, 1041, 1895, 1080, 'Vật tư AX1800AZ · SL 1 · CS TB.26120012', 'green', 'b'], [1272, 1846, 1892, 1878, 'Không có khoản thu (đã trả online)', '', 't']])],
          qc: ['PTTT online: phiếu thi công chỉ có sau khi thanh toán.', 'Loại TK <b>Khách hàng mua đổi thiết bị</b> (khác Triển khai mới của bán mới); phiếu nằm trong danh sách phiếu của HĐ gốc.', 'Vật tư triển khai mang mã chính sách thiết bị TB.26120012.'],
          guess: ['Cột Kênh bán trên phiếu ghi <b>SaleClub</b>, đơn tạo trên App SOP (kênh Mobile): QC đang kiểm tra có đúng không.'] }
      ] }
  ] };

  /* Hậu kỳ chia 2 bước theo thời điểm (QC chốt 09/12/2026):
     ① Chưa thanh toán: tạo HĐ / gen BBĐT xong đã có đơn hàng, số hợp đồng, khoản thu Chưa thanh toán, Hi FPT (thanh toán + BBĐT).
     ② Đã thanh toán: khách trả xong mới sinh thông tin khoản thu (Đã thanh toán) và phiếu thi công. */
  const PAID = ['Khoản thu', 'Phiếu thi công'];
  const SPLIT = {
    'sop-desktop-ban-moi': ['1.159.000đ', 'HĐ SGABP6796'], 'sop-desktop-ban-them': ['1.199.000đ', 'HĐ SGABP6639'], 'sop-ban-moi': ['974.000đ', 'HĐ SGABP6748'] };
  Object.entries(SPLIT).forEach(([key, [amt, hd]]) => {
    const S = G[key].steps, i = S.findIndex(x => x.phase === 'Hậu kỳ' && x.tabs);
    if (i < 0) return;
    const b = S[i], tabs = b.tabs.filter(t => t.tab !== 'Tổng quan');
    const unpaid = Object.assign({}, b, {
      t: 'Hậu kỳ ① Chưa thanh toán: đơn hàng, hợp đồng, khoản thu, Hi FPT & BBĐT', src: 'real',
      hit: ['order', 'contract', 'receipt', 'minutes'], rel: [], badge: { receipt: [amt + ' · Chưa TT'], minutes: ['BBĐT chờ ký'] },
      goal: 'Ngay sau khi có ' + hd + ' (chưa thanh toán): đã có đơn hàng, số hợp đồng, <b>khoản thu Chưa thanh toán</b>, link Hi FPT để khách thanh toán và ký BBĐT. Chưa có phiếu thi công.',
      act: ['Mở từng tab bên dưới để kiểm: đơn hàng trên SPF, hợp đồng trên Inside, Hi FPT (tab Thanh Toán + Xác nhận HĐ/PLHĐ).'],
      out: ['Đơn hàng trạng thái <b>Chưa thanh toán</b>; khoản thu ' + amt + ' Chưa thanh toán; BBĐT chờ ký.', 'PTTT online: <b>chưa có phiếu thi công</b> cho tới khi khách thanh toán.'],
      qc: ['Đơn hàng, hợp đồng, Hi FPT đúng thông tin đã nhập; số tiền trên Hi FPT = tổng tiền đơn (' + amt + ').', 'Trạng thái: Chưa thanh toán; chưa có phiếu thi công.'],
      guess: undefined, warn: undefined,
      tabs: tabs.filter(t => !PAID.includes(t.tab)) });
    const paid = Object.assign({}, b, {
      t: 'Hậu kỳ ② Đã thanh toán: khoản thu, phiếu thi công', src: 'real',
      hit: ['receipt', 'deploy'], rel: ['contract'], badge: { receipt: [amt + ' · Đã TT'] },
      goal: 'Khách thanh toán xong (VNPay-QR trên Hi FPT): <b>mới sinh thông tin khoản thu</b> (số khoản thu, Đã thanh toán) và <b>phiếu thi công</b>.',
      act: ['Khách quét QR ở tab Thanh Toán trên Hi FPT.', 'Mở Đối soát khoản thu online (lọc Đã thanh toán) và Inside V5 để kiểm.'],
      out: ['Khoản thu Đã thanh toán; phiếu thi công Chưa phân công, khoản thu trên phiếu "Không có khoản thu" (đã trả online).', 'Tiếp theo: hoàn tất phiếu thi công, ký BBĐT → xuất hóa đơn, gạch nợ, phân bổ doanh thu.'],
      qc: ['Khoản thu chuyển Đã thanh toán, đúng số tiền ' + amt + '.', 'Có phiếu thi công sau khi thanh toán; vật tư mang mã chính sách của đơn.'],
      tabs: tabs.filter(t => PAID.includes(t.tab)) });
    S.splice(i, 1, unpaid, paid);
  });
})();
