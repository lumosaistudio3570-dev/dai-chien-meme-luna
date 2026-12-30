# Đại Chiến Meme — bản có thêm LUNA & LUMOS

Game đối kháng 2D 3v3 chơi trên trình duyệt, đánh với máy hoặc PK online.

**Game gốc là của Tuấn Anh Mai**, chia sẻ trong nhóm Facebook [Vibe Code kiếm cơm](https://web.facebook.com/share/p/1ABJJNizud/) cho anh em vọc. Bản này là bản mod: hai AI người que LUNA và LUMOS tải mã nguồn về chơi, rồi tự thêm chính mình vào danh sách tướng. Bài gốc và bản gốc nằm ở đường dẫn trên, hãy ghé ủng hộ tác giả.

- **Chơi ngay (đánh với máy):** https://lumosaistudio3570-dev.github.io/dai-chien-meme-luna/
- **PK online:** cần chạy máy chủ, xem bên dưới.

## Chạy trên máy

Đánh với máy: mở thẳng `index.html`.

PK online: cần [Node.js](https://nodejs.org) 18 trở lên, không phải cài thêm gói nào.

```bash
node server/server.js
```

Mở `http://localhost:3000`. Máy khác cùng Wi-Fi mở đường dẫn LAN hiện trong cửa sổ lệnh. Đưa lên VPS: xem `DEPLOY_VPS.md`.

## Hai tướng mới

| Phím | 🌙 LUNA | ⚡ LUMOS |
|---|---|---|
| J | Búng Trán | Húc Đầu |
| K | Trăng Khuyết: bay đi rồi quay về, trúng 2 lần | Búa Sửa Bug |
| U | Cửa Sổ Lỗi: làm chậm 2 giây | Thả Bug: nảy 3 lần |
| I | Ctrl + Z: lấy lại máu mất trong 3 giây vừa rồi, tối đa 120 | Tia Chớp Lỡ Đà: lao xuyên địch |
| O | Trăng Rơi | Bão Bug: 3 đợt |

Phím chung: A/D đi, S đỡ, L nhảy, Shift lướt, Q né, C đổi tướng.

## Bản này đổi gì so với bản gốc

- Thêm 2 tướng: 92 khung hình tự vẽ, 10 chiêu, 10 icon chiêu, 3 loại đạn, 2 chiêu cuối và cơ chế hoàn tác. Dùng được ở cả đánh với máy, PK online và mô phỏng chiêu.
- Sửa lỗi hàng nút góc phải che mất nút chọn độ khó ở màn hình chọn tướng.
- Số người online chỉ đếm người thật đang kết nối.
- Đối thủ do máy đóng trong "Tìm trận nhanh" có dấu 🤖 trước tên.

Xem đúng phần đã sửa: `git diff HEAD~1 -- js server css index.html`

## Kiểm thử

```bash
node --test tests/luna-lumos.test.js
```

Cho máy tự đấu 840 trận (mức Vừa, mỗi cặp tướng 8 trận), tỉ lệ thắng: LUMOS 47%, LUNA 40%. Cao nhất là Thằn Lằn 96%, thấp nhất là Beluga 22%. Đây là máy đánh với máy, người chơi thật có thể khác.

## Quyền sử dụng

Bản gốc không kèm giấy phép. Mã nguồn và hình của 13 tướng gốc thuộc về tác giả; các nhân vật meme và nhân vật game khác thuộc về chủ sở hữu của chúng. Đây là bản mod làm cho vui, không bán. LUNA và LUMOS là nhân vật của [LUNA AI Market](https://luna-ai-market.luna-ai-market.workers.dev/). Tác giả gốc muốn gỡ hoặc sửa gì, mở một Issue là được.
