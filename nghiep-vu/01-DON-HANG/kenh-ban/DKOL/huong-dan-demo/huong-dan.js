/* Hướng dẫn demo lên đơn · kênh DKOL (web FPT.vn)
   Được mindmap-don-hang-lite.html nạp bằng <script src>. Cách làm cho kênh khác: xem CLAUDE.md mục "Hướng dẫn demo lên đơn".
   Cấu trúc 1 bước: phase · t · src (real | doc | guess) · hit / rel (mã ô trên sơ đồ) · badge { mã ô: [chữ, 'guess'?] }
     screen [{ n, url, link }] · shots [{ img, w, h, cap, marks: [[x1, y1, x2, y2, chữ, 'dash'?]] }] (toạ độ theo pixel ảnh gốc)
     act · out · data [[trường, giá trị]] · warn · guess
   Nguồn: data_tool/Tao_DH (README, CLAUDE.md, khao-sat/) · DKOL.md · 00-CHUNG.md · QC xác nhận 02/12/2026 */
(function () {
  const STG = 'https://staging.fpt.vn';
  const SPF = 'http://saleplatform-stag.fpt.net/web-admin/Account/Login';
  const DIR = 'nghiep-vu/01-DON-HANG/kenh-ban/DKOL/huong-dan-demo/';   // đường dẫn ảnh tính từ file mindmap
  (window.GD_GUIDES = window.GD_GUIDES || {})['dkol-fptvn'] = Object.assign({ node: 'ch-dkol' }, {
    title: 'Lên đơn DKOL trên FPT.vn',
    steps: [
      { phase: 'Lên đơn trên web FPT.vn', t: 'Mở trang chi tiết gói', src: 'real',
        hit: ['ch-dkol'], rel: ['policy'],
        screen: [{ n: 'Chi tiết gói (Gói Giga)', url: STG + '/internet/goi-giga', link: 1 }],
        shots: [{ img: DIR + '01-chi-tiet-goi.jpg', w: 1568, h: 758, cap: 'Ảnh chụp trên staging ngày 02/12/2026, đầu trang gói Giga.', marks: [
          [1100, 2, 1180, 24, 'Khu vực đang xem (Hồ Chí Minh). Giá và chính sách bán theo khu vực này.'],
          [308, 547, 770, 641, 'Giá cước của gói (lúc chụp: chỉ từ 235.000đ/tháng).'],
          [68, 404, 421, 474, 'Nút "Đăng ký ngay" trên banner: lúc chụp bấm vào không chuyển trang, nên dùng nút số 4 ở ảnh bên dưới.', 'dash']] },
        { img: DIR + '01b-nut-dang-ky.jpg', w: 1568, h: 758, cap: 'Kéo xuống giữa trang: các nút Đăng ký ngay dẫn sang màn đăng ký.', marks: [
          [1144, 704, 1239, 738, 'Bấm "Đăng ký ngay" ở dòng Gói Giga (đã thử, sang được màn Thông tin đăng ký).'],
          [731, 362, 825, 396, 'Nút "Đăng ký ngay" khác trên trang, cũng dẫn sang đăng ký (chưa thử).', 'dash']] }],
        act: ['Mở link trang gói trên staging. Không cần đăng nhập.', 'Xem tên gói, giá, rồi bấm <b>Đăng ký ngay</b>.'],
        out: ['Web chuyển sang <code>/checkout/register/goi-giga?salechannelcode=fptvn…</code>, tạo phiên checkout và mở màn <b>Thông tin đăng ký</b>.', 'Đơn lên từ FPT.vn thuộc kênh <b>DKOL</b> (SaleChannelID 4), nguồn web <code>fptvn</code>.'],
        data: [['Link gói', 'goi-giga'], ['Mã kênh trên link', 'salechannelcode=fptvn'], ['Phiên checkout', 'hết hạn sau 20 phút']],
        warn: ['Gói catalog mới (nhãn FCP, vd <code>/internet/PRD_NET_003</code>) đi cùng các màn hình này.'] },
      { phase: 'Lên đơn trên web FPT.vn', t: 'Thông tin đăng ký', src: 'real',
        hit: ['ch-dkol'], rel: ['policy'],
        screen: [{ n: 'Bước 1/3 · Thông tin đăng ký', url: STG + '/checkout/<checkout_id>/register' }],
        shots: [{ img: DIR + '02-thong-tin-dang-ky.jpg', w: 1568, h: 758, cap: 'Ảnh chụp trên staging ngày 02/12/2026 (checkout 0000OPXT8800, chưa điền form).', marks: [
          [340, 197, 830, 253, 'Nhập Họ tên và Số điện thoại (bắt buộc).'],
          [340, 344, 830, 401, 'Tỉnh/Thành phố và Phường/Xã: web tự điền theo khu vực đang xem, đổi được.'],
          [340, 412, 582, 467, 'Chọn Tên đường.'],
          [340, 478, 830, 500, 'Chọn Nhà riêng hoặc Chung cư (chung cư thì nhập Tên chung cư, Tòa nhà, Tầng, Phòng).'],
          [340, 510, 830, 566, 'Nhập Số nhà.'],
          [340, 577, 830, 683, 'Ghi chú: không bắt buộc.', 'dash'],
          [896, 421, 1230, 456, 'Bấm Tiếp tục (sáng lên khi đã nhập đủ) để sang màn Thanh toán.']] }],
        act: ['Nhập <b>Họ tên</b>, <b>Số điện thoại</b>.', 'Chọn <b>Tỉnh/Thành → Phường/Xã → Tên đường</b>.', 'Chọn <b>Nhà riêng</b> (nhập Số nhà) hoặc <b>Chung cư</b> (Tên chung cư, Tòa nhà, Tầng, Phòng).', 'Ghi chú (không bắt buộc), rồi bấm <b>Tiếp tục</b>.'],
        out: ['Hệ thống lưu địa chỉ, khách hàng và <b>kiểm tra chính sách bán gói tại địa chỉ</b>.', 'Có chính sách: sang màn Thanh toán, giá và PTTT theo địa chỉ vừa chọn.'],
        data: [['Họ tên', 'AUTO-QC Test'], ['Số điện thoại', '0964633310'], ['Địa chỉ', '123, Trương Định, Phường Bến Thành, Hồ Chí Minh'], ['Loại nhà', 'Nhà riêng']],
        warn: ['Địa chỉ không có chính sách: web vẫn báo "Đăng ký thành công" (<code>/checkout/&lt;id&gt;/finish</code>) nhưng <b>không có đơn</b>, chỉ ghi nhận khách tiềm năng.', 'Gói Combo có FPT Play: SĐT đã có tài khoản FPT Play bị chặn, đổi SĐT khác.'],
 },
      { phase: 'Lên đơn trên web FPT.vn', t: 'Thanh toán: chọn gói, bổ sung, PTTT', src: 'real',
        hit: ['policy'], rel: ['ch-dkol'],
        screen: [{ n: 'Bước 2/3 · Thanh toán', url: STG + '/checkout/<checkout_id>/payment' }],
        shots: [{ img: DIR + '03-thanh-toan.jpg', w: 1600, h: 1830, cap: 'Ảnh thật do tool Tao_DH chụp ngày 16/10/2026 (Gói Giga, HCM).', marks: [
          [1225, 815, 1362, 870, 'Tắt banner cookie (Không, cảm ơn) để thấy nút Thanh toán.'],
          [120, 300, 870, 436, 'Thông tin sản phẩm: chọn "Gói Giga - 1 tháng" (trả sau). Trả trước 3/7/12 tháng đang lỗi trên staging.'],
          [120, 930, 870, 1110, 'Dịch vụ, thiết bị bổ sung: không bắt buộc. Tick vào thì mất PTTT Thanh toán tại nhà.'],
          [990, 665, 1465, 714, 'Mã ưu đãi: hệ thống tự áp; có mã thì nhập rồi bấm Áp dụng.'],
          [120, 1284, 870, 1700, 'Phương thức thanh toán: chọn Thanh toán tại nhà (COD) hoặc online; Xem thêm có ZaloPay, MoMo, VietQR, Apple Pay.'],
          [974, 830, 1480, 890, 'Bấm Thanh toán (nằm dưới banner cookie trong ảnh).', 'dash']] }],
        act: ['<b>Thông tin sản phẩm</b>: chọn Thanh toán trả sau "Gói Giga - 1 tháng" hoặc trả trước 3 / 7 / 12 tháng.', '<b>Dịch vụ, thiết bị bổ sung</b> (không bắt buộc): Gói Ultra Fast SA, Smart TV…', '<b>Mã ưu đãi</b>: hệ thống tự áp; có mã thì nhập rồi bấm Áp dụng.', '<b>Phương thức thanh toán</b>: Thẻ tín dụng, Thẻ ATM, Thanh toán tại nhà, Chuyển khoản; Xem thêm: ZaloPay, MoMo, VietQR, Apple Pay.', 'Kiểm tra khung Thông tin lắp đặt và Thông tin đơn hàng bên phải, bấm <b>Thanh toán</b>.'],
        out: ['Mỗi lần đổi lựa chọn, giá và danh sách PTTT được tính lại theo chính sách.', 'Bấm Thanh toán: hệ thống chốt đơn và trả về <b>mã đơn hàng</b>.'],
        data: [['Gói', 'Gói Giga - 1 tháng · 90.000đ'], ['Bổ sung', 'Gói Ultra Fast SA · 39.900đ'], ['Ưu đãi tự áp', 'CA454650KNET'], ['Mã PTTT', 'COD, INTERNATIONAL, DOMESTIC, VIETQR…']],
        warn: ['Staging: Gói Giga <b>trả trước</b> lỗi "ServiceCode not found" ở mọi PTTT, hãy chọn trả sau.', 'Tick thêm dịch vụ bổ sung thì mất PTTT "Thanh toán tại nhà".'] },
      { phase: 'Lên đơn trên web FPT.vn', t: 'Thanh toán online (chọn Thanh toán tại nhà thì bỏ qua)', src: 'real',
        hit: ['order'], rel: ['receipt'],
        screen: [{ n: 'Thẻ tín dụng · cổng Foxpay', url: 'paygateway-stag.fpt.vn' }, { n: 'Thẻ ATM · NAPAS', url: 'dps-staging.napas.com.vn' }, { n: 'VietQR', url: STG + '/checkout/<mã đơn>/qrpayment' }],
        shots: [{ img: DIR + '05-vietqr.jpg', w: 1600, h: 1179, cap: 'Ảnh thật do tool Tao_DH chụp, đơn VietQR 0000N1WPTF40 (Chờ thanh toán). Chưa có ảnh cổng thẻ vì mạng đang chặn.', marks: [
          [975, 286, 1480, 339, 'Đơn đã có mã ngay khi chờ thanh toán.'],
          [318, 370, 673, 815, 'Quét mã VietQR bằng app ngân hàng (staging).'],
          [395, 833, 600, 864, 'Mã QR hết hạn sau 15 phút.'],
          [319, 1050, 672, 1100, 'Thanh toán xong bấm "Tôi đã hoàn tất thanh toán trên App".']] }],
        act: ['Nhập thẻ test (00-CHUNG.md §4.5) trên cổng và OTP, hoặc quét mã VietQR.'],
        out: ['Trả tiền xong thì sang màn Hoàn tất đơn hàng (bước 5) với trạng thái Đã thanh toán.'],
        data: [['Mã đơn mẫu (thẻ)', '0000N1XA9PJ4'], ['Mã đơn mẫu (VietQR)', '0000N1XCZ7FK']],
        warn: ['Mạng hiện chặn cổng thanh toán nên chưa chụp được cổng thẻ. Staging từng không cập nhật trạng thái sau khi cổng báo thành công (lỗi hệ thống).'] },
      { phase: 'Lên đơn trên web FPT.vn', t: 'Hoàn tất đơn: sinh cùng lúc hợp đồng, khoản thu, phiếu, BBĐT', src: 'real',
        hit: ['order', 'contract', 'receipt', 'deploy', 'minutes'],
        badge: { order: ['Mã đơn 0000N1WNE7HC'], contract: ['Số HĐ SGH835870'], receipt: ['208.000đ · COD Chưa TT · Online Đã TT'], deploy: ['PTC TIN/PNC'], minutes: ['Internet: ký tay'] },
        screen: [{ n: 'Bước 3/3 · Hoàn tất đơn hàng', url: STG + '/checkout/<mã đơn>/completed' }, { n: 'SPF Web admin: tìm bằng mã đơn hoặc số hợp đồng › Receipt / PTC / Ký BBĐT', url: SPF, link: 1 }],
        shots: [{ img: DIR + '04-hoan-tat-cod.jpg', w: 1600, h: 976, cap: 'Ảnh thật do tool Tao_DH chụp, đơn Thanh toán tại nhà 0000N1WNE7HC.', marks: [
          [975, 230, 1480, 283, 'Mã đơn hàng: bấm biểu tượng copy để lưu lại. Dùng mã này hoặc số hợp đồng để tìm đơn trên SPF Web admin.'],
          [424, 373, 566, 414, 'Chưa thanh toán vì đơn này chọn Thanh toán tại nhà. Đơn online đã trả tiền ở bước 4 sẽ hiện Đã thanh toán.'],
          [975, 795, 1480, 852, 'Tổng thanh toán, bằng số tiền khoản thu.'],
          [120, 783, 870, 833, 'Xác nhận hợp đồng: 1 cách ký hợp đồng trực tuyến (không bắt buộc).'],
          [120, 847, 870, 897, 'Đóng để kết thúc.']] }],
        act: ['Ghi lại mã đơn, xem trạng thái và tổng tiền, bấm Đóng.'],
        out: ['Đơn được tạo, đồng thời hệ thống sinh <b>Hợp đồng</b>, <b>Khoản thu</b>, <b>Phiếu thi công</b> và <b>Biên bản điện tử</b>.', 'Khoản thu bằng tổng đơn: Thanh toán tại nhà thì <b>Chưa thanh toán</b>; online đã trả ở bước 4 thì <b>Đã thanh toán</b> và tiền nhập cọc.', 'Xem tất cả trên SPF Web admin › chi tiết đơn (Receipt, PTC, Thông tin khác › Ký BBĐT); hợp đồng xem thêm ở Inside › Tool Tình trạng.'],
        data: [['Mã đơn hàng', '0000N1WNE7HC (12 ký tự)'], ['Số hợp đồng', 'SGH835870, SGD663379'], ['Khoản thu', '208.000đ'], ['Phiếu', 'Internet: phiếu thi công TIN/PNC'], ['BBĐT', 'Internet: ký tay']],
        warn: ['Kiểm tra lại đơn bằng tool Tao_DH: tab <b>Xem đơn hàng</b> tra theo mã đơn (chỉ xem được đơn do tool tạo).'] },
      { phase: 'Sau khi có đơn', t: 'Triển khai, ký BBĐT, thu tiền → hóa đơn, gạch nợ', src: 'doc',
        hit: ['deploy', 'minutes', 'invoice', 'postproc', 'revenue'], rel: ['receipt'],
        badge: { receipt: ['208.000đ · Đã TT'] },
        screen: [{ n: 'SPF Web admin › chi tiết đơn', url: SPF, link: 1 }, { n: 'Thanh toán khoản thu (đơn COD)', url: STG + '/pay', link: 1 }],
        act: ['Hoàn tất phiếu: SPF › chi tiết đơn › PTC › <b>Hoàn tất PTC</b> (hoặc Inside + partner portal bypass).', 'Ký BBĐT: <b>Xác nhận hợp đồng</b> ở màn Hoàn tất, SPF › Thông tin khác › <b>Ký BBĐT</b>, hoặc App HiFPT › Tài khoản › Hợp đồng/Phụ lục.', 'Đơn COD: thanh toán khoản thu ở staging.fpt.vn/pay, App HiFPT › Thanh toán › Trả hộ ngay, hoặc SPF › Receipt › Thanh toán online.'],
        out: ['Khoản thu Đã thanh toán → nhập cọc → xuất hóa đơn dịch vụ; phiếu hoàn tất → xuất hóa đơn thiết bị.', 'Có cọc → gạch nợ; dịch vụ trả trước → add tiền trả trước; phát hành xong → phân bổ doanh thu.'] }
    ]
  });
})();
