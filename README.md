# Soạn thảo Hợp đồng gia công sản xuất OEM/ODM và kiểm soát chất lượng

> **Nhóm chuyên môn:** Hợp đồng B2B & Hành chính Nghị định 30/2020 | **Kho độc lập:** `vbc-official/ctr-oem-processing-contract` | **Giấy phép:** MIT

Soạn thảo Hợp đồng gia công sản xuất hàng hóa OEM/ODM (mỹ phẩm, thực phẩm, may mặc, điện tử, bao bì), kiểm soát định mức nguyên phụ liệu, bảo mật công thức/mẫu mã, kiểm tra chất lượng QC/AQL và xử lý hàng lỗi.

---

## 1. Chức năng cốt lõi của Skill

Skill này giúp AI Agent và người dùng thực hiện trọn vẹn nghiệp vụ **Soạn thảo Hợp đồng gia công sản xuất OEM/ODM và kiểm soát chất lượng** theo quy trình chuẩn hóa:
1. **Kiểm tra & thu thập đủ đầu vào bắt buộc:** Tự động rà soát 5 trường dữ liệu đầu vào trước khi xử lý.
2. **Thực thi theo quy trình 5 bước chuẩn:** Dẫn dắt từng bước từ phân tích điều kiện, áp dụng căn cứ pháp lý đến hoàn thiện hồ sơ/kết quả đầu ra.
3. **Kiểm soát rủi ro & nghiệm thu:** Áp dụng các quy tắc kiểm soát bắt buộc, cảnh báo lỗi thường gặp và xuất checklist nghiệm thu 4 điểm.

## 2. Khi nào kích hoạt & Câu lệnh gọi mẫu

- Thương hiệu (Brand) thuê nhà máy sản xuất hàng hóa mang nhãn hiệu riêng của mình (OEM hoặc ODM).
- Nhà máy nhận gia công đơn hàng xuất khẩu hoặc nội địa theo mẫu, bản vẽ hoặc công thức của Bên đặt gia công.
- Cần kiểm soát chặt chẽ tỷ lệ hao hụt nguyên liệu, quyền sở hữu khuôn mẫu (molds) và cấm nhà máy bán hàng dư ra thị trường.

**Ví dụ câu lệnh gọi AI Agent (Prompt mẫu):**
- *"Áp dụng skill `ctr-oem-processing-contract` để thực hiện: Soạn thảo Hợp đồng gia công sản xuất OEM/ODM và kiểm soát chất lượng."*
- *"Kiểm tra dữ liệu đầu vào và lập checklist nghiệm thu cho nghiệp vụ Soạn thảo Hợp đồng gia công sản xuất OEM/ODM và kiểm soát chất lượng."*
- *"Hướng dẫn chi tiết từng bước và cảnh báo lỗi thường gặp khi làm Soạn thảo Hợp đồng gia công sản xuất OEM/ODM và kiểm soát chất lượng."*

## 3. Căn cứ pháp lý & Chuẩn nghiệp vụ

- Luật Thương mại 36/2005/QH11 (Mục 6 Chương II: Gia công trong thương mại, Điều 178-184).
- Bộ luật Dân sự 2015 (quy định về hợp đồng gia công và quyền sở hữu trí tuệ đối với sản phẩm tạo thành).
- Luật Sở hữu trí tuệ & Nghị định quản lý chuyên ngành (an toàn thực phẩm, mỹ phẩm, nhãn hàng hóa NĐ 43/2017/NĐ-CP sửa đổi bởi NĐ 111/2021/NĐ-CP).

## Quy chuẩn Kỹ thuật Trình bày Văn bản & Hợp đồng Chuẩn Nhà nước (Nghị định 30/2020/NĐ-CP)

Khi soạn thảo hoặc xuất bản in văn bản hành chính, hợp đồng, hồ sơ thủ tục hành chính, bắt buộc tuân thủ **Phụ lục I Nghị định 30/2020/NĐ-CP**:

