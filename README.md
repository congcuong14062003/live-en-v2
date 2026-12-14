# Quiz tiếng Anh: điền từ còn thiếu

Bản quiz ngữ pháp dựa trên giao diện và luồng tự chạy của `D:\live-en`, nằm riêng tại `D:\live-en-v2`. Dùng cổng **8096**, có thể chạy cùng bản từ vựng cũ trên cổng 8095.

## Chạy trên máy tính

1. Nhấp đúp **START_QUIZ.bat**. Quiz tự chạy và mở trình duyệt; giữ cửa sổ server mở.
2. Màn quiz: http://127.0.0.1:8096/live.html
3. Trang điều khiển: http://127.0.0.1:8096/admin.html hoặc nhấp **OPEN_ADMIN.bat**.
4. Thêm Browser Source trong OBS / TikTok LIVE Studio với URL màn quiz, kích thước **1080 × 1920**.
5. Khi tài khoản đã LIVE, nhập username ở phần **Bình luận TikTok LIVE** trong admin rồi bấm **Kết nối**. Mặc định điền `studytomaster.site`; đổi nếu phát bằng tài khoản khác. Chờ trạng thái **Đã kết nối**.
6. Nhờ tài khoản khác bình luận A/B/C/D. Bộ đếm **Đã nhận bình luận thật** phải tăng; bảng điểm xuất hiện trên màn quiz ngay khi có người đúng.

Trên máy hiện tại có sẵn Node.js trong `runtime/node.exe` và đã cài thư viện đọc bình luận. Thư mục `runtime` và `node_modules` không đưa lên Git. Khi tải bản từ GitHub sang máy khác, cài Node.js 24, chạy `npm ci`, rồi mở `START_QUIZ.bat` hoặc chạy `npm start`. Các file giọng đọc đã có sẵn trong repo.

## Dạng câu hỏi

Ví dụ: **She ____ to school every day.** Các lựa chọn gồm `goes`, `go`, `going`, `gone`, xáo vị trí A–D mỗi câu.

- **2.000 câu**: A1 **334**, A2 **334**, B1 **333**, B2 **333**, C1 **333**, C2 **333**; cấp độ chỉ mang tính tham khảo.
- Mỗi câu có một chỗ trống, bốn lựa chọn, giải thích ngắn bằng tiếng Việt.
- Mặc định **15 giây suy nghĩ**, **6 giây hiện đáp án**. Khi hết giờ, đáp án tô xanh, từ đúng điền vào câu và hiện lời giải.
- Đọc câu hoàn chỉnh bằng file giọng tiếng Anh có sẵn; giữ nhạc nền, tiếng báo thời gian, chuông như bản gốc. Nhạc tự nhỏ xuống khi đọc đáp án.
- Xáo toàn bộ câu hỏi; mỗi câu xuất hiện một lần trước khi xáo lượt tiếp theo. Không lặp câu ngay tại điểm nối hai lượt. Các từ đáp án có thể lặp trong những câu khác nhau.
- Giữ 120 câu gốc, thêm 1.880 câu từ **156 nhóm cấu trúc** với nhiều khung và ngữ cảnh. Bao phủ các nhóm chính: thì động từ, mạo từ, số ít/số nhiều, đại từ, sở hữu, lượng từ, giới từ, so sánh, trạng từ, khuyết thiếu, V-ing/to V, điều kiện, bị động, tường thuật, quan hệ, phân từ, liên từ, đảo ngữ, giả định, nhấn mạnh, nhượng bộ, phép thế và tỉnh lược.
- Người xem bình luận A, B, C hoặc D để ghi điểm. Màn live có bục top 3 phía trên câu hỏi (hạng nhì bên trái, hạng nhất ở giữa, hạng ba bên phải), kèm avatar, tên và điểm; các vị trí chưa có người chơi hiện “Chưa có điểm”. Bảng điểm và ba bình luận gần đây vẫn nằm bên dưới; admin hiện bảng xếp hạng top 10.
- Giữ nguyên chữ hoa/chữ thường của từ để đọc được câu đúng ngữ pháp.

