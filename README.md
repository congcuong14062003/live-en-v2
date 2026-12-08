# Quiz tiếng Anh: điền từ còn thiếu

Bản quiz ngữ pháp dựa trên giao diện và luồng tự chạy của `D:\live-en`, nằm riêng tại `D:\live-en-v2`. Dùng cổng **8096**, có thể chạy cùng bản từ vựng cũ trên cổng 8095.

## Chạy trên máy tính

1. Nhấp đúp **START_QUIZ.bat**. Quiz tự chạy và mở trình duyệt; giữ cửa sổ server mở.
2. Màn quiz: http://127.0.0.1:8096/live.html
3. Trang điều khiển: http://127.0.0.1:8096/admin.html hoặc nhấp **OPEN_ADMIN.bat**.
4. Thêm Browser Source trong OBS / TikTok LIVE Studio với URL màn quiz, kích thước **1080 × 1920**.

Trên máy hiện tại có sẵn Node.js trong `runtime/node.exe`, không cần tải thư viện để chạy. Thư mục `runtime` không đưa lên Git. Khi tải bản từ GitHub sang máy khác, cài Node.js 24 rồi mở `START_QUIZ.bat` hoặc chạy `npm start`; ứng dụng không cần `npm install`. Các file giọng đọc đã có sẵn trong repo.

## Dạng câu hỏi

Ví dụ: **She ____ to school every day.** Các lựa chọn gồm `goes`, `go`, `going`, `gone`, xáo vị trí A–D mỗi câu.

- **120 câu**, 20 câu mỗi mức A1–C2; cấp độ chỉ mang tính tham khảo.
- Mỗi câu có một chỗ trống, bốn lựa chọn, giải thích ngắn bằng tiếng Việt.
- Mặc định **15 giây suy nghĩ**, **6 giây hiện đáp án**. Khi hết giờ, đáp án tô xanh, từ đúng điền vào câu và hiện lời giải.
- Đọc câu hoàn chỉnh bằng file giọng tiếng Anh có sẵn; giữ nhạc nền, tiếng báo thời gian, chuông như bản gốc. Nhạc tự nhỏ xuống khi đọc đáp án.
- Xáo toàn bộ câu hỏi; mỗi câu xuất hiện một lần trước khi xáo lượt tiếp theo. Không lặp câu ngay tại điểm nối hai lượt. Các từ đáp án có thể lặp trong những câu khác nhau.
- Các lựa chọn dùng để người xem tự suy nghĩ hoặc bình luận; ứng dụng không thu câu trả lời, tính điểm hay kết nối bình luận TikTok.
- Giữ nguyên chữ hoa/chữ thường của từ để đọc được câu đúng ngữ pháp.

Trang điều khiển cho phép tạm dừng, tiếp tục, hiện đáp án ngay, chuyển câu, dừng và bắt đầu lại. Thời gian suy nghĩ chỉnh từ 3–60 giây, hiện đáp án từ 1–20 giây. Thời gian mới áp dụng khi bấm **Bắt đầu / Làm lại**, thao tác này cũng xáo lại ngân hàng. Khởi động lại server dùng thời gian mặc định.

## Mở trên điện thoại

Đóng cửa sổ server hiện tại, rồi mở **START_QUIZ_PHONE.bat**. Kết nối điện thoại và máy tính vào cùng mạng Wi-Fi/LAN. Trên điện thoại, mở địa chỉ **DIEN THOAI (Wi-Fi / Ethernet)** in trong cửa sổ server, ví dụ `http://192.168.1.10:8096/live.html`.

Không dùng `127.0.0.1` trên điện thoại. Nếu Windows Firewall hỏi, cho phép trên mạng Private / Riêng tư. Trang điều khiển và lệnh điều khiển chỉ truy cập từ máy tính qua `127.0.0.1`. Chế độ này không tạo liên kết dùng qua 4G/5G.

## Âm thanh

Bấm **Bật âm thanh** một lần trên màn quiz nếu trình duyệt chặn tự phát. Nhạc, chuông, tiếng đếm và giọng đọc đều qua cùng một luồng Web Audio. Không dùng chức năng đọc văn bản của trình duyệt. File giọng đọc được đóng kèm trong `assets/voices`, hoạt động khi không có Internet, kể cả trên máy không cài giọng đọc tiếng Anh.

Thêm `?volume=0.5` vào URL để giảm âm lượng, hoặc `?mute=1` để tắt toàn bộ âm thanh. Khung xem thử trong trang điều khiển luôn tắt tiếng. Chỉ mở một màn có âm thanh để tránh trùng tiếng. Nút bật âm thanh chỉ xuất hiện khi trình duyệt thực sự tạm khóa luồng âm thanh; lỗi tải file không được xem là yêu cầu bật lại.

Nếu dùng Browser Source trong OBS, bật **Control audio via OBS** để nguồn quiz xuất hiện trong Audio Mixer. Muốn nghe cả trên máy và trên live, đặt **Audio Monitoring → Monitor and Output** cho nguồn này trong Advanced Audio Properties. Nếu dùng thu âm thanh máy tính, kiểm tra đúng thiết bị phát đang được thu. Nút bật âm thanh cần được bấm trong chính Browser Source qua **Interact** nếu nguồn đó yêu cầu, vì tab trình duyệt bên ngoài là một màn riêng.

Sau khi cập nhật bản sửa âm thanh, đóng server cũ, mở lại `START_QUIZ.bat` và tải lại màn quiz / Browser Source để nhận mã mới.

## Bổ sung câu hỏi và kiểm tra

Sửa `data/questions.tsv`, giữ đúng 8 cột phân cách bằng tab, chạy **BUILD_VOICES.bat** để tạo lại giọng đọc, rồi khởi động lại server. Việc tạo giọng đọc chỉ cần làm sau khi sửa câu hỏi; dùng giọng tiếng Anh đã cài trên Windows. Công cụ tự chọn giọng khả dụng nếu giọng ưu tiên không có. Xem [hướng dẫn dữ liệu](data/SOURCES.md) hoặc trang `/sources.html`. Ngân hàng cũ 4.000 từ không được dùng cho bản này.

Chạy `runtime\node.exe --test test.js audio.test.js` hoặc `npm test` để kiểm tra dữ liệu, đếm ngược, thao tác điều khiển, xáo câu, HTTP/LAN và hồi quy âm thanh. Kiểm tra file WAV xác nhận mỗi câu đúng nội dung, có tín hiệu tiếng và đọc xong trong thời gian hiện đáp án mặc định.