| Thành phần kỹ thuật | Quy chuẩn bắt buộc |
| :--- | :--- |
| **Khổ giấy** | Khổ **A4 (210 mm x 297 mm)**, mặc định trình bày theo chiều dài (portrait); chỉ xoay ngang (landscape) khi có bảng, biểu rộng không làm phụ lục riêng. |
| **Định lề trang** | Lề trên: **20-25 mm** - Lề dưới: **20-25 mm** - Lề trái: **30-35 mm** - Lề phải: **15-20 mm**. |
| **Phông chữ & Bảng mã** | Phông **Times New Roman**, bảng mã **Unicode (TCVN 6909:2001)**, chữ **màu đen**. |
| **Cỡ chữ nội dung chính** | Cỡ **13 hoặc 14** (kiểu chữ đứng); lùi đầu dòng đoạn 1 cm hoặc 1,27 cm; khoảng cách đoạn tối thiểu 6 pt; giãn dòng đơn đến 1,5 lines. |
| **Đánh số trang** | Đánh bằng **chữ số Ả Rập** (cỡ 13-14, kiểu chữ đứng), **canh giữa lề trên** và **ẩn số trang 1**. |
| **Thể thức đầu trang** | Quốc hiệu (12-13 pt in hoa đậm) & Tiêu ngữ (13-14 pt đậm, gạch chân liền); Tên cơ quan (12-13 pt in hoa đậm, gạch dưới dài 1/3-1/2); Số/ký hiệu (13 pt đứng); Địa danh, ngày tháng năm (13-14 pt nghiêng, ngày < 10 và tháng 1, 2 thêm số 0). |

Mẫu HTML/CSS in A4 chuẩn đã được đính kèm sẵn tại `templates/mau-van-ban-a4-nd30.html`.


## 4. Dữ liệu đầu vào cần chuẩn bị

| Trường dữ liệu | Mô tả & Yêu cầu cụ thể |
| :--- | :--- |
| **Bên Đặt gia công & Bên Nhận gia công** | Thông tin pháp nhân, địa chỉ nhà máy sản xuất, giấy phép đủ điều kiện sản xuất (nếu hàng đặc thù). |
| **Sản phẩm & Quy cách kỹ thuật** | Tên sản phẩm, công thức/bản vẽ, tiêu chuẩn chất lượng, mẫu đối chứng (Golden Sample). |
| **Nguyên phụ liệu & Định mức** | Bên nào cung cấp nguyên liệu/bao bì, định mức tiêu hao và tỷ lệ hao hụt cho phép. |
| **Đơn giá gia công & MOQ** | Đơn giá trên mỗi đơn vị sản phẩm, số lượng đặt hàng tối thiểu (MOQ), tiến độ giao hàng. |
| **Tiêu chuẩn QC & Khuôn mẫu** | Tiêu chuẩn kiểm tra chất lượng (AQL), quyền sở hữu khuôn/trục in, xử lý hàng lỗi/hàng dư. |

**Mẫu JSON đầu vào (`input.json`):**
```json
{
  "Bên Đặt gia công & Bên Nhận gia công": "<Thông tin pháp nhân, địa chỉ nhà máy sản xuất, g>",
  "Sản phẩm & Quy cách kỹ thuật": "<Tên sản phẩm, công thức/bản vẽ, tiêu chuẩn chất >",
  "Nguyên phụ liệu & Định mức": "<Bên nào cung cấp nguyên liệu/bao bì, định mức ti>",
  "Đơn giá gia công & MOQ": "<Đơn giá trên mỗi đơn vị sản phẩm, số lượng đặt h>",
  "Tiêu chuẩn QC & Khuôn mẫu": "<Tiêu chuẩn kiểm tra chất lượng (AQL), quyền sở h>"
}
```

## 5. Quy trình thực hiện chi tiết từng bước

### Bước 1: Xác định hình thức OEM hay ODM và Quyền sở hữu trí tuệ
  - Làm rõ Bên Đặt gia công sở hữu hoàn toàn nhãn hiệu, thiết kế bao bì, công thức (OEM) hay mua quyền sử dụng công thức nền của nhà máy (ODM).
  - Quy định Bên Nhận gia công chỉ được gắn nhãn hiệu lên đúng số lượng đơn hàng, nghiêm cấm sản xuất dư để tự tiêu thụ hoặc bán cho bên thứ ba.

### Bước 2: Quy định Nguyên phụ liệu, Định mức hao hụt và Khuôn mẫu
  - Nếu Bên Đặt gia công cấp nguyên liệu/bao bì: Quy định thủ tục bàn giao, kiểm đếm, trách nhiệm bảo quản và thu hồi phế liệu/nguyên liệu dư.
  - Quy định rõ quyền sở hữu khuôn ép, trục in do Bên Đặt gia công trả tiền chế tạo và nghĩa vụ hoàn trả khuôn khi chấm dứt hợp đồng.

### Bước 3: Thiết lập chuẩn Mẫu đối chứng (Golden Sample) và Kiểm tra QC
  - Ký xác nhận niêm phong Mẫu chuẩn (Golden Sample) làm cơ sở đối chiếu khi nghiệm thu lô hàng.
  - Quy định quyền kiểm tra tại xưởng (In-line QC) và kiểm tra trước giao hàng (Final QC theo chuẩn AQL), cách xử lý lô hàng không đạt (tái chế, loại bỏ hay giảm giá).

