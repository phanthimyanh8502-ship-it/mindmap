# Input — HỦY ĐƠN HÀNG

Tài liệu đầu vào của quy trình nghiệp vụ ở [`../quy-trinh-nghiep-vu.md`](../quy-trinh-nghiep-vu.md).

## Tool

### Tool thao tác, cập nhật
- **Inside – Hợp đồng NOT OK V3** — Quản lý hợp đồng › Hợp đồng NOT OK V3 › tab Trước sử dụng — hủy đơn hàng.
- **Tool SR** — Fox ERP › Service Request — SR thanh lý trước sử dụng, **chỉ đơn chưa thanh toán**.

## Thao tác

### Hủy đơn bằng Tool Hợp đồng NOT OK V3
1. Vào Inside › Quản lý hợp đồng › Hợp đồng NOT OK V3 › tab Trước sử dụng, tìm hợp đồng.
2. Thao tác hủy đơn.
3. Đơn đã thanh toán: chờ TPKD duyệt.

### Hủy đơn chưa thanh toán bằng SR
Điều kiện: đơn đang Bình thường, chưa thanh toán; hợp đồng chưa có SR thanh lý trước sử dụng của đơn đó (không đủ điều kiện thì hệ thống báo không tạo được SR).
1. Vào Fox ERP › Service Request, tạo SR thanh lý trước sử dụng theo mã đơn hàng (hoặc SPF tự tạo); hệ thống tự phân công.
2. Đơn có dịch vụ đã active ⇒ SR chuyển Hủy – KH đã active, kết thúc.
3. Tư vấn khách: khách dùng tiếp ⇒ kiểm tra phiếu thi công, chuyển thi công.
4. Khách thanh lý ⇒ CBQL duyệt thanh lý ⇒ SR gửi yêu cầu hủy toàn phần sang SPF; SPF hủy dịch vụ, thiết bị, phiếu thi công, khoản thu của đơn.
5. SR Đã xử lý ⇒ khách đánh giá ⇒ SR Đã hoàn tất.

## Nghiệp vụ chính

- **Đơn chưa thanh toán:** hệ thống hủy ngay phiếu thi công, khoản thu; đơn chuyển Đã hủy.
- **Đơn đã thanh toán:** TPKD duyệt rồi mới ghi nhận hủy; PTC chưa hoàn tất thì hủy, đã hoàn tất thì giữ; có thể tạo đề nghị hoàn tiền.
- Hủy đơn là 1 trong 2 sự kiện SPF gửi về INVOICE (BR-DB-01); đơn bị hủy không xuất hóa đơn (BR-XHD-10).
- Cấp duyệt thực tế chỉ thấy TPKD; BGĐCN, CUSX chưa thấy.

## Nguồn

- Thông tin QC cung cấp (ghi ở đầu từng mục trong `quy-trinh-nghiep-vu.md`): 04/11/2026
