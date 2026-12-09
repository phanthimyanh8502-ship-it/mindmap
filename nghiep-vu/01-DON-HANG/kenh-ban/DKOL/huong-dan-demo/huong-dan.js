/* Hướng dẫn demo lên đơn · kênh DKOL (web FPT.vn)
   Được mindmap-don-hang-lite.html nạp bằng <script src>. Cách làm cho kênh khác: xem CLAUDE.md mục "Hướng dẫn demo lên đơn".
   Cấu trúc 1 bước: phase · t · src (real | doc | guess) · hit / rel (mã ô trên sơ đồ) · badge { mã ô: [chữ, 'guess' | 'temp'?] }
     screen [{ n, url, link }] · shots [{ img, w, h, cap, marks: [[x1, y1, x2, y2, chữ, 'dash'?]] }] (toạ độ theo pixel ảnh gốc)
     act · out · data [[trường, giá trị]] · warn · guess · note (khung nổi bật trên ảnh)
     Phương án: modes (đầu tiên = mặc định) · only · by { phương án: ghi đè } · pick (bước có nút chọn)
   Nguồn: data_tool/Tao_DH (README, CLAUDE.md, khao-sat/) · DKOL.md · 00-CHUNG.md · QC xác nhận 02/12/2026
   PTTT demo mặc định: Thẻ tín dụng (VISA test, 00-CHUNG.md §4.5) — QC yêu cầu 08/12/2026. Màn Thanh toán chụp lại 08/12/2026. */