Trang điều khiển cho phép tạm dừng, tiếp tục, hiện đáp án ngay, chuyển câu, dừng và bắt đầu lại. Thời gian suy nghĩ chỉnh từ 3–60 giây, **Hiện đáp án + bù trễ** từ 1–20 giây. Thời gian mới áp dụng khi bấm **Bắt đầu / Làm lại**, thao tác này cũng xáo lại ngân hàng và xóa bảng điểm. Khởi động lại server dùng thời gian mặc định.

## Chấm điểm bình luận và bù trễ LIVE

- Theo luật của `D:\live-tiktok`: người đúng đầu tiên được **13 điểm**, người đúng tiếp theo được **10 điểm**; mỗi tài khoản chỉ được cộng một lần trong mỗi câu.
- Chấp nhận `A`, `a`, `a!`, `B.` hoặc `C?`, không phân biệt hoa/thường. Chỉ nhận một chữ A–D và tối đa một dấu `.`, `!`, `?` ở cuối; không chấm nguyên từ/cụm từ tiếng Anh.
- **Khi đang hiện đáp án và đếm ngược chuyển câu, bình luận đúng vẫn được tính điểm cho chính câu đó.** Mặc định cửa sổ này dài 6 giây. Nếu người đúng đầu tiên xuất hiện trong cửa sổ này, họ vẫn nhận 13 điểm.
- Một người đã được điểm trước lúc hiện đáp án sẽ không được cộng thêm nếu bình luận lại ở cửa sổ bù trễ. Người chọn sai được phép thử lại.
- Tính theo thời điểm server nhận bình luận. Hết thời gian hiện đáp án hoặc bấm **Câu tiếp**, bình luận mới được xét theo câu mới. Không gán bình luận về câu cũ sau mốc này, không tự đo độ trễ hình ảnh của từng người xem.
- **Tạm dừng** đóng chấm điểm và giữ nguyên thời gian còn lại; **Tiếp tục** mở lại. **Dừng** giữ bảng điểm và kết nối chat. Điểm cộng dồn trong phiên chạy liên tục, không tự chia hiệp. **Bắt đầu / Làm lại** đặt lại điểm.
- **Xóa điểm** làm sạch bảng điểm/bình luận, nhưng không mở lại quyền cộng điểm của người đã được tính ở câu đang chạy. Sang câu mới, mọi người có thể được điểm lại.
- **Gửi thử** trong admin dùng đúng luật chấm điểm, chỉ chạy nội bộ và không gửi bình luận lên TikTok. Nó không làm tăng bộ đếm bình luận thật. Dùng tên thử khác nhau để giả lập nhiều người; xóa điểm hoặc bắt đầu lại trước buổi LIVE.

Kết nối dùng `tiktok-live-connector` **2.5.0**, cùng phiên bản dự án mẫu, cần Internet và tài khoản đang LIVE. Đây là thư viện không chính thức, có thể lỗi khi TikTok hoặc dịch vụ ký thay đổi. Không nhập mật khẩu/cookie TikTok. App bỏ qua bình luận cũ lúc mới nối, lọc sự kiện trùng và tự thử kết nối lại sau 15 giây khi mất mạng. Bấm **Ngắt kết nối** để dừng thử lại.

Admin hiển thị số bình luận thật, bình luận gần nhất và lý do được/không được điểm. **Độ trễ TikTok → app** là ước tính từ timestamp sự kiện đến thời điểm server nhận, không phải toàn bộ độ trễ video LIVE. Nếu bộ đếm vẫn bằng 0, kiểm tra username, trạng thái kết nối và tài khoản có đang LIVE; tăng thời gian bù trễ không sửa được kết nối chưa nhận bình luận.

## Mở trên điện thoại

Đóng cửa sổ server hiện tại, rồi mở **START_QUIZ_PHONE.bat**. Kết nối điện thoại và máy tính vào cùng mạng Wi-Fi/LAN. Trên điện thoại, mở địa chỉ **DIEN THOAI (Wi-Fi / Ethernet)** in trong cửa sổ server, ví dụ `http://192.168.1.10:8096/live.html`.

