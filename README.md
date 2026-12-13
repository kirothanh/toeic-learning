# TOEIC 800+ trong 30 ngày (Reading + Writing)

Website học TOEIC tĩnh (HTML/CSS/JS thuần, không cần cài đặt, chạy offline) cho lộ trình **600 → 800+**, tập trung **Reading**, có thêm **từ vựng nhớ lâu bằng SRS** và **Writing**.

## Cách dùng

Mở https://kirothanh.github.io/toeic-learning/ (hoặc file `index.html` trên máy, không cần server).

**Cài như app (PWA):** mở link trên rồi chọn *Cài app* / *Thêm vào màn hình chính* (hướng dẫn ở trang Lộ trình).
Bản app có icon riêng, mở toàn màn hình và học được khi mất mạng với mọi trang/bài đã mở một lần.

Tiến độ được lưu trong trình duyệt (localStorage). Muốn chuyển sang máy khác thì vào **Lộ trình → Sao lưu tiến độ → Xuất dữ liệu**, rồi **Nhập dữ liệu** ở máy mới.

## Nội dung

| Trang | Nội dung |
|---|---|
| `index.html` | Lộ trình 30 ngày (4 tuần) có checklist, nhiệm vụ hôm nay, thống kê, lịch học 3h/ngày, phương pháp nhớ từ |
| `vocab.html` | **480 từ / 24 chủ đề** TOEIC: flashcard SRS (thuật toán SM-2 rút gọn), phát âm 🔊, 4 dạng luyện tập: *Gõ từ*, *Điền từ vào câu*, *Việt → Anh*, *Anh → Việt* |
| `grammar.html` | **14 chủ đề ngữ pháp Part 5**, lý thuyết ngắn + **229 câu** có giải thích tiếng Việt |
| `reading.html` | Chiến thuật & phân bổ thời gian, **6 đoạn Part 6** + **12 bài Part 7** (đơn, chuỗi tin nhắn, chat, đoạn đôi, đoạn ba), có bấm giờ |
| `stories.html` | **Đọc mở rộng**: 1 bài đọc mới vào thứ 2, 4, 6, mỗi lần một lĩnh vực (B2; thứ 6 là bài C1; trước 14/12 mỗi ngày có 3–5 bài), từ mới in đậm bấm để xem nghĩa, bảng từ (IPA, định nghĩa kiểu Cambridge, nghĩa Việt, từ đồng nghĩa), 4 câu đọc hiểu + 4 câu điền từ, nút đưa từ vào SRS. Bài mới được tạo tự động lúc 0h thứ 2, 4, 6 (trước 07/12 là mỗi ngày) |
| `today.html` | **Hôm nay**: danh sách việc trong ngày (ôn từ SRS, bộ luyện dạng hay sai, Luyện đề Part 5/6/7, bài đọc ôn từ, 1 bài Đọc mở rộng, nhiệm vụ Lộ trình; thêm Viết & Speaking), tự đánh dấu xong theo tiến độ, bấm để mở đúng chỗ, chuỗi ngày làm đủ. Là trang mở đầu khi cài app |
| `review.html` | **Ôn tập**: mỗi đêm 1 bài đọc dùng lại tối đa 25 từ bạn bấm Quên/Khó khi lật thẻ và từ vừa thêm vào SRS từ bài đọc (in đậm, bấm xem nghĩa), bài điền từ và chấm lại từng từ vào SRS; cộng 7 câu luyện cho mỗi dạng Part 5/6 bạn làm sai hôm trước (chỉ tạo khi có câu sai), kèm nhắc lý thuyết và thống kê dạng hay sai. Danh sách từ được đồng bộ lên `data/review/queue.json` bằng token GitHub cài ở trang Lộ trình |
| `practice.html` | **Luyện đề mỗi ngày**: mỗi đêm một bộ đúng format TOEIC (30 câu Part 5 có dịch tiếng Việt sau khi trả lời, 2 đoạn Part 6, 3 bài Part 7 có đoạn đôi/ba) + 10 câu Collocation (không tính vào thi thử, thêm được vào SRS), luyện từng phần có đáp án ngay hoặc thi thử bấm giờ, thống kê dạng Part 5 hay sai, câu sai vào Sổ lỗi sai |
| `daily-writing.html` | **Viết mỗi ngày**: 1 bài viết mẫu vào thứ 2, 4, 6, mỗi lần một dạng (email, nghị luận, kể chuyện…; trước 14/12 có 3 bài), cụm liên kết tô màu theo chức năng kèm cách dùng và dấu câu, phần "vì sao bài mạch lạc", bài tập chọn từ nối và nối câu, ô tự viết có tự tích cụm đã dùng và nút nhờ AI chấm |
| `speaking.html` | **Speaking**: 5 hội thoại mỗi ngày (2 ngắn, 2 vừa, 1 dài), cụm giao tiếp hay dùng in đậm, nghe hai giọng, shadowing, nhập vai có nhận diện giọng nói, Việt → Anh, ghi âm, bài tập tình huống |
| `writing.html` | Lý thuyết TOEIC Writing, 30 câu sắp xếp, 20 câu viết theo từ khóa, 24 câu sửa lỗi, 6 email, 6 essay (có bài mẫu/dàn ý), nhật ký từ vựng, nút **"Copy để nhờ AI chấm"** |
| `test.html` | Mini Test ngẫu nhiên (P5 + P6 + P7, bấm giờ, ước lượng điểm), Part 5 tốc độ (30 câu / 10 phút), **Sổ lỗi sai** tự động, lịch sử điểm |

