# RULE CHỦ THỂ — ADD TIỀN TRẢ TRƯỚC

> Hậu kỳ của INVOICE: hóa đơn Đã gạch nợ thì hệ thống add tiền gói trả trước vào hợp đồng.
> Rule đầy đủ của nhánh hậu kỳ ở [`../quy-trinh-nghiep-vu.md`](../quy-trinh-nghiep-vu.md) §8.3.

## 1. Quy tắc

- Chỉ đơn mua dịch vụ **Internet** hoặc **FPT Play** mới có tiền trả trước (QC cung cấp 10/12/2026).
- Chỉ add khi hóa đơn **Đã gạch nợ**; chưa gạch nợ thì chưa add (QC cung cấp 25/11/2026).
- Add vào hợp đồng của khách, **mỗi đơn 1 lần**; hóa đơn chỉ có thiết bị không add.
- Áp dụng cả đơn bán mới và bán thêm.

## 2. Kiểm tra

Inside › **Quản lý kế toán › Cước trả trước › Tra cứu new** → nhập số hợp đồng → **Tìm kiếm** → có dòng tiền trả trước của hợp đồng là đã add (QC cung cấp 10/12/2026). Inside cần host.