Không dùng `127.0.0.1` trên điện thoại. Nếu Windows Firewall hỏi, cho phép trên mạng Private / Riêng tư. Trang điều khiển và lệnh điều khiển chỉ truy cập từ máy tính qua `127.0.0.1`. Chế độ này không tạo liên kết dùng qua 4G/5G.

## Âm thanh

Bấm **Bật âm thanh** một lần trên màn quiz nếu trình duyệt chặn tự phát. Nhạc, chuông, tiếng đếm và giọng đọc đều qua cùng một luồng Web Audio. Không dùng chức năng đọc văn bản của trình duyệt. File giọng đọc được đóng kèm trong `assets/voices`, hoạt động khi không có Internet, kể cả trên máy không cài giọng đọc tiếng Anh.

Thêm `?volume=0.5` vào URL để giảm âm lượng, hoặc `?mute=1` để tắt toàn bộ âm thanh. Khung xem thử trong trang điều khiển luôn tắt tiếng. Chỉ mở một màn có âm thanh để tránh trùng tiếng. Nút bật âm thanh chỉ xuất hiện khi trình duyệt thực sự tạm khóa luồng âm thanh; lỗi tải file không được xem là yêu cầu bật lại.

Nếu dùng Browser Source trong OBS, bật **Control audio via OBS** để nguồn quiz xuất hiện trong Audio Mixer. Muốn nghe cả trên máy và trên live, đặt **Audio Monitoring → Monitor and Output** cho nguồn này trong Advanced Audio Properties. Nếu dùng thu âm thanh máy tính, kiểm tra đúng thiết bị phát đang được thu. Nút bật âm thanh cần được bấm trong chính Browser Source qua **Interact** nếu nguồn đó yêu cầu, vì tab trình duyệt bên ngoài là một màn riêng.

Sau khi cập nhật bản sửa âm thanh, đóng server cũ, mở lại `START_QUIZ.bat` và tải lại màn quiz / Browser Source để nhận mã mới.

## Bổ sung câu hỏi và kiểm tra

Nguồn biên soạn gồm `data/questions-core.tsv` (120 câu gốc) và `tools/grammar/A1.js` đến `C2.js` (các nhóm cấu trúc/ngữ cảnh bổ sung). Sau khi sửa nguồn, chạy **`npm run build:questions`**, rồi **BUILD_VOICES.bat** và khởi động lại server. File `data/questions.tsv` là bản xuất để ứng dụng đọc; thao tác build sẽ tạo lại file này.

**`npm run check:questions`** kiểm tra bản xuất khớp nguồn biên soạn, đủ 2.000 câu và không trùng. File `data/question-bank-manifest.json` ghi phân bố cấp độ, nhãn chủ điểm và số câu từng nhóm. Các nhãn có thể là những cách dùng khác nhau của cùng một chủ điểm; không coi chúng là các quy tắc hoàn toàn tách biệt.

Có sẵn **2.001 file giọng đọc** (2.000 câu + một câu thử). BUILD_VOICES chỉ tạo lại các file thay đổi; tốc độ được chỉnh vừa đủ để câu đọc xong trong 6 giây hiện đáp án mặc định. Việc tạo mới giọng đọc dùng giọng tiếng Anh đã cài trên Windows; công cụ tự chọn giọng khả dụng. Xem [hướng dẫn dữ liệu](data/SOURCES.md) hoặc trang `/sources.html`. Ngân hàng cũ 4.000 từ không được dùng cho bản này.

Chạy `npm test` hoặc `runtime\node.exe --test test.js audio.test.js scoring.test.js tiktok.test.js` để kiểm tra dữ liệu, đếm ngược, thao tác điều khiển, xáo câu, HTTP/LAN, âm thanh, chấm điểm trong cửa sổ bù trễ và kết nối lại chat. Kiểm tra file WAV xác nhận mỗi câu đúng nội dung, có tín hiệu tiếng và đọc xong trong thời gian hiện đáp án mặc định. Các kiểm tra chat dùng sự kiện mô phỏng; cần tài khoản đang LIVE để kiểm tra bình luận TikTok thật.
