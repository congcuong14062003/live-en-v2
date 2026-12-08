# Ngân hàng quiz điền từ

120 câu ví dụ và lời giải tiếng Việt được soạn riêng cho bản quiz ngữ pháp, gồm 20 câu mỗi mức A1, A2, B1, B2, C1, C2. Các mức chỉ là gợi ý độ khó, không phải chứng nhận CEFR. Không lấy câu từ ngân hàng từ vựng của bản cũ.

Giao diện, âm thanh, ảnh nền và phông chữ kế thừa dự án `D:\live-en` do người dùng cung cấp.

## Thêm câu hỏi

Mở `data/questions.tsv` bằng trình soạn thảo UTF-8. Dòng đầu là tên cột. Mỗi dòng tiếp theo gồm đúng 8 cột, phân cách bằng ký tự tab:

`level`, `topic`, `sentence`, `answer`, `wrong1`, `wrong2`, `wrong3`, `explanation`.

- `level`: A1, A2, B1, B2, C1 hoặc C2.
- `topic`: chủ điểm ngữ pháp, hiện khi giải thích đáp án.
- `sentence`: câu tiếng Anh, đúng một chỗ trống `____`.
- `answer`: từ hoặc cụm từ đúng, giữ nguyên chữ hoa/chữ thường phù hợp câu.
- `wrong1`–`wrong3`: ba phương án sai khác nhau; kiểm tra để không có hai đáp án chấp nhận được.
- `explanation`: quy tắc ngắn bằng tiếng Việt, nên dưới 140 ký tự.

Không đặt tab hoặc xuống dòng trong nội dung một ô. Giữ câu hỏi gọn (nên dưới 115 ký tự) và đáp án ngắn (nên dưới 18 ký tự) để dễ đọc trên màn livestream. Ứng dụng tự tính tổng số câu, xáo câu và xáo A–D. Chạy `BUILD_VOICES.bat` sau khi sửa để tạo lại file đọc câu, rồi khởi động lại server. Chạy `runtime\node.exe --test test.js audio.test.js` để kiểm tra cấu trúc dữ liệu, luồng quiz và giọng đọc.

Giọng đọc tạo sẵn bằng Windows Speech, giọng Microsoft Zira, định dạng PCM WAV mono 22.050 Hz, 16 bit. Có 120 câu hoàn chỉnh và một câu thử. Nội dung và tên giọng lưu ở `data/voice-manifest.json`; ứng dụng chạy chỉ cần các file WAV, không cần dịch vụ TTS hoặc giọng đọc của trình duyệt. Server chỉ phục vụ file đọc đáp án của câu đang được mở đáp án (và câu thử), không công khai toàn bộ ngân hàng âm thanh.

Server không công khai file TSV và mã ngân hàng. Trong lúc suy nghĩ, sự kiện quiz chỉ chứa câu có chỗ trống và các lựa chọn; câu hoàn chỉnh, đáp án và lời giải chỉ được gửi khi chuyển sang pha hiện đáp án.
