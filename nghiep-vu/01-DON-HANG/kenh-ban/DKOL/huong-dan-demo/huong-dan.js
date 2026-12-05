/* Hướng dẫn demo lên đơn · kênh DKOL (web FPT.vn)
   Được mindmap-don-hang-lite.html nạp bằng <script src>. Cách làm cho kênh khác: xem CLAUDE.md mục "Hướng dẫn demo lên đơn".
   Cấu trúc 1 bước: phase · t · src (real | doc | guess) · hit / rel (mã ô trên sơ đồ) · badge { mã ô: [chữ, 'guess' | 'temp'?] }
     screen [{ n, url, link }] · shots [{ img, w, h, cap, marks: [[x1, y1, x2, y2, chữ, 'dash'?]] }] (toạ độ theo pixel ảnh gốc)
     act · out · data [[trường, giá trị]] · warn · guess · note (khung nổi bật trên ảnh)
     Phương án: modes (đầu tiên = mặc định) · only · by { phương án: ghi đè } · pick (bước có nút chọn)
   Nguồn: data_tool/Tao_DH (README, CLAUDE.md, khao-sat/) · DKOL.md · 00-CHUNG.md · QC xác nhận 02/12/2026 */
(function () {
  const STG = 'https://staging.fpt.vn';
  const SPF = 'http://saleplatform-stag.fpt.net/web-admin/Account/Login';
  const DIR = 'nghiep-vu/01-DON-HANG/kenh-ban/DKOL/huong-dan-demo/';   // đường dẫn ảnh tính từ file mindmap
  // Phần dùng chung giữa 2 phương án Online / COD
  const PAY_PICK = '<b>Thông tin sản phẩm</b>: chọn Thanh toán trả sau "Gói Giga - 1 tháng" hoặc trả trước 3 / 7 / 12 tháng.';
  const PAY_ADD = '<b>Dịch vụ, thiết bị bổ sung</b> (không bắt buộc): Gói Ultra Fast SA, Smart TV…';
  const PAY_CODE = '<b>Mã ưu đãi</b>: hệ thống tự áp; có mã thì nhập rồi bấm Áp dụng.';
  const PAY_GO = 'Kiểm tra khung Thông tin lắp đặt và Thông tin đơn hàng bên phải, bấm <b>Thanh toán</b>.';
  const PAY_RECALC = 'Mỗi lần đổi lựa chọn, giá và danh sách PTTT được tính lại theo chính sách.';
  const PAY_PREPAID = 'Staging: Gói Giga <b>trả trước</b> lỗi "ServiceCode not found" ở mọi PTTT, hãy chọn trả sau.';
  const payShot = pttt => ({ img: DIR + '03-thanh-toan.jpg', w: 1600, h: 1830, cap: 'Ảnh thật do tool Tao_DH chụp ngày 16/10/2026 (Gói Giga, HCM).', marks: [
    [120, 298, 870, 436, '① TRẢ SAU: chọn "Gói Giga - 1 tháng", trả cước hàng tháng', 'green', 'in'],
    [120, 452, 870, 782, '② TRẢ TRƯỚC 3 / 7 / 12 tháng: staging đang lỗi, chưa chọn', 'blue dash', 'in'],
    [990, 665, 1465, 714, 'Mã ưu đãi: tự áp, có mã thì nhập + Áp dụng', '', 't'],
    ...pttt,
    [1228, 818, 1362, 866, 'Tắt cookie "Không, cảm ơn" rồi bấm nút Thanh toán bên phải (bị banner che)', 'dash', 'br']] });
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
      { id: 'online', t: 'Thanh toán online', desc: 'Thẻ, VietQR, ví: khách trả tiền ngay khi lên đơn.' },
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
            shots: [payShot([[120, 932, 870, 1110, 'Bổ sung: không bắt buộc', 'gray dash', 'in'],
              [128, 1292, 862, 1456, 'PTTT online: Thẻ tín dụng / Thẻ ATM', '', 'in'],
              [128, 1560, 862, 1694, 'Hoặc Chuyển khoản · Xem thêm: ZaloPay, MoMo, VietQR', 'dash', 'in']])],
            act: [PAY_PICK, PAY_ADD, PAY_CODE, '<b>Phương thức thanh toán</b>: Thẻ tín dụng, Thẻ ATM, Chuyển khoản; Xem thêm: ZaloPay, MoMo, VietQR, Apple Pay.', PAY_GO],
            out: [PAY_RECALC, 'Bấm Thanh toán: hệ thống chốt đơn, trả về <b>mã đơn hàng</b> và chuyển sang cổng thanh toán.'],
            data: [['Gói', 'Gói Giga - 1 tháng · 90.000đ'], ['Bổ sung', 'Gói Ultra Fast SA · 39.900đ'], ['Ưu đãi tự áp', 'CA454650KNET'], ['Mã PTTT', 'INTERNATIONAL, DOMESTIC, VIETQR…']],
            warn: [PAY_PREPAID] },
          cod: {
            shots: [payShot([[120, 932, 870, 1110, 'Bổ sung: KHÔNG tick (tick là mất COD)', 'gray dash', 'in'],
              [128, 1470, 862, 1544, 'Chọn Thanh toán tại nhà (COD)', '', 'in']])],
            act: [PAY_PICK, '<b>Dịch vụ, thiết bị bổ sung</b>: không tick, tick vào thì mất PTTT Thanh toán tại nhà.', PAY_CODE, '<b>Phương thức thanh toán</b>: chọn <b>Thanh toán tại nhà</b>.', PAY_GO],
            out: [PAY_RECALC, 'Bấm Thanh toán: hệ thống chốt đơn, trả về <b>mã đơn hàng</b> và vào thẳng màn Hoàn tất đơn hàng.'],
            data: [['Gói', 'Gói Giga - 1 tháng · 90.000đ'], ['Ưu đãi tự áp', 'CA454650KNET'], ['Mã PTTT', 'COD']],
            warn: [PAY_PREPAID, 'Tick thêm dịch vụ bổ sung thì mất PTTT "Thanh toán tại nhà".'] }
        } },
      { phase: 'Lên đơn trên web FPT.vn', t: 'Thanh toán ngay trên FPT.vn', src: 'real', only: 'online',
        hit: ['ch-dkol', 'order'],
        badge: { order: ['Chờ TT · chỉ trả được trên FPT.vn'], receipt: ['Mới ghi DB, chưa thu nơi khác', 'temp'] },
        note: 'Chỉ thanh toán được trên FPT.vn; lúc này mới có khoản thu, chưa có số HĐ nên kênh/tool khác chưa thấy (mã đơn chỉ để check log).',
        screen: [{ n: 'Thẻ tín dụng · cổng Foxpay', url: 'paygateway-stag.fpt.vn' }, { n: 'Thẻ ATM · NAPAS', url: 'dps-staging.napas.com.vn' }, { n: 'VietQR', url: STG + '/checkout/<mã đơn>/qrpayment' }],
        shots: [{ img: DIR + '05-vietqr.jpg', w: 1600, h: 1179, cap: 'Ảnh thật do tool Tao_DH chụp, đơn VietQR 0000N1WPTF40 (Chờ thanh toán). Chưa có ảnh cổng thẻ vì mạng đang chặn.', marks: [
          [975, 286, 1480, 339, 'Mã đơn: chỉ để check log', '', 'b'],
          [318, 370, 673, 815, 'Quét VietQR bằng app ngân hàng', '', 'l'],
          [395, 833, 600, 864, 'Hết hạn sau 15 phút', '', 'r'],
          [319, 1050, 672, 1100, 'Trả xong bấm nút này', '', 'r']] }],
        act: ['Nhập thẻ test (00-CHUNG.md §4.5) trên cổng và OTP, hoặc quét mã VietQR.'],
        out: ['Trả tiền xong thì sang màn Hoàn tất đơn hàng với trạng thái Đã thanh toán.'],
        data: [['Mã đơn mẫu (thẻ)', '0000N1XA9PJ4'], ['Mã đơn mẫu (VietQR)', '0000N1XCZ7FK']],
        warn: ['Mạng hiện chặn cổng thanh toán nên chưa chụp được cổng thẻ. Staging từng không cập nhật trạng thái sau khi cổng báo thành công (lỗi hệ thống).'] },
      { phase: 'Lên đơn trên web FPT.vn', t: 'Hoàn tất đơn: sinh cùng lúc hợp đồng, khoản thu, phiếu, BBĐT', src: 'real',
        hit: ['order', 'contract', 'receipt', 'deploy', 'minutes'],
        screen: [{ n: 'Bước 3/3 · Hoàn tất đơn hàng', url: STG + '/checkout/<mã đơn>/completed' }, { n: 'SPF Web admin: tìm bằng mã đơn hoặc số hợp đồng › Receipt / PTC / Ký BBĐT', url: SPF, link: 1 }],
        act: ['Ghi lại mã đơn, xem trạng thái và tổng tiền, bấm Đóng.'],
        by: {
          online: {
            rel: ['invoice'],
            badge: { order: ['Mã đơn 0000N1XA9PJ4'], contract: ['Số HĐ SGH835870'], receipt: ['Đã TT'], deploy: ['PTC TIN/PNC'], minutes: ['Internet: ký tay'], invoice: ['DV: ngay / đợt 12:05, 18:05'] },
            shots: [doneShot('Ảnh minh hoạ chụp từ đơn COD 0000N1WNE7HC (tool Tao_DH): đơn online khác ở nhãn trạng thái.', 'Online: hiện Đã thanh toán (ảnh mẫu là đơn COD)')],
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
