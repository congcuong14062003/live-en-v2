# Ngân hàng 2.000 câu điền từ

| Cấp độ tham khảo | Số câu |
| --- | ---: |
| A1 | 334 |
| A2 | 334 |
| B1 | 333 |
| B2 | 333 |
| C1 | 333 |
| C2 | 333 |
| **Tổng** | **2.000** |

Giữ nguyên 120 câu gốc, bổ sung 1.880 câu từ 156 nhóm cấu trúc/ngữ cảnh tự biên soạn. Mỗi nhóm bổ sung có ba khung câu và năm ngữ cảnh nguồn; công cụ chọn luân phiên để mọi nhóm đều được đại diện và cấp độ phân bố gần đều. Không nhân số câu chỉ bằng cách đổi tên người. Các biến thể trong cùng nhóm vẫn kiểm tra cùng một cấu trúc ngữ pháp.

Mỗi câu có một chỗ trống `____`, một đáp án, ba phương án nhiễu và giải thích ngắn bằng tiếng Việt. Xáo cả 2.000 câu và vị trí A–D khi chạy; dùng hết một lượt trước khi xáo lại. Không trùng câu trong ngân hàng. Không phải 2.000 quy tắc ngữ pháp riêng biệt, cũng không phải bộ đề đã được giáo viên/chứng chỉ CEFR thẩm định.

## Phạm vi nội dung

- A1: to be, hiện tại đơn/tiếp diễn, câu hỏi/phủ định, mạo từ, số nhiều, chỉ định, sở hữu, đại từ tân ngữ/phản thân, there is/are, can, giới từ thời gian, lượng từ, câu mệnh lệnh.
- A2: quá khứ đơn, bất quy tắc, was/were, so sánh, trạng từ, danh từ không đếm được, want/enjoy, giới từ + V-ing, tương lai will/going to, should/ought to/have to, mục đích, enough, tính từ ing/ed, nguyên nhân và tần suất.
- B1: hoàn thành/tiếp diễn/quá khứ hoàn thành, for/since/yet, điều kiện 0–3, bị động, quan hệ who/whose/which/where, câu hỏi đuôi, used to/be used to, tường thuật, câu hỏi gián tiếp, nhượng bộ và giới từ sau động từ.
- B2: hoàn thành tiếp diễn, tương lai tiếp diễn/hoàn thành/hoàn thành tiếp diễn, wish, điều kiện hỗn hợp, suy đoán và khuyết thiếu quá khứ, các dạng bị động, nhờ người làm, allow/make/prevent, quan hệ rút gọn, so sánh kép, lượng từ và liên từ tương liên.
- C1: đảo điều kiện, đảo ngữ phủ định/only, giả định chủ động/bị động, would rather/high time, phân từ hoàn thành, tường thuật bị động, quan hệ trang trọng, liên từ điều kiện, hòa hợp chủ vị, danh động từ hoàn thành, as if và cách diễn đạt thận trọng.
- C2: nhượng bộ trang trọng, giả định cố định, điều kiện ngầm, đảo ngữ mức độ, mệnh đề tuyệt đối, quan hệ có giới từ, mệnh đề nhấn mạnh, phép thế, tỉnh lược, lest, nguyên mẫu hoàn thành và các cụm giới từ trang trọng.

Các mức là gợi ý độ khó phục vụ quiz, không phải nhãn CEFR chính thức cho từng câu. Danh mục tham khảo cách tổ chức chủ điểm của [British Council](https://learnenglish.britishcouncil.org/free-resources/grammar) và [Cambridge English Grammar Today](https://dictionary.cambridge.org/grammar/british-grammar/word-order-and-focus_1). Câu hỏi/ngữ cảnh được soạn cho dự án, không chép bộ bài tập từ các trang này.

Giao diện, ảnh, âm thanh nền và phông chữ kế thừa `D:\live-en` do người dùng cung cấp; không dùng ngân hàng 4.000 từ để tự ghép câu ngữ pháp.

## Nguồn biên soạn và cách cập nhật

1. Câu gốc: `data/questions-core.tsv`.
2. Câu bổ sung: `tools/grammar/A1.js` đến `C2.js`. Mỗi lời gọi `g` ghi chủ điểm, bốn lựa chọn (đáp án trước), lời giải, ba khung câu và năm ngữ cảnh.
3. `{0}`, `{1}` trong khung nhận các phần ngữ cảnh phân cách bằng `~`; các khung/ngữ cảnh phân cách bằng `|`.
4. Chạy `npm run build:questions` để xuất `data/questions.tsv` và `data/question-bank-manifest.json`, kiểm tra đủ 2.000 câu, không trùng, đúng một chỗ trống và bốn lựa chọn khác nhau.
5. Chạy `BUILD_VOICES.bat` rồi khởi động lại server. Nếu sửa câu mà chưa tạo lại giọng đọc, server từ chối phát file cũ sai nội dung.
6. Chạy `npm run check:questions` và `npm test`.

Bản TSV dùng UTF-8, đúng tám cột phân cách bằng tab: `level`, `topic`, `sentence`, `answer`, `wrong1`, `wrong2`, `wrong3`, `explanation`. Giữ câu không quá 120 ký tự, lựa chọn không quá 18 ký tự, lời giải không quá 150 ký tự để dễ đọc trên màn dọc. Không đặt tab/xuống dòng trong nội dung ô. Khi sửa lựa chọn, kiểm tra để chỉ có một phương án phù hợp trong ngữ cảnh, tránh cả hai cách nói đều chấp nhận được.

## Giọng đọc và kiểm tra

Có 2.000 câu hoàn chỉnh và một câu thử, tạo bằng Windows Speech, định dạng PCM WAV mono 22.050 Hz, 16 bit. `data/voice-manifest.json` ghi câu đọc, giọng, tốc độ và thời lượng. Công cụ dùng lại file có nội dung/giọng khớp; câu dài được điều chỉnh tốc độ để hoàn tất trong 5,6 giây, chừa thời gian tải/phát trong cửa sổ hiện đáp án mặc định 6 giây.

Ứng dụng chạy không cần dịch vụ TTS hoặc giọng đọc của trình duyệt. Server chỉ mở file đọc của câu đang hiện đáp án và câu thử; không công khai toàn bộ TSV hoặc manifest đáp án. Chấm điểm và bù trễ vẫn dùng thời gian server nhận bình luận, không phụ thuộc vào quá trình tạo file âm thanh.
