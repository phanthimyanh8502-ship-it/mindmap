# Input — GIAO & LẮP ĐẶT (tổng quan)

Tài liệu đầu vào của [`../quy-trinh-nghiep-vu.md`](../quy-trinh-nghiep-vu.md). Input riêng của từng loại triển khai nằm trong `input/` của thư mục con.

## Tool

### Tool thao tác, cập nhật
- **Inside** — Inside new v5 › Thông tin chung › Triển khai: phân tuyến, phân công phiếu thi công · Quản lý hợp đồng › HĐ NOT OK V3 › PTC NOT OK: hủy phiếu thi công hoặc chuyển thi công lại.
- **App MobiX** — nhân sự TIN/PNC hoàn tất phiếu thi công (TIN/PNC, TIN/PNC giao hàng, FTI).
- **Tool quầy (QLVT)** — Fox ERP › Quản lý chuỗi cung ứng › Giao dịch thiết bị — hoàn tất phiếu giao dịch thiết bị tại quầy (Quầy, Sale).
- **M-Vendor trên Fox ERP** — Quản lý NCU › Giao hàng, triển khai NCU — hoàn tất phiếu giao hàng NCC. https://fox-erp-stag.fpt.net/

### Tool test nhanh
- **SPF Web admin** — Chi tiết đơn hàng › PTC › Hoàn tất PTC — hoàn tất phiếu thi công (TIN/PNC, TIN/PNC giao hàng, FTI). http://saleplatform-stag.fpt.net/web-admin/Account/Login
- **Partner portal** — Bypass — bypass điều kiện hoàn tất PTC (tối đa 24 giờ). http://partner-stag.fpt.net/pt-portal/bypass

### Tool kiểm tra
- **Inside new v5** — Thông tin chung › Triển khai — nhập số hợp đồng, kiểm tra phiếu thi công và trạng thái.

## Thao tác

### 1. Phiếu thi công: TIN/PNC, TIN/PNC giao hàng, FTI (nhân viên kỹ thuật lắp tại nhà khách)
1. Kiểm tra phiếu: Inside new v5 › Thông tin chung › Triển khai, nhập số hợp đồng, xem phiếu thi công và trạng thái.
2. Phân tuyến, phân công nhân viên kỹ thuật TIN/PNC cho phiếu.
3. Nhân viên kỹ thuật nhận phiếu trên app MobiX, lấy vật tư từ tool Quản lý vật tư, lắp đặt tại nhà khách.
4. Nhân viên kỹ thuật bấm hoàn tất phiếu trên app MobiX ⇒ phiếu Hoàn tất.
5. Test nhanh trên STG: SPF Web admin › Chi tiết đơn hàng › PTC › Hoàn tất PTC; hoặc Partner portal › Bypass (tích tất cả, nhập hợp đồng, thời hạn tối đa 24 giờ, nguyên nhân) rồi quay lại phiếu chọn Đã xử lý hoàn tất.
6. Hủy phiếu hoặc chuyển thi công lại: Inside › Quản lý hợp đồng › HĐ NOT OK V3 › PTC NOT OK.

### 2. Phiếu giao dịch thiết bị tại quầy: Quầy, Sale (nhân viên quầy giao thiết bị)
1. Mở Fox ERP › Quản lý chuỗi cung ứng › Giao dịch thiết bị, tìm phiếu theo số hợp đồng.
2. Chưa có MAC thiết bị: tool Quản lý vật tư quầy › Tạm ứng vật tư › Đề nghị tạm ứng; thủ kho xác nhận tạm ứng trên SCM, nhập MAC.
3. Khách nhận tại quầy (không có shipper): chọn đối tác, tổ → Chỉnh sửa → chọn MAC → Lưu → kết quả Hoàn tất → Xác nhận ⇒ phiếu Hoàn tất.
4. Giao qua shipper: Nhận xử lý phiếu → chọn kho xuất → Đề nghị xuất vật tư (xác nhận tạm ứng trên SCM) → Lưu và đóng hàng (tạo vận đơn) → đơn vị vận chuyển giao xong thì phiếu Hoàn tất (STG: GHTK Webhook, nhập mã vận đơn, cập nhật trạng thái 5).

### 3. Phiếu giao hàng nhà cung ứng: Samsung, Sony, Casper (nhà cung ứng giao tivi)
1. Đăng nhập Fox ERP, mở Quản lý NCU › Giao hàng, triển khai NCU › tab Quản lý phiếu giao hàng, tìm phiếu theo mã đơn hàng.
2. Chuyển Chưa giao hàng → Đang giao hàng, nhập hóa đơn NCU và hóa đơn điện tử.
3. Giao xong: chuyển Đang giao hàng → Đã hoàn tất.
4. Hủy phiếu: chọn Hủy đơn hàng, chỉ làm được khi phiếu còn Chưa giao hàng.