### Bước 4: Phân định trách nhiệm Pháp lý sản phẩm và Công bố chất lượng
  - Làm rõ bên nào đứng tên trên hồ sơ công bố sản phẩm, kiểm nghiệm và chịu trách nhiệm khi cơ quan quản lý thị trường kiểm tra.
  - Quy định nghĩa vụ bồi hoàn của nhà máy nếu sản phẩm gây thiệt hại cho người tiêu dùng do lỗi sản xuất sai công thức hoặc nhiễm tạp chất.

### Bước 5: Xử lý Hàng lỗi, Hàng tồn dư và Điều khoản Không cạnh tranh
  - Bắt buộc tiêu hủy bao bì, tem nhãn mang thương hiệu Bên Đặt gia công bị lỗi hoặc in dư dưới sự giám sát (có biên bản hủy).
  - Bổ sung điều khoản bảo mật công thức và không sản xuất sản phẩm tương tự gây nhầm lẫn cho đối thủ cạnh tranh trực tiếp (trong phạm vi hợp lý).

## 6. Công thức, Định mức & Quy tắc kiểm soát

- Kiểm soát hao hụt: Tổng nguyên liệu xuất = (Số lượng thành phẩm x Định mức) + Hao hụt trong hạn mức (%) + Nguyên liệu dư trả lại.
- Nguyên tắc hàng mang nhãn hiệu: Mọi sản phẩm lỗi mang logo Bên Đặt gia công tuyệt đối không được nhà máy tự ý thanh lý ra thị trường.
- Cơ chế bồi thường khuôn mẫu: Nếu nhà máy làm hỏng hoặc giữ trái phép khuôn của khách hàng, phải bồi thường 100% chi phí làm khuôn mới và thiệt hại ngừng sản xuất.

## 7. Lỗi thường gặp & Checklist nghiệm thu

### Lỗi thực tế cần tránh
- [!] Không ký niêm phong Mẫu chuẩn (Golden Sample) dẫn đến tranh cãi cảm tính về màu sắc, mùi hương, độ hoàn thiện khi giao hàng.
- [!] Quên quy định quyền sở hữu trục in/khuôn mẫu và thủ tục tiêu hủy bao bì thừa, dẫn đến hàng giả/hàng tuồn ra chợ.
- [!] Không phân định trách nhiệm giữa lỗi công thức (của Bên Đặt) và lỗi quy trình sản xuất/vệ sinh (của Nhà máy).

### Checklist đầu ra bắt buộc
- [ ] Hợp đồng gia công OEM/ODM hoàn chỉnh điều khoản sản xuất, QC và sở hữu trí tuệ.
- [ ] Phụ lục Tiêu chuẩn kỹ thuật, Định mức nguyên liệu và Tỷ lệ hao hụt cho phép.
- [ ] Quy trình kiểm tra chất lượng (QC/AQL), xử lý hàng lỗi và biên bản tiêu hủy bao bì thừa.
- [ ] Điều khoản bảo mật công thức và quyền thu hồi khuôn mẫu.

## 8. Hướng dẫn Cài đặt & Cấu trúc Kho

### Cài đặt trực tiếp vào dự án / công cụ AI
```bash
git clone https://github.com/vbc-official/ctr-oem-processing-contract.git
```

- **Antigravity Plugin:** chép thư mục này vào `%USERPROFILE%\.gemini\config\plugins\ctr-oem-processing-contract` (Windows) hoặc `~/.gemini/config/plugins/ctr-oem-processing-contract` (macOS/Linux).
- **Standalone Skill (Antigravity / Claude Code / Codex / Cursor / Gemini CLI):** chép `skills/ctr-oem-processing-contract/` vào `.agents/skills/ctr-oem-processing-contract` hoặc `.claude/skills/ctr-oem-processing-contract`.

### Cấu trúc tệp trong Repository
```text
ctr-oem-processing-contract/
├── SKILL.md                              # Hướng dẫn chuẩn cho AI Agent (YAML + 6 mục)
├── skills/ctr-oem-processing-contract/SKILL.md         # Bản tương thích Plugin/Agents
├── plugin.json                           # Metadata Antigravity Plugin
├── README.md                             # Tài liệu hướng dẫn đầy đủ
├── templates/mau-van-ban-a4-nd30.html  # Mẫu in A4 chuẩn NĐ 30/2020/NĐ-CP
└── assets/icon.svg
```

## Giấy phép

MIT License - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
