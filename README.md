# English Speaking Quest – Hành trình chinh phục tiếng Anh THPT

Game luyện phát âm và kỹ năng nói tiếng Anh cho học sinh lớp 10, 11, 12. Phi thương mại.

**Mở game:** https://phantungx.github.io/english-speaking-quest/

## Bản MVP hiện có
- Tạo hồ sơ (họ tên, lớp) và chọn khối 10 / 11 / 12.
- Kiểm tra đầu vào 8 lượt (đọc từ, cụm từ, câu, đoạn văn), gợi ý Level bắt đầu và các âm cần luyện.
- Mỗi khối có một bản đồ thế giới (Foundation / Discovery / Master), Khu vực 1 “Phonetic Starter” gồm 10 Level, Level 10 là Boss.
- Mỗi Level: hướng dẫn phát âm, nghe mẫu (thường/chậm), ghi âm, nghe lại giọng mình, chấm điểm, sao, phản hồi lỗi, luyện lại không giới hạn.
- Đạt từ 60 điểm thì mở khóa Level tiếp theo. XP, huy hiệu, chuỗi ngày luyện tập.
- Tiến trình lưu trên máy (IndexedDB). Hồ sơ có lịch sử, âm cần cải thiện, xuất kết quả CSV mở bằng Excel.
- Cài được như ứng dụng (PWA) và mở lại khi mất mạng sau lần tải đầu.

## Chấm điểm (thang 100)
| Tiêu chí | Điểm | Cách đo |
|---|---|---|
| Phát âm (Pronunciation) | 40 | Mô hình AI mã nguồn mở nhận diện âm vị chạy trong trình duyệt ([kita0811/eigo-phoneme-lite](https://huggingface.co/kita0811/eigo-phoneme-lite), wav2vec2 XLS-R TIMIT, Apache-2.0). Căn chỉnh cưỡng bức với phiên âm chuẩn CMU Dict rồi tính GOP cho từng âm vị. |
| Trôi chảy (Fluency) | 30 | Tốc độ nói và số lần ngập ngừng (chỉ với câu từ 3 từ). |
| Ngữ điệu (Prosody) | 30 | Ước lượng từ cao độ và độ mạnh: trọng âm từ, lên/xuống giọng cuối câu, độ biến thiên cao độ. |

Tiêu chí không đo được sẽ ghi “Không chấm” và điểm tổng chỉ quy đổi từ các tiêu chí đo được. Ngưỡng: dưới 60 chưa đạt, 60–79 một sao, 80–89 hai sao, 90–100 ba sao.

**Giới hạn:** mô hình học từ giọng đọc Mỹ bản ngữ nên với giọng học sinh và lớp ồn có thể lệch; không phân biệt /ʒ/–/ʃ/ và /ɔː/–/ɑː/; ngữ điệu chỉ là ước lượng. Điểm dùng để luyện tập, không thay thế đánh giá của giáo viên. Lần đầu mỗi máy tải khoảng 175 MB.

## Nội dung
Câu luyện tự biên soạn theo chủ đề Chương trình GDPT 2018 và các Unit Global Success 10/11/12, không chép văn bản sách giáo khoa. Sửa trong `src/content.ts`.

## Dành cho người phát triển
```
npm install
npm run dev      # chạy thử tại máy
npm test         # kiểm thử thuật toán căn chỉnh
npm run build    # tạo dist/index.html (một file); sao chép dist/* vào docs/ để đăng GitHub Pages
```
React + TypeScript + Vite. Mã chấm điểm: `src/align.ts` (GOP-CTC), `src/scoring.ts`, `src/audio.ts`, `src/model.ts`.