## Đồng bộ giữa các thiết bị

Toàn bộ tiến độ (trừ cài đặt giao diện và bộ nhớ tạm tra từ) được gộp với `progress.json` trong repo **riêng tư** `kirothanh/toeic-progress`, bằng cùng token GitHub cài ở trang Lộ trình (token cần Contents: Read and write cho cả `toeic-learning` và `toeic-progress`). Mỗi mục (từng thẻ SRS, từng bài, từng câu sai…) ghi lại thời điểm sửa; khi gộp, bản sửa sau thắng, kể cả việc xóa. Điện thoại ghép bằng mã QR ở trang Lộ trình. Nút ☁️ trên thanh menu cho biết trạng thái và bấm để đồng bộ ngay.

## Cấu trúc

```
assets/style.css   giao diện (hỗ trợ sáng/tối, mobile)
assets/app.js      lưu trữ + đồng bộ tiến độ, quiz engine, SRS, phát âm
assets/vendor/qrcode.js  thư viện tạo mã QR (qrcode-generator, MIT) để ghép điện thoại
data/vocab.js      bộ từ vựng
data/grammar.js    lý thuyết + bài tập Part 5
data/reading.js    Part 6, Part 7, chiến thuật
data/writing.js    bài tập Writing
data/plan.js       lộ trình 30 ngày
data/stories/      bài Đọc mở rộng (json/NGÀY.json là bản gốc; NGÀY.js và index.js do script tạo ra)
scripts/stories.py kiểm tra + đóng gói bài đọc (context | validate FILE | build)
scripts/STORY_GUIDE.md  hướng dẫn cho tác vụ tự động tạo 1 bài (0h thứ 2, 4, 6)
data/dwriting/, data/speaking/   nội dung Viết mỗi ngày / Speaking (json/NGÀY.json là bản gốc)
scripts/daily_writing.py, scripts/speaking.py   kiểm tra + đóng gói (context | validate FILE | build)
scripts/WRITING_GUIDE.md, scripts/SPEAKING_GUIDE.md   hướng dẫn cho 2 tác vụ tự động lúc 0h
data/practice/, scripts/practice.py, scripts/PRACTICE_GUIDE.md   Luyện đề Part 5/6/7 mỗi ngày
data/review/, scripts/review.py, scripts/REVIEW_GUIDE.md         Ôn từ qua bài đọc (queue.json = danh sách từ đồng bộ từ trình duyệt)
assets/daily.js, assets/lookup.js   phần dùng chung của các tab hằng ngày; tra nghĩa mọi từ trong bài đọc
manifest.json, sw.js, assets/icons/   PWA: cài app + offline. Thêm trang mới thì thêm vào SHELL_FILES
                   trong sw.js và tăng VERSION.
```

Muốn thêm câu hỏi hoặc từ mới thì chỉ cần sửa các file trong `data/` theo đúng định dạng đang có.

## Phương pháp nhớ từ lâu

1. **Spaced Repetition (SRS):** ôn đúng lúc sắp quên (1 → 3 → 7 → 17 → 40 ngày…).
2. **Active Recall:** tự nhớ lại trước khi xem đáp án; chế độ *Gõ từ* là hiệu quả nhất.
3. **Ngữ cảnh + collocation + họ từ:** luôn học kèm câu ví dụ và word family.
4. **Tự đặt câu** mỗi ngày trong *Nhật ký từ vựng*.
