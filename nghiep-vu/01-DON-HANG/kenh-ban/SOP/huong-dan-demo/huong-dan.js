/* Hướng dẫn demo lên đơn · kênh SOP (App SOP Mobile, Web SOP Desktop) · 2 hướng dẫn: Bán mới, Bán thêm
   Viết cho QC mới vào: mỗi bước có "Bước này để làm gì", ai thao tác (tool Don_SOP chạy hộ / QC tự làm), điểm QC cần kiểm tra.
   Cấu trúc bước: xem đầu file _demo/demo.js. Toạ độ đánh dấu theo pixel ảnh (540 × 1230).
   Nguồn: tool Don_SOP (README, khao-sat/KHAO_SAT.md, ảnh chạy app ngày 05/11 và 10/11/2026 (đơn Internet HCMUU0026VDL), đơn bán thêm tạo qua API ngày 04/12/2026)
   · SOP/MOBILE.md · SOP/DESKTOP.md · 00-CHUNG.md · QC cung cấp 19–20/11/2026. Ảnh đã che số điện thoại và dữ liệu của người khác. */
(function () {
  const DIR = 'nghiep-vu/01-DON-HANG/kenh-ban/SOP/huong-dan-demo/';   // đường dẫn ảnh tính từ file mindmap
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
    ['Khoản thu', 'Số tiền khách phải trả cho đơn, trạng thái Chưa / Đã thanh toán.'],
    ['Phiếu thi công (PTC)', 'Phiếu giao kỹ thuật đi lắp đặt hoặc giao thiết bị.'],
    ['BBĐT', 'Biên bản điện tử: khách ký xác nhận dịch vụ, thiết bị.']
  ];

  /* ================= BÁN MỚI ================= */
  G['sop-ban-moi'] = { node: 'grp-sop', tab: 'Bán mới', tool: 'Don_SOP', title: 'Lên đơn SOP: Bán mới Internet (App SOP)', steps: [
    { phase: 'Chuẩn bị', t: 'Trước khi bắt đầu: SOP là gì, demo đi những đâu', src: 'doc',
      hit: ['grp-sop'],
      goal: 'Nắm bức tranh trước khi bấm: ai tạo đơn, tạo ở đâu, cuối cùng hệ thống sinh ra những gì.',
      screen: [{ n: 'App SOP (bản staging) trên điện thoại Android', url: '' }, { n: 'Web SOP (Desktop), cùng các bước', url: SOP, link: 1 }],
      act: [
        'Đơn SOP do <b>nhân viên kinh doanh</b> tạo cho khách (khách không tự đặt).',
        'Demo theo <b>App SOP</b>. Web SOP có cùng các bước: tìm địa chỉ, chọn dịch vụ, nhập khách hàng, tạo báo giá, tạo hợp đồng.',
        'Bước <b>1 → 8</b> là <b>tạo đơn</b>: tool Don_SOP chạy hộ được. Bước <b>9</b> là <b>hậu kỳ</b> (thanh toán, lắp đặt, ký biên bản…): QC tự thao tác.',
        'Làm nhanh bằng tool Don_SOP (mở ở cổng 3008): tab <b>Mobile</b> điều khiển App SOP trên điện thoại cắm USB, có ảnh từng màn hình; tab <b>Desktop</b> gọi thẳng hệ thống, nhanh hơn nhưng không có màn hình. Chọn Loại đơn <b>Bán mới</b>, điền địa chỉ, dịch vụ, khách hàng rồi bấm tạo.',
        'Trên sơ đồ bên trái: ô nào sáng là ô bước đó tạo ra hoặc dùng tới. Dữ liệu mẫu (mã đơn, số hợp đồng) hiện ngay dưới ô.'
      ],
      qc: ['Biết mình đang test kênh nào: tạo trên App SOP là kênh <b>Mobile</b>, trên Web SOP là kênh <b>Desktop</b>.', 'Chỉ dùng địa chỉ, số điện thoại test; ghi lại mã đơn và số hợp đồng sau mỗi lần tạo.'],
      terms: TERMS },

    { phase: 'Tạo đơn', t: 'Mở danh sách đơn, bấm + ở tab Bán mới', src: 'real', who: 'tool',
      hit: ['grp-sop'],
      goal: 'Vào đúng chỗ tạo đơn bán mới. Danh sách này cũng là nơi tìm lại đơn đã tạo.',
      shots: [shot('01-don-hang-ban-moi.jpg', 'Ảnh App SOP staging do tool Don_SOP chụp ngày 10/11/2026 (đã che SĐT và các đơn khác).', [
        [27, 135, 152, 196, 'Đứng ở tab Bán mới (Trang chủ › ô Đơn hàng › màn Theo dõi đơn hàng).'],
        [14, 216, 527, 450, 'Mỗi thẻ là 1 đơn: tên khách, dịch vụ, mã đơn, số hợp đồng (nếu có).'],
        [335, 236, 507, 272, 'Nhãn trạng thái: Báo giá đã khởi tạo, Chưa thanh toán…'],
        [442, 1066, 520, 1144, 'Bấm + để tạo đơn mới.']])],
      act: ['Trang chủ › ô <b>Đơn hàng</b> › tab <b>Bán mới</b> › bấm <b>+</b>.'],
      out: ['App mở màn <b>Tạo báo giá</b>.'],
      warn: ['Có thể hiện popup "Bạn đang có một đơn hàng trước đó chưa hoàn thành…": chọn <b>Không</b> để tạo đơn mới.', 'Popup "Cảnh báo!!! … phiếu chưa nhập cọc / chưa xác nhận OTP…": bấm <b>Xác nhận</b> để đi tiếp.'],
      qc: ['Đơn vừa tạo phải hiện ở đầu tab Bán mới, đúng tên khách, dịch vụ, trạng thái.'] },

    { phase: 'Tạo đơn', t: 'Nhập địa chỉ lắp đặt', src: 'real', who: 'tool',
      hit: ['grp-sop'], rel: ['policy'],
      goal: 'Địa chỉ quyết định khách được bán gói nào, giá bao nhiêu (chính sách bán theo khu vực).',
      shots: [shot('02-nhap-dia-chi.jpg', 'Ảnh App SOP staging do tool Don_SOP chụp ngày 10/11/2026.', [
        [270, 135, 513, 196, 'Ở màn Tạo báo giá bấm biểu tượng kính lúp, rồi chọn tab Nhập địa chỉ.'],
        [27, 265, 513, 321, 'Loại nhà: Nhà phố, Chung cư hoặc Nhà không số.'],
        [27, 382, 513, 438, 'Xã/Phường: gõ để tìm rồi chọn.'],
        [27, 499, 513, 555, 'Đường: chờ danh sách tải xong mới gõ tìm.'],
        [27, 616, 513, 672, 'Số nhà.'],
        [27, 733, 513, 790, 'Toạ độ: không bắt buộc, dùng để book port.', 'dash'],
        [27, 1072, 513, 1138, 'Bấm Xác nhận.']])],
      act: ['Kính lúp › tab <b>Nhập địa chỉ</b> › Loại nhà › Xã/Phường › Đường › Số nhà › <b>Xác nhận</b>.'],
      out: ['Quay về màn Tạo báo giá, địa chỉ hiện ở đầu màn, phần Combo gợi ý hiện gói theo địa chỉ.'],
      data: [['Địa chỉ mẫu', '55 Huỳnh Tấn Phát, Phường Phú Thuận, Hồ Chí Minh'], ['Loại nhà', 'Nhà phố']],
      warn: ['Chưa nhập địa chỉ thì Combo gợi ý báo "Không tìm thấy dữ liệu phù hợp. Vui lòng lựa chọn địa chỉ chính xác".', 'Loại nhà Chung cư và Nhà không số chưa chạy thử.'],
      qc: ['Địa chỉ hiện ở đầu màn đúng như đã nhập.', 'Địa chỉ không có chính sách: không có gói để chọn.'] },

    { phase: 'Tạo đơn', t: 'Chọn đối tượng khách hàng và nhóm dịch vụ', src: 'real', who: 'tool',
      hit: ['grp-sop'], rel: ['policy'],
      goal: 'Chọn khách thuộc nhóm nào và muốn mua dịch vụ gì. Gói, giá hiện ra đều lấy từ chính sách.',
      shots: [shot('03-chon-dich-vu.jpg', 'Ảnh App SOP staging do tool Don_SOP chụp ngày 10/11/2026.', [
        [21, 212, 520, 304, 'Địa chỉ vừa nhập.'],
        [21, 386, 520, 442, 'Đối tượng khách hàng (mẫu: Gia đình).'],
        [21, 470, 520, 850, 'Combo gợi ý: gói Internet bán được ở địa chỉ này, bấm để chọn nhanh.', 'dash'],
        [21, 925, 520, 1165, 'Combo tùy chọn: các nhóm dịch vụ (FPT Play, FPT Camera…).'],
        [30, 975, 135, 1095, 'Mẫu này bấm Internet để tự chọn gói.']])],
      act: ['Chọn <b>Đối tượng khách hàng</b>.', 'Bấm 1 gói Internet ở <b>Combo gợi ý</b>, hoặc bấm <b>Internet</b> ở <b>Combo tùy chọn</b> để tự chọn gói.'],
      out: ['App mở khung chọn gói Internet.'],
      qc: ['Gói, giá trong Combo gợi ý đúng chính sách của khu vực và đối tượng đã chọn.'] },

    { phase: 'Tạo đơn', t: 'Chọn gói Internet, xem giỏ hàng', src: 'real', who: 'tool',
      hit: ['grp-sop'], rel: ['policy'],
      goal: 'Chốt khách mua gì, bao nhiêu. Giỏ hàng là danh sách sẽ thành các dòng của đơn.',
      shots: [
        shot('04a-chon-goi.jpg', 'Khung chọn gói Internet. Ảnh tool Don_SOP chụp ngày 10/11/2026.', [
          [21, 262, 262, 315, 'Gói dịch vụ: tốc độ / loại gói (mẫu: Giga).'],
          [278, 262, 520, 315, 'Gói tính cước: số tháng trả trước (mẫu: Gói 6T (6T+0) = trả 6 tháng, tặng 0 tháng).'],
          [486, 325, 522, 362, 'Extra: thêm dịch vụ đi kèm nếu có.', 'dash'],
          [21, 1068, 520, 1134, 'Bấm Xác nhận để cho vào giỏ.']]),
        shot('04b-gio-hang.jpg', 'Giỏ hàng (màn Chi tiết). Ảnh tool Don_SOP chụp ngày 10/11/2026.', [
          [10, 125, 530, 280, 'Gói đã chọn: Giga (Gói 6T (6T+0)), số lượng 1.'],
          [476, 68, 518, 108, 'Thêm dịch vụ khác vào cùng đơn (đơn combo, vd Internet + FPT Play).', 'dash'],
          [14, 1089, 526, 1153, 'Bấm Xác nhận để quay về màn Tạo báo giá.']])],
      act: ['Chọn <b>Gói dịch vụ</b> và <b>Gói tính cước</b> › <b>Xác nhận</b>.', 'Mở giỏ hàng kiểm tra › <b>Xác nhận</b>.'],
      out: ['Màn Tạo báo giá hiện phần Thông tin dịch vụ và Tổng tiền.'],
      data: [['Dịch vụ', 'Internet'], ['Gói dịch vụ', 'Giga'], ['Gói tính cước', 'Gói 6T (6T+0)'], ['Tổng tiền', '1.439.000đ']],
      warn: ['Danh sách Gói tính cước trên app có thể khác danh sách hệ thống trả về (vd có thêm "Gói 3T (2T+1)").'],
      qc: ['Giỏ hàng đúng gói dịch vụ, gói tính cước đã chọn; tổng tiền đúng chính sách.'] },

    { phase: 'Tạo đơn', t: 'Nhập thông tin khách hàng', src: 'real', who: 'tool',
      hit: ['grp-sop'],
      goal: 'Lưu người mua: tên, số điện thoại nhận SMS. Hợp đồng và biên bản sẽ mang thông tin này.',
      shots: [shot('05-thong-tin-khach-hang.jpg', 'Ảnh App SOP staging do tool Don_SOP chụp ngày 10/11/2026 (đã che SĐT).', [
        [48, 297, 493, 352, 'Thêm ảnh CCCD / Hộ chiếu, hoặc Quét QR trên CCCD để tự điền.', 'dash'],
        [21, 521, 520, 578, 'Họ tên (bắt buộc).'],
        [21, 640, 520, 697, 'Số điện thoại giao dịch, nhận SMS (bắt buộc). Dùng SĐT test.'],
        [21, 759, 520, 815, 'Email: không bắt buộc.', 'dash'],
        [21, 1079, 520, 1144, 'Bấm Xác nhận & Lưu.']])],
      act: ['Ở màn Tạo báo giá bấm <b>Cập nhật</b> phần Thông tin khách hàng.', 'Nhập Họ tên, Số điện thoại › <b>Xác nhận &amp; Lưu</b>.'],
      data: [['Họ tên', 'QC test'], ['Số điện thoại', 'SĐT test của QC']],
      warn: ['Bàn phím Telex có thể đổi "test" thành "tét": nhìn lại ô Họ tên trước khi lưu.'],
      qc: ['Bỏ trống Họ tên hoặc Số điện thoại thì không lưu được.'] },

    { phase: 'Tạo đơn', t: 'Chọn PTTT, bấm Tạo báo giá: có mã đơn hàng', src: 'real', who: 'tool',
      hit: ['order'], rel: ['grp-sop'],
      badge: { order: ['Mã đơn HCMUU0026VDL'] },
      goal: 'Chốt báo giá. Từ lúc này đơn đã có mã đơn hàng, nhưng <b>chưa có hợp đồng</b>.',
      shots: [
        shot('06a-canh-bao-trung-don.jpg', 'Bấm Tạo báo giá, app cảnh báo trùng đơn. Ảnh tool Don_SOP chụp ngày 10/11/2026 (đã che danh sách hợp đồng của người khác).', [
          [21, 1008, 520, 1045, 'Tổng tiền của đơn.'],
          [278, 1074, 513, 1139, 'Bấm Tạo báo giá.'],
          [271, 820, 481, 885, 'Cảnh báo trùng đơn (trùng địa chỉ hoặc SĐT): bấm Xác nhận để vẫn tạo.']]),
        shot('06b-chi-tiet-bao-gia.jpg', 'Màn Chi tiết báo giá ngay sau khi tạo. Ảnh khảo sát ngày 05/11/2026, một đơn Internet Giga khác (đã che link báo giá).', [
          [21, 224, 263, 349, 'Mã đơn hàng: ghi lại mã này.'],
          [277, 224, 520, 349, 'Mã hợp đồng còn trống: chưa có hợp đồng.'],
          [21, 455, 520, 512, 'Link báo giá để gửi khách.'],
          [284, 567, 499, 632, 'Thu hồi báo giá nếu cần làm lại.', 'dash'],
          [27, 1079, 513, 1144, 'Bấm Tạo hợp đồng (bước tiếp theo).']])],
      act: ['Chọn <b>PTTT</b> trên màn Tạo báo giá (phải chọn trước khi tạo báo giá).', 'Bấm <b>Tạo báo giá</b>; gặp cảnh báo trùng đơn thì bấm <b>Xác nhận</b>.'],
      out: ['Có <b>mã đơn hàng</b>, trạng thái "Báo giá đã khởi tạo", chưa có hợp đồng.', 'PTTT Online: lúc này đơn <b>Chưa thanh toán</b>, chưa có khoản thu.'],
      data: [['Mã đơn hàng', 'HCMUU0026VDL'], ['Trạng thái', 'Báo giá đã khởi tạo']],
      warn: ['Chưa có ảnh phần chọn PTTT (nằm phía dưới màn Tạo báo giá).', 'Môi trường test hay gặp cảnh báo trùng vì nhiều người dùng chung địa chỉ, SĐT. Đây không phải lỗi.'],
      qc: ['Màn Chi tiết báo giá hiện mã đơn hàng, ô Mã hợp đồng còn trống.', 'Đơn hiện trong tab Bán mới với nhãn "Báo giá đã khởi tạo".'] },

    { phase: 'Tạo đơn', t: 'Bấm Tạo hợp đồng, trả lời định danh khách hàng', src: 'real', who: 'tool',
      hit: ['contract'], rel: ['order'],
      goal: 'Biến báo giá thành hợp đồng. Bán mới chỉ có hợp đồng sau bước này.',
      shots: [
        shot('07a-dang-tao-hop-dong.jpg', 'Màn Đang tạo hợp đồng. Ảnh khảo sát ngày 05/11/2026.', [
          [52, 500, 480, 680, 'Hệ thống làm lần lượt: kiểm tra đơn → tạo phiếu thông tin khách hàng → tạo hợp đồng.']]),
        shot('07b-dinh-danh.jpg', 'Màn Định danh khách hàng. Ảnh tool Don_SOP chụp ngày 10/11/2026.', [
          [20, 160, 520, 960, '3 câu bắt buộc: số tầng, nhà riêng hay thuê, có chia phòng cho thuê không.'],
          [27, 1086, 513, 1151, 'Bấm Hoàn tất.']])],
      act: ['Ở Chi tiết báo giá bấm <b>Tạo hợp đồng</b>.', 'Trả lời 3 câu định danh › <b>Hoàn tất</b>.'],
      out: ['Có <b>mã hợp đồng</b>, quay về màn Chi tiết báo giá, nút Tạo hợp đồng đổi thành Thanh toán.'],
      data: [['Định danh mẫu', '1 tầng · Nhà riêng · Không chia phòng']],
      warn: ['Tạo hợp đồng có thể báo lỗi tạm thời ("Đã có lỗi xảy ra!"): bấm Thử lại.'],
      qc: ['Ô Mã hợp đồng đã có số.'] },

    { phase: 'Tạo đơn', t: 'Kết quả: đơn có mã đơn hàng và hợp đồng', src: 'real', who: 'tool',
      hit: ['order', 'contract', 'receipt', 'minutes', 'deploy'],
      badge: { contract: ['Số HĐ SGABP5960'], receipt: ['1.439.000đ · Chưa TT'], minutes: ['BBĐT chờ ký'], deploy: ['Phiếu: theo PTTT', 'guess'] },
      goal: 'Kiểm tra đơn đã tạo xong và biết hệ thống vừa sinh thêm những gì. Đây là bước cuối của phần tạo đơn.',
      shots: [shot('08-co-hop-dong.jpg', 'Màn Chi tiết báo giá sau khi tạo hợp đồng. Ảnh tool Don_SOP chụp ngày 10/11/2026 (đã che link báo giá).', [
        [20, 226, 264, 347, 'Mã đơn hàng.'],
        [277, 226, 520, 347, 'Mã hợp đồng: đã có (trước đó còn trống).'],
        [20, 457, 520, 512, 'Link báo giá vẫn gửi khách được.', 'dash'],
        [26, 1082, 514, 1147, 'Nút Tạo hợp đồng đổi thành Thanh toán: phần hậu kỳ, QC tự làm (bước 9).', 'dash']])],
      act: ['Ghi lại mã đơn hàng, mã hợp đồng. Tool Don_SOP tự lưu vào lịch sử đơn (orders.csv).'],
      out: [
        '<b>PTTT Thanh toán khi triển khai:</b> hệ thống sinh cùng lúc khoản thu, phiếu thi công, biên bản điện tử; đơn Chưa thanh toán.',
        '<b>PTTT Online:</b> có khoản thu Chưa thanh toán và biên bản điện tử; <b>phiếu thi công chỉ sinh sau khi khách thanh toán</b>.'],
      data: [['Mã đơn hàng', 'HCMUU0026VDL'], ['Mã hợp đồng', 'SGABP5960'], ['Gói', 'Internet Giga · Gói 6T (6T+0)'], ['Tổng tiền', '1.439.000đ']],
      qc: ['Mã đơn, mã hợp đồng, địa chỉ, khách hàng, dịch vụ, tổng tiền đúng như đã nhập.', 'Khoản thu, phiếu thi công, biên bản có hay chưa đúng theo PTTT (xem "Hệ thống trả ra").'] },

    { phase: 'Hậu kỳ', t: 'Sau khi có đơn: thanh toán, lắp đặt, ký biên bản → hóa đơn', src: 'doc', who: 'qc',
      hit: ['receipt', 'deploy', 'minutes', 'invoice', 'postproc', 'revenue'], rel: ['contract'],
      goal: 'Đưa đơn đi hết vòng đời để có hóa đơn. Phần này tool Don_SOP <b>không làm</b>, QC tự thao tác.',
      screen: [{ n: 'App SOP › Chi tiết báo giá › nút Thanh toán', url: '' }],
      act: [
        '<b>Thanh toán khoản thu:</b> bấm Thanh toán ở màn Chi tiết báo giá.',
        '<b>Hoàn tất phiếu thi công</b> (lắp đặt, giao thiết bị).',
        '<b>Ký biên bản điện tử.</b>'],
      out: [
        'Khoản thu Đã thanh toán → nhập cọc → xuất hóa đơn; có cọc thì gạch nợ, hóa đơn Đã thanh toán.',
        'Dịch vụ trả trước thì add tiền trả trước; phát hành xong thì phân bổ doanh thu.'],
      guess: ['Thao tác chi tiết từng việc trên SOP (thanh toán, hoàn tất phiếu, ký biên bản) chưa chạy thử; khi QC làm, Claude sẽ chụp màn hình bổ sung.'],
      qc: ['Khoản thu chuyển Đã thanh toán sau khi trả tiền.', 'PTTT Online: phiếu thi công chỉ xuất hiện sau khi thanh toán.', 'Có hóa đơn sau khi đủ điều kiện.'] }
  ] };

  /* ================= BÁN THÊM ================= */
  G['sop-ban-them'] = { node: 'grp-sop', tab: 'Bán thêm', tool: 'Don_SOP', title: 'Lên đơn SOP: Bán thêm vào hợp đồng có sẵn', steps: [
    { phase: 'Tạo đơn', t: 'Mở danh sách đơn, bấm + ở tab Bán thêm', src: 'real', who: 'tool',
      hit: ['grp-sop'], rel: ['contract'],
      goal: 'Bán thêm cho khách <b>đã có hợp đồng</b>: thêm dịch vụ / thiết bị vào hợp đồng đó, không tạo hợp đồng mới, không qua báo giá.',
      shots: [shot('01-don-hang-ban-moi.jpg', 'Cùng màn Theo dõi đơn hàng như bán mới. Ảnh tool Don_SOP chụp ngày 10/11/2026 (đã che SĐT và các đơn khác).', [
        [152, 135, 266, 196, 'Chọn tab Bán thêm.'],
        [442, 1066, 520, 1144, 'Bấm + để tạo đơn bán thêm.']])],
      act: ['Trang chủ › ô <b>Đơn hàng</b> › tab <b>Bán thêm</b> › bấm <b>+</b>.', 'Tool Don_SOP: tab Desktop, chọn Loại đơn <b>Bán thêm</b>.'],
      warn: ['Chưa có ảnh các màn bán thêm: tool tạo bán thêm qua tab Desktop (gọi thẳng hệ thống), không mở app. Cắm điện thoại có App SOP để Claude chụp bổ sung.'],
      terms: TERMS },

    { phase: 'Tạo đơn', t: 'Tìm hợp đồng của khách, bấm +', src: 'doc', who: 'tool',
      hit: ['contract'], rel: ['grp-sop'],
      badge: { contract: ['HĐ gốc SGABP6753'] },
      goal: 'Chọn đúng hợp đồng sẽ được bán thêm. Địa chỉ, khách hàng của đơn lấy theo hợp đồng này.',
      screen: [{ n: 'App SOP › Bán thêm › Tìm hợp đồng', url: '' }],
      act: ['Tìm hợp đồng (theo số hợp đồng hoặc SĐT của khách).', 'Bấm biểu tượng <b>+</b> ở hợp đồng cần bán thêm.'],
      out: ['App mở danh sách dịch vụ bán thêm được cho hợp đồng.'],
      data: [['Hợp đồng mẫu', 'SGABP6753']],
      warn: ['Hợp đồng đã chấm dứt thì không bán thêm được.'],
      qc: ['Thông tin hợp đồng hiện đúng khách, đúng địa chỉ.'] },

    { phase: 'Tạo đơn', t: 'Chọn dịch vụ, bấm Tạo đơn hàng: có mã đơn', src: 'doc', who: 'tool',
      hit: ['order'], rel: ['contract', 'policy'],
      badge: { order: ['Mã đơn HCMXG0026YV0'] },
      goal: 'Tạo đơn bán thêm. Khác bán mới: <b>không có bước báo giá</b>, bấm Tạo đơn hàng là có đơn.',
      screen: [{ n: 'App SOP › màn Tạo đơn (có số hợp đồng)', url: '' }, { n: 'Chi tiết đơn hàng', url: '' }],
      act: ['Chọn dịch vụ / thiết bị (vd Sản phẩm khác = thiết bị lẻ, FPT Play, Internet…).', 'Màn <b>Tạo đơn</b> hiện số hợp đồng › bấm <b>Tạo đơn hàng</b>.'],
      out: ['Mở màn <b>Chi tiết đơn hàng</b> có mã đơn hàng.'],
      data: [['Mã đơn mẫu', 'HCMXG0026YV0 (tool Don_SOP tạo ngày 04/12/2026)'], ['Bán thêm', 'Sản phẩm khác: Access Point AX1800AZ · Mới · SL 1'], ['Tổng tiền', '1.100.000đ']],
      qc: ['Đơn gắn đúng số hợp đồng đã chọn, đúng dịch vụ và tổng tiền.'] },

    { phase: 'Tạo đơn', t: 'Bấm Gen BBĐT/PLHD: có khoản thu và biên bản', src: 'doc', who: 'tool',
      hit: ['receipt', 'minutes', 'deploy'], rel: ['order', 'contract'],
      badge: { receipt: ['1.100.000đ · Chưa TT'], minutes: ['BBĐT / phụ lục HĐ'], deploy: ['Phiếu: theo PTTT', 'guess'] },
      goal: 'Gắn đơn vào hợp đồng gốc. Chỉ sau bước này mới có khoản thu và biên bản điện tử.',
      screen: [{ n: 'App SOP › Chi tiết đơn hàng › Gen BBĐT/PLHD', url: '' }],
      act: ['Cập nhật đơn hàng nếu cần.', 'Bấm <b>Gen BBĐT/PLHD</b> (biên bản điện tử / phụ lục hợp đồng).'],
      out: [
        'Có <b>khoản thu</b> và <b>biên bản điện tử</b>; đơn được cập nhật vào hợp đồng gốc (không có hợp đồng mới).',
        '<b>PTTT Thanh toán khi triển khai:</b> có phiếu thi công ngay.',
        '<b>PTTT Online:</b> ký BBĐT → khách thanh toán xong mới có phiếu thi công.'],
      data: [['Hợp đồng', 'SGABP6753 (không đổi)']],
      qc: ['Chưa bấm Gen BBĐT/PLHD thì chưa có khoản thu, biên bản.', 'Số hợp đồng sau khi gen vẫn là hợp đồng gốc.'] },

    { phase: 'Hậu kỳ', t: 'Sau khi có đơn: thanh toán, lắp đặt, ký biên bản → hóa đơn', src: 'doc', who: 'qc',
      hit: ['receipt', 'deploy', 'minutes', 'invoice', 'postproc', 'revenue'], rel: ['contract'],
      goal: 'Giống bán mới: đưa đơn đi hết vòng đời để có hóa đơn. Tool Don_SOP <b>không làm</b> phần này, QC tự thao tác.',
      act: ['Thanh toán khoản thu.', 'Hoàn tất phiếu thi công.', 'Ký biên bản điện tử / phụ lục hợp đồng.'],
      out: ['Khoản thu Đã thanh toán → nhập cọc → xuất hóa đơn → gạch nợ; trả trước thì add tiền trả trước; phân bổ doanh thu.'],
      guess: ['Thao tác chi tiết trên SOP chưa chạy thử; khi QC làm, Claude sẽ chụp màn hình bổ sung.'],
      qc: ['Khoản thu chuyển Đã thanh toán, có hóa đơn sau khi đủ điều kiện.'] }
  ] };
})();