## Nghiệp vụ chính

- Hình thức triển khai trên đơn quyết định loại phiếu: TIN/PNC, FTI ⇒ phiếu thi công; Quầy, Sale ⇒ phiếu giao dịch thiết bị tại quầy; NCC Samsung / Sony / Casper ⇒ phiếu giao hàng NCC; Không ⇒ không có phiếu.
- Phiếu thi công sinh ngay khi tạo đơn nếu thanh toán khi triển khai; thanh toán online thì sinh sau khi khách trả tiền. Phiếu tại quầy, phiếu NCC chỉ sinh sau khi đơn đã thanh toán.
- Đơn trộn TIN/PNC với hình thức khác ⇒ cả đơn đi phiếu thi công.
- Mỗi loại phiếu hoàn tất trên tool của nó; phiếu hoàn tất thì gửi tín hiệu giao hàng để xuất hóa đơn thiết bị.
- Hình thức Không: không có phiếu, thiết bị chỉ xuất hóa đơn khi quầy gửi tín hiệu.
- Hoàn tất phiếu thi công không còn cần đã ký BBĐT và khoản thu đã thanh toán.

## Ý chính tài liệu

### `AnhNQ75-List HT Triển khai.xlsx`
- Liệt kê từng hình thức triển khai (DeployType) trên đơn SPF: chủ thể, trigger, đầu ra.
- TIN/PNC ⇒ phiếu thi công loại Triển khai. TIN/PNC giao hàng ⇒ phiếu thi công loại Giao hàng, chỉ Camera Offnet, thiết bị lẻ. FTI ⇒ phiếu thi công phân công đối tác FTI cho dự án, SPDV đặc thù.
- Quầy (DVKH CN), Sale (nhân viên bán hàng) ⇒ phiếu giao dịch thiết bị loại Bán thiết bị. Sale chỉ áp dụng thiết bị lẻ quản lý MAC.
- NCC Samsung / Sony / Casper ⇒ phiếu giao hàng NCC + mã vận đơn NCC gửi lại; 1 NCC = 1 Vendor Order = 1 Delivery Order.
- Đơn trộn TIN/PNC với Quầy/Sale ⇒ tự đi luồng TIN/PNC. Trộn "Không" + TIN/PNC ⇒ phiếu thi công. Chỉ có "Không" ⇒ không đẩy triển khai.
- Hình thức Không / None: không có phiếu, không dùng tool; thiết bị chỉ xuất hóa đơn khi quầy gửi tín hiệu.

### URD Xuất hóa đơn REQ-XHD-043
- Hoàn tất phiếu sinh tín hiệu giao hàng hoàn tất, đi thẳng về INVOICE để xuất hóa đơn thiết bị.
- Nguồn tín hiệu: phiếu thi công (TIN/PNC, FTI) · Vendor (NCC) · phiếu giao tại quầy (Quầy, Sale).
- Map theo mã đơn + ServiceCode + SubserviceType + phương thức triển khai; chỉ xuất hóa đơn thiết bị có trong tín hiệu (BR-DB-02, BR-DB-07).

### Thông tin QC cung cấp (04/11/2026, 17/11/2026)
- BR-PTK-02: phiếu thi công sinh ngay khi tạo đơn nếu PTTT = Thanh toán khi triển khai; PTTT Online thì sau khi khách thanh toán.
- BR-PTK-03: phiếu giao tại quầy và phiếu giao hàng NCC chỉ sinh sau khi đơn đã thanh toán.
- BR-PTK-04: mỗi loại phiếu hoàn tất trên tool của phiếu đó.
- BR-PTK-05: hoàn tất PTC không còn điều kiện "đã ký BBĐT + khoản thu đã thanh toán".

## File trong thư mục này

- `AnhNQ75-List HT Triển khai.xlsx`

## Nguồn

- `AnhNQ75-List HT Triển khai.xlsx` (sheet "1. HT Triển khai"), bản gốc ở `qc-iia/00_input/v2.0/Doc/`
- URD Xuất hóa đơn REQ-XHD-043: xem input của [Xuất hóa đơn](../../07-XUAT-HOA-DON/input/)
- Thông tin QC cung cấp: 04/11/2026, 17/11/2026 (quy tắc sinh và hoàn tất phiếu)
