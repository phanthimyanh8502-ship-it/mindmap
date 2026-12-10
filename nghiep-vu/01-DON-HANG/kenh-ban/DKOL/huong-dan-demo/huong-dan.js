/* Hướng dẫn demo lên đơn · kênh DKOL (web FPT.vn)
   Được mindmap-don-hang-lite.html và mindmap-don-hang-v2.html nạp bằng <script src>. Cách làm cho kênh khác: xem CLAUDE.md mục "Hướng dẫn demo lên đơn".
   Cấu trúc 1 bước: phase · t · src (real | doc | guess) · hit / rel (mã ô trên sơ đồ) · badge { mã ô: [chữ, 'guess' | 'temp'?] }
     screen [{ n, url, link }] · shots [{ img, w, h, cap, marks: [[x1, y1, x2, y2, chữ, lớp?, vị trí chữ?]] }] (toạ độ theo pixel ảnh gốc)
     act · out · data [[trường, giá trị]] · warn · guess · note · goal · who · qc
     Phương án: modes (đầu tiên = mặc định) · only · by { phương án: ghi đè } · pick (bước có nút chọn)
     tabs: [{ tab, ...ghi đè }] = chia 1 bước thành nhiều tab (bước Hậu kỳ)
   Nguồn: data_tool/Tao_DH (README, CLAUDE.md, khao-sat/) · DKOL.md · 00-CHUNG.md · QC xác nhận 02/12/2026
   Phương án online: ZaloPay (QR), QC chọn 09/12/2026 vì cổng thẻ Foxpay staging trả 503 (đơn 0000OY60POV4, HĐ SGABP6787 trả ZaloPay thành công).
   Bộ ảnh chụp lại 09/12/2026 theo đơn COD thật 0000OY48NSTC (chính sách INT.26120059, Gói Giga trả trước 3 tháng); QC mô tả cách đối chiếu chính sách ↔ màn hình. */
