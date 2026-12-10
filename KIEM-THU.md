# Kết quả kiểm thử (10/12/2026)

## Đã kiểm tra thực tế
| Hạng mục | Cách kiểm tra | Kết quả |
|---|---|---|
| Tạo hồ sơ, chọn khối, bỏ qua/làm kiểm tra đầu vào, bản đồ, khóa/mở Level | Trình duyệt tự động (Chrome) | Chạy đúng; Level 2 mở sau khi Level 1 đạt ≥ 60 |
| Ghi âm và nghe lại | Chrome với micro giả lập | Ghi được, nút "Nghe lại giọng em" phát bản ghi |
| Lưu tiến trình | Tải lại trang | Hồ sơ và điểm còn nguyên |
| Giao diện điện thoại (390 px) | Ảnh chụp tự động | Không tràn ngang, các nút ≥ 44 px |
| Tải và chạy mô hình chấm | Trình duyệt thật trên máy Windows, trang GitHub Pages | Chạy được, có đa luồng; câu 11 giây chấm trong khoảng 5 giây |
| Chấm giọng bản ngữ đọc đúng câu (5 câu LibriSpeech) | So điểm | 84, 91, 91, 93, 97 |
| Cùng giọng đó nhưng so với câu khác (đọc sai nội dung) | So điểm | 17–34 điểm |
| Bài phát biểu dài khác hẳn nội dung (thử gian lận) | So với "very", "west", một câu Level | 0 điểm |
| Thuật toán căn chỉnh | `npm test` với dữ liệu giả lập: thay /θ/ bằng /t/, bỏ âm cuối /k/ | Phát hiện đúng âm sai, âm bị bỏ |

## Chưa kiểm tra được
- Giọng học sinh Việt Nam thật: cần thầy cô cho vài em thử để hiệu chỉnh ngưỡng điểm.
- Điện thoại thật (Android, iPhone): tốc độ chấm và bộ nhớ khi tải mô hình 175 MB.
- Độ chính xác của phần ngữ điệu (trọng âm, lên/xuống giọng): mới là ước lượng từ tín hiệu, chưa đối chiếu với giáo viên chấm.