(function () {
  const STG = 'https://staging.fpt.vn';
  const SPF = 'http://saleplatform-stag.fpt.net/web-admin/Account/Login';
  const DIR = 'nghiep-vu/01-DON-HANG/kenh-ban/DKOL/huong-dan-demo/';   // đường dẫn ảnh tính từ file mindmap
  // Phần dùng chung giữa 2 phương án Online / COD
  const PAY_PICK = '<b>Thông tin sản phẩm</b>: chọn Thanh toán trả sau "Gói Giga - 1 tháng" (kèm 1 khuyến mãi camera) hoặc trả trước 3 / 6 / 13 tháng.';
  const PAY_ADD = '<b>Dịch vụ, thiết bị bổ sung</b> (không bắt buộc): Gói Ultra Fast SA, Smart TV…';
  const PAY_CODE = '<b>Mã ưu đãi</b>: hệ thống tự áp; có mã thì nhập rồi bấm Áp dụng.';
  const PAY_GO = 'Kiểm tra khung Thông tin lắp đặt và Thông tin đơn hàng bên phải, bấm <b>Thanh toán</b>.';
  const PAY_RECALC = 'Mỗi lần đổi lựa chọn, giá và danh sách PTTT được tính lại theo chính sách.';
  const PAY_PREPAID = 'Staging (16/10/2026): Gói Giga <b>trả trước</b> từng lỗi "ServiceCode not found" ở mọi PTTT, demo nên chọn trả sau.';
  const VISA = [['Số thẻ', '4000 0000 0000 1091 (VISA test)'], ['Tên chủ thẻ', 'NGUYEN VAN A'], ['Hiệu lực', '12/26'], ['CVV', '111'], ['Mật khẩu 3DS', '1234']];
  const payShot = pttt => ({ img: DIR + '03-thanh-toan.jpg', w: 1585, h: 1880, cap: 'Ảnh chụp trên staging ngày 08/12/2026 (Gói Giga, HCM, đã chọn Thẻ tín dụng).', marks: [
    [120, 228, 870, 548, '① TRẢ SAU: chọn "Gói Giga - 1 tháng" + 1 khuyến mãi camera', 'green', 'in'],
    [120, 565, 870, 882, '② TRẢ TRƯỚC 3 / 6 / 13 tháng (không dùng khi demo)', 'blue dash', 'in'],
    [974, 815, 1480, 880, 'Trả ngay 299.000đ = phí lắp đặt (cước tháng thu sau)', '', 't'],
    ...pttt,
    [974, 895, 1480, 943, 'Bấm Thanh toán', '', 'b']] });
  const doneShot = (cap, status) => ({ img: DIR + '04-hoan-tat-cod.jpg', w: 1600, h: 976, cap, marks: [
    [975, 230, 1480, 283, 'Mã đơn: copy để tìm đơn trên SPF Web admin', '', 'b'],
    [424, 373, 566, 414, status, '', 'r'],
    [975, 795, 1480, 852, 'Tổng tiền = số tiền khoản thu', '', 't'],
    [120, 783, 870, 833, 'Xác nhận hợp đồng: ký online (không bắt buộc)', 'dash', 't'],
    [120, 847, 870, 897, 'Đóng', '', 'r']] });
  const DONE_GEN = 'Đơn được tạo, đồng thời hệ thống sinh <b>Hợp đồng</b>, <b>Khoản thu</b>, <b>Phiếu thi công</b> và <b>Biên bản điện tử</b>.';
  const DONE_SEE = 'Xem tất cả trên SPF Web admin › chi tiết đơn (Receipt, PTC, Thông tin khác › Ký BBĐT); hợp đồng xem thêm ở Inside › Tool Tình trạng.';
  const DONE_TOOL = 'Kiểm tra lại đơn bằng tool Tao_DH: tab <b>Xem đơn hàng</b> tra theo mã đơn (chỉ xem được đơn do tool tạo).';
  const DO_PTC = 'Hoàn tất phiếu: SPF › chi tiết đơn › PTC › <b>Hoàn tất PTC</b> (hoặc Inside + partner portal bypass).';
  const DO_SIGN = 'Ký BBĐT: <b>Xác nhận hợp đồng</b> ở màn Hoàn tất, SPF › Thông tin khác › <b>Ký BBĐT</b>, hoặc App HiFPT › Tài khoản › Hợp đồng/Phụ lục.';
  const AFTER_INV = 'Có cọc → gạch nợ; dịch vụ trả trước → add tiền trả trước; phát hành xong → phân bổ doanh thu.';
  (window.GD_GUIDES = window.GD_GUIDES || {})['dkol-fptvn'] = Object.assign({ node: 'ch-dkol' }, {
    title: 'Lên đơn DKOL trên FPT.vn',
    modes: [
      { id: 'online', t: 'Thẻ tín dụng (VISA)', desc: 'Khách trả tiền ngay khi lên đơn bằng thẻ VISA trên cổng Foxpay (PTTT online khác: ATM, VietQR, ví… đi tương tự).' },
      { id: 'cod', t: 'COD (Thanh toán tại nhà)', desc: 'Chưa thu tiền khi lên đơn, bỏ qua bước cổng thanh toán.' }
    ],
    steps: [
      { phase: 'Lên đơn trên web FPT.vn', t: 'Mở trang chi tiết gói', src: 'real',
        hit: ['ch-dkol'], rel: ['policy'],
        screen: [{ n: 'Chi tiết gói (Gói Giga)', url: STG + '/internet/goi-giga', link: 1 }],
        note: 'Cũng có thể bấm nút <strong>Đăng ký ngay</strong> ở trang chủ / đầu trang gói.',
        shots: [{ img: DIR + '01b-nut-dang-ky.jpg', w: 1568, h: 758, cap: 'Ảnh chụp trên staging ngày 02/12/2026, trang gói Giga.', marks: [
          [1144, 704, 1239, 738, 'Click "Đăng ký ngay" → chuyển sang màn Thông tin đăng ký', '', 'tr']] }],
        act: ['Mở link trang gói trên staging. Không cần đăng nhập.', 'Xem tên gói, giá, rồi bấm <b>Đăng ký ngay</b>.'],
        out: ['Web chuyển sang <code>/checkout/register/goi-giga?salechannelcode=fptvn…</code>, tạo phiên checkout và mở màn <b>Thông tin đăng ký</b>.', 'Đơn lên từ FPT.vn thuộc kênh <b>DKOL</b> (SaleChannelID 4), nguồn web <code>fptvn</code>.'],
        data: [['Link gói', 'goi-giga'], ['Mã kênh trên link', 'salechannelcode=fptvn'], ['Phiên checkout', 'hết hạn sau 20 phút']],
        warn: ['Gói catalog mới (nhãn FCP, vd <code>/internet/PRD_NET_003</code>) đi cùng các màn hình này.'] },
      { phase: 'Lên đơn trên web FPT.vn', t: 'Thông tin đăng ký', src: 'real',
        hit: ['ch-dkol'], rel: ['policy'],
        screen: [{ n: 'Bước 1/3 · Thông tin đăng ký', url: STG + '/checkout/<checkout_id>/register' }],
        shots: [{ img: DIR + '02-thong-tin-dang-ky.jpg', w: 1568, h: 758, cap: 'Ảnh chụp trên staging ngày 02/12/2026 (checkout 0000OPXT8800, chưa điền form).', marks: [
          [340, 197, 830, 253, 'Họ tên, SĐT', '', 'l'],
          [340, 344, 830, 401, 'Tỉnh, Phường/Xã', '', 'l'],
          [340, 412, 582, 467, 'Tên đường', '', 'l'],
          [340, 478, 830, 500, '', '', 'l'],
          [340, 510, 830, 566, 'Số nhà', '', 'l'],
          [340, 577, 830, 683, 'Ghi chú (tuỳ chọn)', 'dash', 'l'],
          [896, 421, 1230, 456, 'Bấm Tiếp tục → màn Thanh toán', '', 'r']] }],
        act: ['Nhập <b>Họ tên</b>, <b>Số điện thoại</b>.', 'Chọn <b>Tỉnh/Thành → Phường/Xã → Tên đường</b>.', 'Chọn <b>Nhà riêng</b> (nhập Số nhà) hoặc <b>Chung cư</b> (Tên chung cư, Tòa nhà, Tầng, Phòng).', 'Ghi chú (không bắt buộc), rồi bấm <b>Tiếp tục</b>.'],
        out: ['Hệ thống lưu địa chỉ, khách hàng và <b>kiểm tra chính sách bán gói tại địa chỉ</b>.', 'Có chính sách: sang màn Thanh toán, giá và PTTT theo địa chỉ vừa chọn.'],
        data: [['Họ tên', 'AUTO-QC Test'], ['Số điện thoại', '0964633310'], ['Địa chỉ', '123, Trương Định, Phường Bến Thành, Hồ Chí Minh'], ['Loại nhà', 'Nhà riêng']],
        warn: ['Địa chỉ không có chính sách: web vẫn báo "Đăng ký thành công" (<code>/checkout/&lt;id&gt;/finish</code>) nhưng <b>không có đơn</b>, chỉ ghi nhận khách tiềm năng.', 'Gói Combo có FPT Play: SĐT đã có tài khoản FPT Play bị chặn, đổi SĐT khác.'],
 },
      { phase: 'Lên đơn trên web FPT.vn', t: 'Thanh toán: chọn gói, bổ sung, PTTT', src: 'real', pick: true,
        hit: ['policy'], rel: ['ch-dkol'],
        screen: [{ n: 'Bước 2/3 · Thanh toán', url: STG + '/checkout/<checkout_id>/payment' }],
        by: {
          online: {
            shots: [payShot([[120, 983, 870, 1160, 'Bổ sung: không bắt buộc', 'gray dash', 'in'],
              [137, 1350, 853, 1406, 'Chọn Thẻ tín dụng (VISA)', 'green', 'in'],
              [137, 1690, 853, 1736, 'PTTT khác: Thẻ ATM, Chuyển khoản, Xem thêm (ZaloPay, MoMo, VietQR…)', 'dash', 'b']])],
            act: [PAY_PICK, PAY_ADD, PAY_CODE, '<b>Phương thức thanh toán</b>: chọn <b>Thẻ tín dụng</b> (VISA).', PAY_GO],
            out: [PAY_RECALC, 'Bấm Thanh toán: hệ thống chốt đơn, trả về <b>mã đơn hàng</b> và chuyển sang cổng thẻ Foxpay.'],
            data: [['Gói', 'Gói Giga - 1 tháng · 235.000đ/tháng'], ['Khuyến mãi', 'Tặng Camera FPT Play 4 - Cloud IQ3s - 1 tháng'], ['Cần thanh toán', '299.000đ (phí lắp đặt)'], ['PTTT', 'Thẻ tín dụng · mã INTERNATIONAL']],
            warn: [PAY_PREPAID, 'Staging 08/12/2026: bấm Thanh toán đôi khi báo "Đã có lỗi trong quá trình xử lý", bấm Đồng ý rồi bấm Thanh toán lại.'] },
          cod: {
            shots: [payShot([[120, 983, 870, 1160, 'Bổ sung: KHÔNG tick (tick là mất COD)', 'gray dash', 'in'],
              [137, 1528, 853, 1584, 'Chọn Thanh toán tại nhà (COD)', 'green', 'in']])],
            act: [PAY_PICK, '<b>Dịch vụ, thiết bị bổ sung</b>: không tick, tick vào thì mất PTTT Thanh toán tại nhà.', PAY_CODE, '<b>Phương thức thanh toán</b>: chọn <b>Thanh toán tại nhà</b>.', PAY_GO],
            out: [PAY_RECALC, 'Bấm Thanh toán: hệ thống chốt đơn, trả về <b>mã đơn hàng</b> và vào thẳng màn Hoàn tất đơn hàng.'],
            data: [['Gói', 'Gói Giga - 1 tháng · 235.000đ/tháng'], ['Khuyến mãi', 'Tặng Camera FPT Play 4 - Cloud IQ3s - 1 tháng'], ['Mã PTTT', 'COD']],
            warn: [PAY_PREPAID, 'Tick thêm dịch vụ bổ sung thì mất PTTT "Thanh toán tại nhà".'] }
        } },
      { phase: 'Lên đơn trên web FPT.vn', t: 'Trả bằng thẻ VISA trên cổng Foxpay', src: 'doc', only: 'online',
        hit: ['ch-dkol', 'order'],
        badge: { order: ['Chờ TT · chỉ trả được trên FPT.vn'], receipt: ['Mới ghi DB, chưa thu nơi khác', 'temp'] },
        note: 'Chỉ thanh toán được trên FPT.vn; lúc này mới có khoản thu, chưa có số HĐ nên kênh/tool khác chưa thấy (mã đơn chỉ để check log).',
        screen: [{ n: 'Cổng thẻ tín dụng Foxpay', url: 'paygateway-stag.fpt.vn/gateway-web/portal-ecom/payment/international/card/…' }, { n: 'Xác thực 3DS (Cardinal)', url: 'trong khung của cổng Foxpay' }],
        act: ['Cổng Foxpay: nhập <b>Số thẻ</b>, <b>Tên chủ thẻ</b>, <b>Hiệu lực</b>, <b>CVV</b> → bấm <b>Thanh toán</b>.', 'Màn xác thực 3DS: nhập mật khẩu <b>1234</b> → <b>SUBMIT</b>.', 'Cổng báo "Thanh toán thành công!" rồi tự quay về FPT.vn.'],
        out: ['Trả tiền xong thì sang màn Hoàn tất đơn hàng với trạng thái Đã thanh toán.'],
        data: VISA,
        warn: ['Thẻ test lấy ở 00-CHUNG.md §4.5 (chỉ dùng trên staging).', 'Staging 08/12/2026: cổng Foxpay trả 503 nên chưa chụp được màn cổng thẻ / 3DS. Staging từng không cập nhật trạng thái sau khi cổng báo thành công (lỗi hệ thống).'] },
      { phase: 'Lên đơn trên web FPT.vn', t: 'Hoàn tất đơn: sinh cùng lúc hợp đồng, khoản thu, phiếu, BBĐT', src: 'real',
        hit: ['order', 'contract', 'receipt', 'deploy', 'minutes'],
        screen: [{ n: 'Bước 3/3 · Hoàn tất đơn hàng', url: STG + '/checkout/<mã đơn>/completed' }, { n: 'SPF Web admin: tìm bằng mã đơn hoặc số hợp đồng › Receipt / PTC / Ký BBĐT', url: SPF, link: 1 }],
        act: ['Ghi lại mã đơn, xem trạng thái và tổng tiền, bấm Đóng.'],
        by: {
          online: {
            rel: ['invoice'],
            badge: { order: ['Mã đơn 0000N1XA9PJ4'], contract: ['Số HĐ SGH835870'], receipt: ['Đã TT'], deploy: ['PTC TIN/PNC'], minutes: ['Internet: ký tay'], invoice: ['DV: ngay / đợt 12:05, 18:05'] },
            shots: [doneShot('Ảnh minh hoạ chụp từ đơn COD 0000N1WNE7HC (tool Tao_DH): đơn trả thẻ VISA khác ở nhãn trạng thái.', 'VISA: hiện Đã thanh toán (ảnh mẫu là đơn COD)')],
            out: [DONE_GEN, 'Khoản thu bằng tổng đơn, <b>Đã thanh toán</b>, tiền nhập cọc.', 'Hóa đơn <b>dịch vụ</b>: trả tiền sau 18:00 thì xuất ngay (realtime); trước giờ chốt thì chờ worker đợt <b>12:05</b> hoặc <b>18:05</b>.', 'Hóa đơn <b>thiết bị</b>: chỉ xuất khi giao hàng hoàn tất.', DONE_SEE],
            data: [['Mã đơn hàng', '0000N1XA9PJ4 (12 ký tự)'], ['Số hợp đồng', 'SGH835870, SGD663379'], ['Phiếu', 'Internet: phiếu thi công TIN/PNC'], ['BBĐT', 'Internet: ký tay']],
            warn: [DONE_TOOL, 'Đơn phải hợp lệ (đơn, hợp đồng, đủ thông tin) mới xuất hóa đơn.'] },
          cod: {
            badge: { order: ['Mã đơn 0000N1WNE7HC'], contract: ['Số HĐ SGH835870'], receipt: ['208.000đ · Chưa TT'], deploy: ['PTC TIN/PNC'], minutes: ['Internet: ký tay'] },
            shots: [doneShot('Ảnh thật do tool Tao_DH chụp, đơn Thanh toán tại nhà 0000N1WNE7HC.', 'COD: Chưa thanh toán')],
            out: [DONE_GEN, 'Khoản thu bằng tổng đơn, <b>Chưa thanh toán</b> nên chưa xuất hóa đơn dịch vụ.', DONE_SEE],
            data: [['Mã đơn hàng', '0000N1WNE7HC (12 ký tự)'], ['Số hợp đồng', 'SGH835870, SGD663379'], ['Khoản thu', '208.000đ'], ['Phiếu', 'Internet: phiếu thi công TIN/PNC'], ['BBĐT', 'Internet: ký tay']],
            warn: [DONE_TOOL] }
        } },
      { phase: 'Sau khi có đơn', src: 'doc',
        screen: [{ n: 'SPF Web admin › chi tiết đơn', url: SPF, link: 1 }],
        by: {
          online: {
            t: 'Triển khai, ký BBĐT, hóa đơn thiết bị, gạch nợ',
            hit: ['deploy', 'minutes', 'invoice', 'postproc', 'revenue'], rel: ['receipt'],
            badge: { invoice: ['TB: sau khi giao hàng xong'] },
            act: [DO_PTC, DO_SIGN],
            out: ['Phiếu hoàn tất → xuất hóa đơn <b>thiết bị</b> (hóa đơn dịch vụ đã đi theo thanh toán ở bước trước).', AFTER_INV] },
          cod: {
            t: 'Triển khai, ký BBĐT, thu tiền → hóa đơn, gạch nợ',
            hit: ['deploy', 'minutes', 'receipt', 'invoice', 'postproc', 'revenue'],
            badge: { receipt: ['208.000đ · Đã TT'], invoice: ['DV: sau thu tiền · TB: sau giao'] },
            screen: [{ n: 'SPF Web admin › chi tiết đơn', url: SPF, link: 1 }, { n: 'Thanh toán khoản thu', url: STG + '/pay', link: 1 }],
            act: [DO_PTC, DO_SIGN, 'Thanh toán khoản thu ở staging.fpt.vn/pay, App HiFPT › Thanh toán › Trả hộ ngay, hoặc SPF › Receipt › Thanh toán online.'],
            out: ['Khoản thu Đã thanh toán → nhập cọc → xuất hóa đơn <b>dịch vụ</b> (sau 18:00 xuất ngay, trước giờ chốt chờ đợt 12:05 / 18:05).', 'Phiếu hoàn tất → xuất hóa đơn <b>thiết bị</b>.', AFTER_INV] }
        } }
    ]
  });
})();