(function () {
  const STG = 'https://staging.fpt.vn';
  const SPF = 'http://saleplatform-stag.fpt.net/web-admin/Account/Login';
  const DIR = 'nghiep-vu/01-DON-HANG/kenh-ban/DKOL/huong-dan-demo/';   // đường dẫn ảnh tính từ file mindmap
  const CAP = 'Ảnh chụp trên staging ngày 09/12/2026, đơn COD 0000OY48NSTC.';
  const CS = 'chính sách INT.26120059';
  // Màn Thanh toán: phần dùng chung giữa 2 phương án Online / COD
  const PAY_PICK = '<b>Thông tin sản phẩm</b>: chọn Thanh toán trả sau "Gói Giga - 1 tháng" hoặc trả trước 3 / 6 / 13 tháng (ảnh: trả trước 3 tháng).';
  const PAY_ADD = '<b>Dịch vụ, thiết bị bổ sung</b> (không bắt buộc): Gói Ultra Fast SA, Smart TV…';
  const PAY_CODE = '<b>Mã ưu đãi</b>: hệ thống tự áp; có mã thì nhập rồi bấm Áp dụng.';
  const PAY_GO = 'Kiểm tra khung Thông tin lắp đặt và Thông tin đơn hàng bên phải, bấm <b>Thanh toán</b>.';
  const PAY_RECALC = 'Mỗi lần đổi lựa chọn, giá và danh sách PTTT được tính lại theo chính sách.';
  const PAY_QC = [
    'Thông tin sản phẩm load <b>đủ các dòng dịch vụ</b> trong chính sách: trả sau Giga 1 tháng 235.000đ; trả trước 3 tháng 675.000đ, 6 tháng 1.350.000đ, 13 tháng 2.700.000đ.',
    'Phí lắp đặt 299.000đ = cột <b>Phí hòa mạng</b> của chính sách; 2 dòng "Thiết bị đi kèm Net" 0đ = bảng <b>Thiết bị</b> (loại Trang bị) của chính sách.',
    'PTTT hiện theo ô <b>PT Thanh toán</b> của chính sách: "Thanh toán tại nhà" trên web ứng với "Thanh toán khi triển khai" trong chính sách.',
    'Khung <b>Thông tin lắp đặt</b> bên phải là họ tên, SĐT, địa chỉ vừa nhập ở màn Thông tin đăng ký.'];
  const payShot = pttt => ({ img: DIR + '04-thanh-toan.jpg', w: 1920, h: 1796, cap: CAP + ' Màn hình đang chọn Gói Giga trả trước 3 tháng, Thanh toán tại nhà.', marks: [
    [281, 298, 1030, 463, '① Trả sau: Giga 1 tháng 235.000đ', 'blue dash', 'in'],
    [281, 480, 1030, 797, '② Trả trước 3 / 6 / 13 tháng: đủ các dòng dịch vụ của chính sách', 'green', 'in'],
    [281, 898, 1030, 1076, 'Bổ sung: không bắt buộc', 'gray dash', 'in'],
    ...pttt,
    [1134, 298, 1640, 445, 'Lấy từ màn Thông tin đăng ký', '', 'r'],
    [1134, 540, 1640, 735, 'Gói + thiết bị đi kèm 0đ + phí lắp đặt 299.000đ theo chính sách', '', 'r'],
    [1134, 840, 1640, 900, '675.000 + 299.000 = 974.000đ', '', 'r'],
    [1134, 918, 1640, 966, 'Bấm Thanh toán', '', 'b']] });
  const doneShot = (img, cap, status, sx) => ({ img: DIR + img, w: 1920, h: 993, cap, marks: [
    [1134, 230, 1640, 282, 'Mã đơn: copy để tìm đơn trên SPF Web admin', '', 'b'],
    sx.concat([status, '', 'r']),
    [1134, 365, 1640, 515, 'Thông tin nhập ở màn đăng ký', '', 'l'],
    [1134, 840, 1640, 895, 'Tổng tiền = số tiền khoản thu', '', 't'],
    [280, 784, 1030, 832, 'Xác nhận hợp đồng: mở BBĐT để ký online', 'dash', 't'],
    [280, 848, 1030, 896, 'Đóng', '', 'r']] });
  const DONE_GEN = 'Đơn được tạo, đồng thời hệ thống sinh <b>Hợp đồng</b>, <b>Khoản thu</b>, <b>Phiếu thi công</b> và <b>Biên bản điện tử</b>: xem từng thứ ở bước Hậu kỳ.';
  const DONE_TOOL = 'Kiểm tra lại đơn bằng tool Tao_DH: tab <b>Xem đơn hàng</b> tra theo mã đơn (chỉ xem được đơn do tool tạo).';
  (window.GD_GUIDES = window.GD_GUIDES || {})['dkol-fptvn'] = Object.assign({ node: 'ch-dkol', tab: 'Web FPT.vn' }, {
    title: 'Lên đơn DKOL trên FPT.vn',
    // Ví dụ đơn (hiện dưới sơ đồ): theo 2 đơn thật 09/12/2026 cùng chính sách, cùng gói; khác PTTT
    example: {
      title: 'Ví dụ: khách mua Gói Giga trả trước 3 tháng trên web FPT.vn',
      cap: 'Đọc từ trái sang phải: có chính sách thì web mới bán được gói, giá lấy từ chính sách, khách trả bao nhiêu, mua xong hệ thống sinh ra những gì. Bấm 1 dòng để mở bước tương ứng.',
      cards: [
        { k: 'Có chính sách', q: 'Khách này có được mua không?', node: 'policy',
          rows: [['Mã chính sách', '<code>INT.26120059</code>'], ['Loại', 'Giá nền dịch vụ Internet'], ['Khách hàng', 'Cá nhân'], ['Kênh bán', 'DKOL'],
            ['Khu vực', 'Hồ Chí Minh · Phường Phú Thuận'], ['Hiệu lực', '03/12/2026 → 01/01/2027']],
          foot: 'Thỏa đủ khách hàng, kênh, địa chỉ thì web mới hiện gói. Sai 1 điều kiện là không mua được.' },
        { k: 'Mua được gói, giá bao nhiêu', q: 'Chính sách cho bán gói nào, giá nào?', node: 'ch-dkol',
          rows: [['Giga 1 tháng (trả sau)', '235.000đ'], ['Giga trả trước 3 tháng', '675.000đ', null, 'pick'], ['Giga trả trước 6 tháng', '1.350.000đ'],
            ['Giga trả trước 13 tháng', '2.700.000đ'], ['Phí hòa mạng', '299.000đ']],
          foot: 'Giá trên web khớp đúng bảng Dịch vụ của chính sách. Khách chọn trả trước 3 tháng.' },
        { k: 'Khách trả', q: 'Tổng tiền và cách trả?', at: 'Thanh toán',
          rows: [['Gói Giga 3 tháng', '675.000đ'], ['Phí lắp đặt', '299.000đ'], ['Tổng thanh toán', '974.000đ', null, 'sum'], ['Trong đó VAT', '88.546đ']],
          by: {
            online: { rows: [['Gói Giga 3 tháng', '675.000đ'], ['Phí lắp đặt', '299.000đ'], ['Tổng thanh toán', '974.000đ', null, 'sum'], ['Trong đó VAT', '88.546đ'], ['Cách trả', 'Quét QR ZaloPay, trả ngay']] },
            cod: { rows: [['Gói Giga 3 tháng', '675.000đ'], ['Phí lắp đặt', '299.000đ'], ['Tổng thanh toán', '974.000đ', null, 'sum'], ['Trong đó VAT', '88.546đ'], ['Cách trả', 'COD, trả khi lắp đặt']] } } },
        { k: 'Mua xong có gì', q: 'Hệ thống sinh ra những gì?', node: 'order',
          by: {
            online: {
              rows: [['Đơn hàng', '<code>0000OY60POV4</code>', 'order'], ['Hợp đồng', '<code>SGABP6787</code>', 'contract'],
                ['Khoản thu', '974.000đ · <b>Đã thanh toán</b>', 'receipt'], ['Phiếu thi công', 'Triển khai mới', 'deploy'],
                ['Biên bản điện tử', 'Cần ký (VNeID)', 'minutes'], ['Hóa đơn dịch vụ', 'Xuất ngay sau 18:00, trước đó chờ đợt 12:05 / 18:05', 'invoice']],
              foot: 'Trả online nên khoản thu Đã thanh toán ngay, đủ điều kiện xuất hóa đơn dịch vụ. Hóa đơn thiết bị chỉ xuất khi phiếu thi công hoàn tất.' },
            cod: {
              rows: [['Đơn hàng', '<code>0000OY48NSTC</code>', 'order'], ['Hợp đồng', '<code>SGABP6786</code>', 'contract'],
                ['Khoản thu', '974.000đ · <b>Chưa thanh toán</b>', 'receipt'], ['Phiếu thi công', 'Triển khai mới · Chưa phân công', 'deploy'],
                ['Biên bản điện tử', 'Cần ký (VNeID)', 'minutes'], ['Hóa đơn dịch vụ', 'Chưa xuất, chờ khách trả tiền']],
              foot: 'COD chưa thu tiền nên chưa có hóa đơn. Khách trả xong thì khoản thu chuyển Đã thanh toán, lúc đó mới xuất hóa đơn dịch vụ.' } } }
      ]
    },
    modes: [
      { id: 'online', t: 'ZaloPay (QR)', desc: 'Khách quét mã QR ZaloPay để trả tiền ngay khi lên đơn (PTTT online khác: thẻ tín dụng, ATM qua cổng Foxpay; VietQR, ví… đi tương tự).' },
      { id: 'cod', t: 'COD (Thanh toán tại nhà)', desc: 'Chưa thu tiền khi lên đơn, bỏ qua bước thanh toán online. Ảnh hậu kỳ chụp theo đơn COD.' }
    ],
    steps: [
      { phase: 'Chuẩn bị', t: 'Kiểm tra chính sách trên BP', src: 'real', who: 'qc',
        hit: ['policy'], rel: ['ch-dkol'],
        goal: 'Web chỉ bán được gói khi có chính sách thỏa khách hàng, kênh và địa chỉ; giá, dịch vụ, thiết bị, PTTT trên web đều load từ chính sách này.',
        screen: [{ n: 'BP › CS giá › Chính sách giá nền - dịch vụ (tìm theo Số QĐ / Mã CS)', url: 'http://bp-stag.fpt.net/Home' }],
        shots: [{ img: DIR + '01a-chinh-sach-thong-tin-chung.jpg', w: 1920, h: 1240, cap: 'Ảnh chụp trên BP staging ngày 09/12/2026, chính sách INT.26120059 "Only-test FCP - 03/12", phần Thông tin chung (đã mở hết các danh sách).', marks: [
          [395, 214, 702, 242, '① Mã CS', '', 't'],
          [727, 244, 925, 388, '② Cá nhân', '', 't'],
          [946, 244, 1146, 640, '③ Có Đối tượng khác', '', 't'],
          [1166, 244, 1366, 456, '④ Kênh bán hàng có DKOL', '', 'r'],
          [727, 688, 1146, 1202, '⑤ Đơn vị bán hàng có ĐKOL (ĐKOL)', '', 'l'],
          [1166, 688, 1366, 1221, '⑥ PT Thanh toán có Thanh toán khi triển khai', '', 'r']] },
          { img: DIR + '01b-chinh-sach-khu-vuc-dich-vu.jpg', w: 1920, h: 1410, cap: 'Cùng chính sách, phần Phạm vi áp dụng (Khu vực), Dịch vụ, Thiết bị.', marks: [
          [244, 566, 1888, 592, '⑦ Khu vực: Hồ Chí Minh · HCM_16 · Phường Phú Thuận', '', 'in'],
          [244, 970, 1888, 995, '⑧ Dịch vụ: Giga 1 tháng, Tiền dịch vụ 235.000, Phí hòa mạng 299.000', 'green', 'in'],
          [244, 1120, 1888, 1385, '⑨ Thiết bị đi kèm (Trang bị 0đ)', 'dash', 'in']] }],
        act: ['Mở BP › CS giá, tìm mã chính sách (hoặc tra theo dịch vụ, kênh).', 'Đối chiếu từng điều kiện với khách hàng và địa chỉ sẽ nhập trên web.'],
        qc: ['Chính sách <b>thỏa</b> khi: Loại khách hàng Cá nhân (Gia đình) · Đối tượng KH có <b>Đối tượng khác</b> · Kênh bán hàng có <b>DKOL</b> · Đơn vị bán hàng có <b>ĐKOL</b> · Khu vực có <b>Hồ Chí Minh, Phường Phú Thuận</b>.',
          'Bảng Dịch vụ: dòng Giga 1 tháng có Tiền dịch vụ <b>235.000</b>, khớp giá cước ở màn Chi tiết gói và Thông tin đăng ký.',
          'Các dòng còn lại (3 / 6 / 13 tháng), phí hòa mạng, thiết bị và PT Thanh toán sẽ hiện ở màn Thanh toán.'],
        data: [['Mã chính sách', 'INT.26120059'], ['Loại', 'Chính sách giá nền - dịch vụ · Only · Internet'], ['Hiệu lực', '03/12/2026 → 01/01/2027'], ['Giá Giga', '1T 235.000 · 3T 675.000 · 6T 1.350.000 · 13T 2.700.000'], ['Phí hòa mạng', '299.000']] },
      { phase: 'Lên đơn trên web FPT.vn', t: 'Mở trang chi tiết gói', src: 'real',
        hit: ['ch-dkol'],
        screen: [{ n: 'Chi tiết gói (Gói Giga)', url: STG + '/internet/goi-giga', link: 1 }],
        shots: [{ img: DIR + '02-chi-tiet-goi.jpg', w: 1920, h: 993, cap: 'Ảnh chụp trên staging ngày 09/12/2026, trang Gói Giga ecp.', marks: [
          [233, 477, 941, 621, 'Giá cước 235.000đ/tháng', 'green', 'r'],
          [1515, 913, 1657, 960, 'Đăng ký ngay → màn Thông tin đăng ký', '', 't']] }],
        act: ['Mở link trang gói trên staging. Không cần đăng nhập.', 'Xem khối giá cước của gói, rồi bấm <b>Đăng ký ngay</b>.'],
        out: ['Web chuyển sang <code>/checkout/register/goi-giga?salechannelcode=fptvn…</code>, tạo phiên checkout và mở màn <b>Thông tin đăng ký</b>.', 'Đơn lên từ FPT.vn thuộc kênh <b>DKOL</b> (SaleChannelID 4), nguồn web <code>fptvn</code>.'],
        data: [['Link gói', 'goi-giga'], ['Mã kênh trên link', 'salechannelcode=fptvn'], ['Phiên checkout', 'hết hạn sau 20 phút']] },
      { phase: 'Lên đơn trên web FPT.vn', t: 'Thông tin đăng ký', src: 'real',
        hit: ['ch-dkol'], rel: ['policy'],
        screen: [{ n: 'Bước 1/3 · Thông tin đăng ký', url: STG + '/checkout/<checkout_id>/register' }],
        shots: [{ img: DIR + '03-thong-tin-dang-ky.jpg', w: 1920, h: 993, cap: 'Ảnh chụp trên staging ngày 09/12/2026, form đã điền.', marks: [
          [289, 338, 1007, 384, '① Họ tên, SĐT', '', 't'],
          [289, 564, 1007, 610, '② Tỉnh, Phường/Xã: phải thuộc Khu vực của chính sách', '', 't'],
          [289, 666, 640, 712, '③ Tên đường', '', 'r'],
          [289, 816, 1007, 862, '④ Số nhà', '', 't'],
          [1127, 230, 1633, 450, 'Thông tin vừa nhập', '', 'in'],
          [1127, 476, 1633, 660, 'Gói Giga - 1 tháng 235.000đ theo chính sách', 'green', 'in'],
          [1127, 737, 1633, 785, 'Bấm Tiếp tục → màn Thanh toán', '', 'b']] }],
        act: ['Nhập <b>Họ tên</b>, <b>Số điện thoại</b>.', 'Chọn <b>Tỉnh/Thành → Phường/Xã → Tên đường</b>.', 'Chọn <b>Nhà riêng</b> (nhập Số nhà) hoặc <b>Chung cư</b> (Tên chung cư, Tòa nhà, Tầng, Phòng).', 'Ghi chú (không bắt buộc), rồi bấm <b>Tiếp tục</b>.'],
        qc: ['Thông tin đơn hàng bên phải: "Gói Giga - 1 tháng 235.000đ" load theo chính sách.',
          'Họ tên, SĐT, địa chỉ nhập ở đây là nguồn của <b>Bên sử dụng dịch vụ</b> trong BBĐT và <b>Thông tin khách hàng</b> trên đơn (SPF).'],
        out: ['Hệ thống lưu địa chỉ, khách hàng và <b>kiểm tra chính sách bán gói tại địa chỉ</b>.', 'Có chính sách: sang màn Thanh toán, giá và PTTT theo địa chỉ vừa chọn.'],
        data: [['Họ tên', 'QC TEST'], ['Số điện thoại', 'SĐT nhận SMS của QC'], ['Địa chỉ', '22 Huỳnh Tấn Phát, Phường Phú Thuận, Hồ Chí Minh'], ['Loại nhà', 'Nhà riêng']],
        warn: ['Địa chỉ không có chính sách: web vẫn báo "Đăng ký thành công" (<code>/checkout/&lt;id&gt;/finish</code>) nhưng <b>không có đơn</b>, chỉ ghi nhận khách tiềm năng.', 'Gói Combo có FPT Play: SĐT đã có tài khoản FPT Play bị chặn, đổi SĐT khác.'] },
      { phase: 'Lên đơn trên web FPT.vn', t: 'Thanh toán: chọn gói, bổ sung, PTTT', src: 'real', pick: true,
        hit: ['policy'], rel: ['ch-dkol'],
        screen: [{ n: 'Bước 2/3 · Thanh toán', url: STG + '/checkout/<checkout_id>/payment' }],
        qc: PAY_QC,
        by: {
          online: {
            shots: [payShot([[297, 1605, 1013, 1653, 'Xem thêm → chọn ZaloPay', 'green', 'r'],
              [297, 1443, 1013, 1500, 'Thanh toán tại nhà (ảnh đang chọn, dùng cho COD)', 'dash', 'r']])],
            act: [PAY_PICK, PAY_ADD, PAY_CODE, '<b>Phương thức thanh toán</b>: bấm <b>Xem thêm</b> rồi chọn <b>ZaloPay</b>.', PAY_GO],
            out: [PAY_RECALC, 'Bấm Thanh toán: hệ thống chốt đơn, trả về <b>mã đơn hàng</b> và mở màn <b>Quét mã QR để thanh toán</b>.'],
            data: [['Gói', 'Gói Giga - 3 tháng · 675.000đ'], ['Phí lắp đặt', '299.000đ'], ['Cần thanh toán', '974.000đ'], ['PTTT', 'ZaloPay (QR)']],
            warn: ['Staging 09/12/2026: chọn Thẻ tín dụng thì cổng Foxpay trả "503 Service Unavailable", nên demo dùng ZaloPay.'] },
          cod: {
            shots: [payShot([[297, 1443, 1013, 1500, 'Chọn Thanh toán tại nhà (COD)', 'green', 'r'],
              [297, 1265, 1013, 1322, 'PTTT online: Thẻ tín dụng, ATM, Chuyển khoản, Xem thêm', 'dash', 'r']])],
            act: [PAY_PICK, '<b>Dịch vụ, thiết bị bổ sung</b>: không tick, tick vào thì mất PTTT Thanh toán tại nhà.', PAY_CODE, '<b>Phương thức thanh toán</b>: chọn <b>Thanh toán tại nhà</b>.', PAY_GO],
            out: [PAY_RECALC, 'Bấm Thanh toán: hệ thống chốt đơn, trả về <b>mã đơn hàng</b> và vào thẳng màn Hoàn tất đơn hàng.'],
            data: [['Gói', 'Gói Giga - 3 tháng · 675.000đ'], ['Phí lắp đặt', '299.000đ'], ['Cần thanh toán', '974.000đ'], ['Mã PTTT', 'COD']],
            warn: ['Tick thêm dịch vụ bổ sung thì mất PTTT "Thanh toán tại nhà".'] }
        } },
      { phase: 'Lên đơn trên web FPT.vn', t: 'Quét mã QR ZaloPay để thanh toán', src: 'real', only: 'online',
        hit: ['ch-dkol', 'order'],
        badge: { order: ['Mã đơn 0000OY60POV4 · chờ TT'] },
        screen: [{ n: 'Quét mã QR để thanh toán', url: STG + '/checkout/<mã đơn>/qrpayment' }],
        shots: [{ img: DIR + '04b-qr-zalopay.jpg', w: 1920, h: 993, cap: 'Ảnh chụp trên staging ngày 09/12/2026, đơn 0000OY60POV4.', marks: [
          [470, 370, 825, 725, 'Mở app ZaloPay quét mã QR (hết hạn sau 14 phút)', 'green', 'in'],
          [471, 795, 824, 843, 'Hoặc tải mã QR về', 'dash', 'r'],
          [471, 961, 824, 993, 'Trả xong bấm "Tôi đã hoàn tất thanh toán trên App"', '', 't'],
          [1127, 287, 1633, 338, 'Đơn đã có mã', '', 'b'],
          [1143, 890, 1617, 950, 'Số tiền cần trả 974.000đ', '', 't']] }],
        act: ['Mở app ZaloPay, quét mã QR trên màn hình và xác nhận trả <b>974.000đ</b>.', 'Trả xong bấm <b>Tôi đã hoàn tất thanh toán trên App</b>.'],
        out: ['Thanh toán thành công thì web chuyển sang màn Hoàn tất đơn hàng với nhãn <b>Thanh toán thành công</b>.'],
        data: [['Mã đơn', '0000OY60POV4'], ['Ví', 'ZaloPay'], ['Số tiền', '974.000đ']],
        warn: ['Mã QR có thời hạn; hết hạn thì quay lại màn Thanh toán để tạo lại.'] },
      { phase: 'Lên đơn trên web FPT.vn', t: 'Hoàn tất đơn: sinh cùng lúc hợp đồng, khoản thu, phiếu, BBĐT', src: 'real',
        hit: ['order', 'contract', 'receipt', 'deploy', 'minutes'],
        screen: [{ n: 'Bước 3/3 · Hoàn tất đơn hàng', url: STG + '/checkout/<mã đơn>/completed' }],
        act: ['Ghi lại mã đơn, xem trạng thái và tổng tiền.', 'Bấm <b>Xác nhận hợp đồng</b> để mở BBĐT (xem tab BBĐT ở bước Hậu kỳ) hoặc bấm Đóng.'],
        by: {
          online: {
            rel: ['invoice'],
            badge: { order: ['Mã đơn 0000OY60POV4'], contract: ['Số HĐ SGABP6787'], receipt: ['974.000đ · Đã TT'], deploy: ['PTC Triển khai mới'], minutes: ['BBĐT cần ký'], invoice: ['DV: ngay / đợt 12:05, 18:05'] },
            shots: [doneShot('05b-hoan-tat-zalopay.jpg', 'Ảnh chụp trên staging ngày 09/12/2026, đơn ZaloPay 0000OY60POV4.', 'ZaloPay: Thanh toán thành công', [562, 374, 748, 413])],
            out: [DONE_GEN, 'Khoản thu bằng tổng đơn, <b>Đã thanh toán</b>, tiền nhập cọc.', 'Hóa đơn <b>dịch vụ</b>: trả tiền sau 18:00 thì xuất ngay (realtime); trước giờ chốt thì chờ worker đợt <b>12:05</b> hoặc <b>18:05</b>.', 'Hóa đơn <b>thiết bị</b>: chỉ xuất khi giao hàng hoàn tất.'],
            data: [['Mã đơn hàng', '0000OY60POV4 (12 ký tự)'], ['Số hợp đồng', 'SGABP6787'], ['Trạng thái', 'Thanh toán thành công'], ['Tổng thanh toán', '974.000đ']],
            warn: [DONE_TOOL, 'Đơn phải hợp lệ (đơn, hợp đồng, đủ thông tin) mới xuất hóa đơn.'] },
          cod: {
            badge: { order: ['Mã đơn 0000OY48NSTC'], contract: ['Số HĐ SGABP6786'], receipt: ['974.000đ · Chưa TT'], deploy: ['PTC Chưa phân công'], minutes: ['BBĐT cần ký'] },
            shots: [doneShot('05-hoan-tat.jpg', CAP, 'COD: Chưa thanh toán', [585, 374, 725, 413])],
            out: [DONE_GEN, 'Khoản thu bằng tổng đơn, <b>Chưa thanh toán</b> nên chưa xuất hóa đơn dịch vụ.'],
            data: [['Mã đơn hàng', '0000OY48NSTC (12 ký tự)'], ['Số hợp đồng', 'SGABP6786'], ['Khoản thu', '974.000đ'], ['Phiếu', 'TK.SGABP6786.2612090941 · Triển khai mới']],
            warn: [DONE_TOOL] }
        } },
      { phase: 'Hậu kỳ', t: 'Hậu kỳ: kiểm tra đơn hàng, hợp đồng, khoản thu, phiếu thi công, BBĐT', src: 'real', who: 'qc',
        goal: 'Sau khi có đơn, QC mở từng nơi để kiểm tra dữ liệu sinh ra đúng chính sách và đúng thông tin đã nhập, rồi làm tiếp các việc hậu kỳ (hoàn tất phiếu, ký BBĐT, thu tiền).',
        tabs: [
          { tab: 'Đơn hàng', hit: ['order'], rel: ['policy'],
            screen: [{ n: 'SPF Web admin › Order › tìm mã đơn › Chi tiết đơn hàng', url: SPF, link: 1 }],
            shots: [
              { img: DIR + '07-don-hang-thong-tin-chung.jpg', w: 1920, h: 993, cap: 'Ảnh chụp trên SPF Web admin staging ngày 09/12/2026, tab Thông tin chung.', marks: [
                [546, 74, 1114, 104, 'HiFPT đã xác nhận · Chưa thanh toán · Chưa ký', '', 'r'],
                [293, 236, 520, 278, 'Mã đơn · Số HĐ · Tổng 974.000', '', 't'],
                [293, 508, 520, 550, '', '', 'r'],
                [293, 563, 520, 605, '', '', 'r'],
                [564, 278, 1205, 652, 'Thông tin KH = nhập ở màn Thông tin đăng ký', 'green', 'in'],
                [1220, 350, 1862, 375, 'Thanh toán khi triển khai = COD', '', 't'],
                [1220, 418, 1862, 445, 'Chưa thanh toán', '', 'b'],
                [564, 692, 1205, 792, 'Cá nhân · Gia đình · Đối tượng khác: khớp chính sách', '', 'r'],
                [564, 798, 1205, 826, 'SaleChannel DKOL', '', 'r']] },
              { img: DIR + '08-don-hang-thong-tin-dich-vu.jpg', w: 1920, h: 993, cap: 'Ảnh chụp trên SPF Web admin staging ngày 09/12/2026, tab Thông tin dịch vụ.', marks: [
                [564, 312, 1862, 382, 'Dịch vụ: Giga trả trước 3 tháng + PLĐ Net; PromotionName = CL giá của chính sách', 'green', 'b'],
                [564, 503, 1862, 573, 'Sản phẩm: 2 thiết bị đi kèm theo chính sách', '', 'b']] }],
            act: ['Đăng nhập SPF Web admin, tìm đơn theo mã đơn hoặc số hợp đồng, mở <b>Chi tiết đơn hàng</b>.', 'Xem tab <b>Thông tin chung</b> rồi tab <b>Thông tin dịch vụ</b>.'],
            qc: ['Thông tin khách hàng (FullName, PhoneSMS, FullAddressMain) là thông tin nhập ở màn Thông tin đăng ký.',
              'CusType Cá nhân, CusTypeL2 Gia đình, ObjectType Đối tượng khác, SaleChannel DKOL: khớp điều kiện của chính sách.',
              'PaymentType "Thanh toán khi triển khai" (đơn COD), StatusOrder Chưa thanh toán.',
              'Thông tin dịch vụ: Giga Prepaid 3, PromotionName "Tra truoc 3T 675k/3T, 299k PHM" theo CL giá; 2 thiết bị Internet Hub AX1800C, Access Point AC1200T.'],
            data: [['Mã đơn', '0000OY48NSTC'], ['Loại đơn', 'Bán mới'], ['Tạo bởi', 'HCM.ECOM.fptvn'], ['Loại kí biên bản', 'Các dịch vụ billing cần ký BBĐT']],
            by: { online: { warn: ['Ảnh là đơn COD. Đơn ZaloPay 0000OY60POV4 (ORDERID 3684694, HĐ SGABP6787): trạng thái <b>Đã thanh toán</b>, PaymentType <b>Foxpay</b>, cùng chính sách 28785.'] } } },
          { tab: 'Hợp đồng', hit: ['contract'],
            screen: [{ n: 'Inside › Quản lý Hợp đồng › Tình trạng (tra số HĐ)', url: 'http://inside.fpt.net/default.asp' }],
            shots: [{ img: DIR + '11-hop-dong.jpg', w: 1920, h: 993, cap: 'Ảnh chụp trên Inside ngày 09/12/2026, hợp đồng SGABP6786 (SĐT hệ thống tự che).', marks: [
              [409, 150, 585, 178, 'Số HĐ SGABP6786', '', 'r'],
              [409, 282, 720, 310, 'Tình trạng Bình thường', '', 'r'],
              [409, 378, 995, 406, 'Gói tính cước Giga', '', 'b'],
              [414, 902, 1015, 930, 'Khuyến mãi = CL giá trả trước 3 tháng của chính sách', 'green', 't'],
              [1270, 581, 1856, 609, 'Địa chỉ lắp đặt = màn đăng ký', '', 'b']] }],
            act: ['Mở Inside › Quản lý Hợp đồng › <b>Tình trạng</b>, nhập số hợp đồng.'],
            qc: ['Số HĐ trùng số HĐ trên đơn; tình trạng Bình thường; gói tính cước Giga.', 'Khuyến mãi "Tra truoc 3T 675k/3T, 299k PHM" ngày tạo đơn; địa chỉ lắp đặt đúng địa chỉ nhập trên web.'],
            data: [['Số HĐ', 'SGABP6786'], ['Tên truy nhập', 'Sgfdl-260508-6786'], ['Khách hàng của', 'HCM_16']],
            by: { online: {
              shots: [{ img: DIR + '11b-hop-dong-zalopay.jpg', w: 1920, h: 993, cap: 'Ảnh chụp ngày 09/12/2026, đơn ZaloPay 0000OY60POV4 · HĐ SGABP6787 (SĐT hệ thống tự che).', marks: [
                [409, 269, 585, 297, 'Số HĐ SGABP6787', '', 'r'],
                [409, 401, 720, 429, 'Tình trạng Bình thường', '', 'r'],
                [409, 498, 995, 526, 'Gói tính cước Giga', '', 'b'],
                [1270, 204, 1856, 265, 'Cá nhân · Gia đình · Đối tượng khác: khớp chính sách', 'green', 'b'],
                [1270, 701, 1856, 729, 'Địa chỉ lắp đặt = màn đăng ký', '', 'b']] }],
              qc: ['Số HĐ trùng số HĐ trên đơn; tình trạng Bình thường; gói tính cước Giga.', 'Loại hình Cá nhân / Gia đình, đối tượng Đối tượng khác; địa chỉ lắp đặt đúng phường nhập trên web.'],
              data: [['Số HĐ', 'SGABP6787'], ['Tên truy nhập', 'Sgfdl-260508-6787'], ['Ngày HĐ', '09/12/2026']] } } },
          { tab: 'Khoản thu', hit: ['receipt'], rel: ['invoice', 'postproc'],
            screen: [{ n: 'Inside › Foxpay › Thanh toán online › Đối soát khoản thu online', url: 'http://inside.fpt.net/default.asp' }, { n: 'Thanh toán khoản thu (COD)', url: STG + '/pay', link: 1 }],
            shots: [{ img: DIR + '09-khoan-thu.jpg', w: 1920, h: 993, cap: 'Ảnh chụp trên Inside ngày 09/12/2026, báo cáo đối soát khoản thu online.', marks: [
              [901, 342, 1201, 376, 'Tìm theo Số hợp đồng', '', 'r'],
              [154, 537, 1918, 566, 'Khoản thu: 885.454 + VAT 88.546 = 974.000', 'green', 'b'],
              [1553, 537, 1692, 566, 'COD: Chưa thanh toán', '', 't']] }],
            act: ['Mở báo cáo đối soát khoản thu online, chọn ngày phát hành, tìm theo <b>Số hợp đồng</b> → Xem báo cáo.', 'Đơn COD: thanh toán khoản thu ở staging.fpt.vn/pay, App HiFPT › Thanh toán › Trả hộ ngay, hoặc SPF › Receipt › Thanh toán online.'],
            qc: ['Tổng tiền khoản thu = tổng đơn 974.000.', 'Tình trạng: COD <b>Chưa thanh toán</b> lúc vừa tạo đơn; đơn trả online (ZaloPay) là <b>Đã thanh toán</b>.'],
            out: ['Khoản thu Đã thanh toán → nhập cọc → xuất hóa đơn <b>dịch vụ</b> (sau 18:00 xuất ngay, trước giờ chốt chờ đợt 12:05 / 18:05).', 'Có cọc → gạch nợ; dịch vụ trả trước → add tiền trả trước; phát hành xong → phân bổ doanh thu.'],
            data: [['Số khoản thu', 'SG2608686653'], ['Người tạo', 'Sale Platform']],
            by: { online: {
              shots: [{ img: DIR + '09b-khoan-thu-zalopay.jpg', w: 1920, h: 993, cap: 'Ảnh chụp ngày 09/12/2026, đơn ZaloPay 0000OY60POV4 · HĐ SGABP6787, báo cáo đối soát khoản thu online.', marks: [
                [901, 342, 1201, 376, 'Tìm theo Số hợp đồng', '', 'r'],
                [154, 537, 1918, 585, 'Khoản thu: 885.454 + VAT 88.546 = 974.000', 'green', 'b'],
                [1553, 537, 1692, 585, 'ZaloPay: Đã thanh toán', '', 't']] }],
              act: ['Mở báo cáo đối soát khoản thu online, chọn ngày phát hành, tìm theo <b>Số hợp đồng</b> → Xem báo cáo.'],
              qc: ['Tổng tiền khoản thu = tổng đơn 974.000.', 'Đơn trả ZaloPay: khoản thu <b>Đã thanh toán</b> ngay khi tạo đơn, không cần thu tiền thêm.'],
              data: [['Số khoản thu', 'SG26P8990987'], ['Người tạo', 'Sale Platform']] } } },
          { tab: 'Phiếu thi công', hit: ['deploy'], rel: ['invoice'],
            screen: [{ n: 'Partner portal › Thông tin triển khai (TKBT)', url: 'http://partner-stag.fpt.net/tkbt/' }, { n: 'SPF Web admin › Chi tiết đơn › PTC', url: SPF, link: 1 }],
            shots: [{ img: DIR + '10-phieu-thi-cong.jpg', w: 1920, h: 2183, cap: 'Ảnh chụp trên partner portal staging ngày 09/12/2026, phiếu TK.SGABP6786.2612090941.', marks: [
              [13, 502, 306, 705, 'Phiếu thi công: Triển khai mới', '', 'b'],
              [516, 453, 630, 472, 'Chưa phân công', '', 'r'],
              [1042, 318, 1114, 334, 'BBĐT cần kí', '', 't'],
              [347, 897, 1890, 998, 'Đơn, gói Giga 3T + PLĐ Net, kênh bán ĐKOL', '', 't'],
              [347, 1153, 1890, 1226, 'Vật tư triển khai: Mã chính sách INT.26120059', 'green', 'b'],
              [1262, 1607, 1903, 2050, 'Khoản thu: 675.000 + 299.000, Chưa thanh toán', '', 'l']] }],
            act: ['Mở phiếu thi công từ SPF › chi tiết đơn › <b>PTC</b> hoặc partner portal.', 'Hoàn tất phiếu: SPF › PTC › <b>Hoàn tất PTC</b> (hoặc Inside + partner portal bypass).'],
            qc: ['Thông tin dịch vụ: đúng mã đơn, gói Giga 3T + PLĐ Net, kênh bán ĐKOL.', 'Vật tư triển khai mang <b>mã chính sách INT.26120059</b> (đúng chính sách ở bước 1).', 'Khung Khoản thu: trả trước Internet 675.000 + phí lắp đặt 299.000, tình trạng giống khoản thu.'],
            out: ['Phiếu hoàn tất → xuất hóa đơn <b>thiết bị</b>.'],
            warn: ['Phiếu có thể báo cảnh báo trùng hợp đồng khi địa chỉ test đã dùng cho đơn khác.'],
            by: { online: {
              shots: [{ img: DIR + '10b-phieu-thi-cong-zalopay.jpg', w: 1920, h: 2077, cap: 'Ảnh chụp ngày 09/12/2026, đơn ZaloPay 0000OY60POV4 · HĐ SGABP6787, phiếu TK.SGABP6787.2612091033.', marks: [
                [12, 500, 306, 704, 'Phiếu thi công: Triển khai mới', '', 'b'],
                [514, 376, 630, 398, 'Chưa phân công', '', 'r'],
                [1040, 240, 1114, 260, 'BBĐT cần kí', '', 't'],
                [346, 820, 1902, 910, 'Đơn 0000OY60POV4, gói Giga 3T + PLĐ Net, kênh bán ĐKOL', '', 't'],
                [346, 1040, 1902, 1150, 'Vật tư triển khai: Mã chính sách INT.26120059', 'green', 'b'],
                [1260, 1490, 1905, 2025, 'Đã trả online: Không có khoản thu cần thu', '', 'l']] }],
              qc: ['Thông tin dịch vụ: đúng mã đơn, gói Giga 3T + PLĐ Net, kênh bán ĐKOL.', 'Vật tư triển khai mang <b>mã chính sách INT.26120059</b> (đúng chính sách ở bước 1).', 'Khung Khoản thu: <b>Không có khoản thu</b> vì khách đã trả bằng ZaloPay (đơn COD thì hiện khoản phải thu).'],
              warn: [] } } },
          { tab: 'BBĐT', hit: ['minutes'],
            screen: [{ n: 'Hi FPT › Hợp đồng/Phụ lục › Xác nhận HĐ/PLHĐ (mở từ nút Xác nhận hợp đồng)', url: 'https://staging-hi.fpt.vn/support/hop-dong-dien-tu' }],
            shots: [
              { img: DIR + '06-bbdt.jpg', w: 1920, h: 993, cap: 'Ảnh chụp trên Hi FPT staging ngày 09/12/2026, màn Xác nhận HĐ/PLHĐ.', marks: [
                [953, 155, 1600, 203, 'Tab Xác nhận HĐ/PLHĐ', '', 'b'],
                [488, 340, 898, 371, 'Số HĐ', '', 'l'],
                [463, 515, 1502, 790, 'Bên A = thông tin nhập ở màn Thông tin đăng ký', 'green', 'r'],
                [1169, 907, 1585, 961, 'Ký bằng Xác thực với VNeID', '', 't']] },
              { img: DIR + '06b-bbdt-trang-1-3.jpg', w: 1040, h: 4322, cap: 'Trang 1–3 của hợp đồng (bỏ danh mục kênh truyền hình và điều khoản chung).', marks: [
                [140, 262, 958, 488, 'Bên sử dụng dịch vụ (Bên A)', 'green', 'in'],
                [185, 1534, 600, 1564, 'Gói Giga-3T', '', 'r'],
                [140, 2204, 960, 2400, 'Giá dịch vụ 974.000, chi phí lắp đặt 299.000', '', 'in']] }],
            act: ['Ở màn Hoàn tất bấm <b>Xác nhận hợp đồng</b> (hoặc SPF › Thông tin khác › Ký BBĐT, App HiFPT › Tài khoản › Hợp đồng/Phụ lục).', 'Đọc hợp đồng, bấm <b>Xác thực với VNeID</b> để ký.'],
            qc: ['Thông tin Bên sử dụng dịch vụ (họ tên, SĐT, địa chỉ lắp đặt) là thông tin nhập ở màn Thông tin đăng ký.', 'HĐ số trùng số hợp đồng; gói Giga-3T; Tổng giá dịch vụ 974.000, chi phí lắp đặt 299.000.'],
            data: [['HĐ số', 'SGABP6786/FTEL-DVVT'], ['Cách ký', 'Xác thực với VNeID']] }
        ] }
    ]
  });
})();
