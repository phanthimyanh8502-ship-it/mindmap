# Input — Add tiền trả trước

Tài liệu đầu vào: chưa có tài liệu riêng; rule lấy từ URD Invoice Issuance v2.2 (B.III Hậu kỳ, xem [input của Gạch nợ](../../input/README.md)) và thông tin QC cung cấp.

## Tool

### Tool thao tác, cập nhật
- **INVOICE** — hệ thống tự chạy — hóa đơn Đã gạch nợ thì tự add tiền trả trước vào hợp đồng, không có thao tác tay.

### Tool kiểm tra
- **Inside** — Quản lý kế toán › Cước trả trước › Tra cứu new — nhập số hợp đồng, tìm kiếm, xem hợp đồng đã được add tiền trả trước hay chưa (QC cung cấp 10/12/2026). http://inside.fpt.net/default.asp — **Cần host**.

## Thao tác

### Kiểm tra add tiền trả trước
1. Vào Inside › Quản lý kế toán › Cước trả trước › Tra cứu new.
2. Nhập số hợp đồng của đơn, bấm Tìm kiếm.
3. Có dòng tiền trả trước của hợp đồng ⇒ đã add; không có ⇒ chưa add (xem lại hóa đơn đã gạch nợ chưa, đơn có mua Internet hoặc FPT Play không).

## Nghiệp vụ chính
- Chỉ đơn mua dịch vụ Internet hoặc FPT Play mới có tiền trả trước; dịch vụ khác, thiết bị không có (QC cung cấp 10/12/2026).
- Hệ thống tự add tiền trả trước vào hợp đồng sau khi hóa đơn Đã gạch nợ; chưa gạch nợ thì chưa add (QC cung cấp 25/11/2026).
- Mỗi đơn chỉ add tiền trả trước 1 lần; hóa đơn chỉ có thiết bị không add.
- Áp dụng cả đơn bán mới và bán thêm.

## Nguồn
- Thông tin QC cung cấp 25/11/2026, 10/12/2026.
- URD Invoice Issuance v2.2 — B.III Hậu kỳ (bản gốc ghi ở input của Xuất hóa đơn).
