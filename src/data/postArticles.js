// Nội dung chi tiết của bài viết (Bài viết hữu ích, Góc cha mẹ, Hoạt động nổi bật).
// author: người viết (slug giáo viên trong home.js), keyPoints: ý chính đầu bài,
// event: thông tin sự kiện (bài hoạt động), gallery: ảnh, html: thân bài (h2 tạo mục lục tự động).
// Sau khi nối API, admin soạn các phần này trong trình soạn thảo.

const quote = (text, who) => `<blockquote>${text}<br/><strong>- ${who}</strong></blockquote>`;
const list = (items) => `<ul>${items.map((x) => `<li>${x}</li>`).join("")}</ul>`;
const steps = (items) => `<ol>${items.map(([b, t]) => `<li><strong>${b}:</strong> ${t}</li>`).join("")}</ol>`;
const table = (head, rows) =>
  `<table><thead><tr>${head.map((h) => `<th>${h}</th>`).join("")}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table>`;

export const postArticles = {
  // ===== Bài viết hữu ích =====
  "giup-con-yeu-doc-sach": {
    author: "nguyen-bao-ngoc",
    keyPoints: ["Đọc cùng con 15 phút mỗi tối, đều đặn quan trọng hơn đọc lâu", "Để con tự chọn sách theo sở thích", "Trò chuyện về nhân vật thay vì hỏi bài"],
    html: `<p>Thói quen đọc không hình thành sau một đêm. Theo quan sát của giáo viên tại CLB, những bạn đọc tốt nhất thường không phải bạn được ép đọc nhiều, mà là bạn được đọc <strong>vui</strong> và <strong>đều đặn</strong> từ nhỏ.</p>
<h2>1. Đọc cùng con mỗi tối</h2><p>Chọn một khung giờ cố định, ví dụ 20h30 - 20h45. Cha mẹ đọc một trang, con đọc một trang. Với các bạn lớp 1 - 2, cha mẹ có thể đọc chính, con đọc các đoạn hội thoại.</p>
<h2>2. Để con tự chọn sách</h2><p>Đưa con đến thư viện hoặc hiệu sách và cho con chọn 2 - 3 cuốn. Truyện tranh, sách khoa học thiếu nhi hay truyện cổ tích đều tốt, miễn là con <em>muốn</em> đọc.</p>
<h2>3. Trò chuyện về nhân vật</h2><p>Thay vì hỏi "Con hiểu bài chưa?", hãy hỏi:</p>${list(["Con thích nhân vật nào nhất? Vì sao?", "Nếu là bạn ấy, con sẽ làm gì?", "Con đoán chuyện gì sẽ xảy ra tiếp theo?"])}
<h2>4. Tạo góc đọc sách trong nhà</h2><p>Một chiếc kệ thấp vừa tầm tay con, một tấm thảm và đèn đủ sáng là đủ. Sách để ở nơi con dễ thấy sẽ được đọc nhiều hơn sách cất trong tủ.</p>
<h2>5. Làm gương cho con</h2><p>Trẻ bắt chước rất nhanh. Khi con thấy bố mẹ đọc sách thay vì xem điện thoại, con sẽ coi việc đọc là điều bình thường mỗi ngày.</p>
${quote("Mỗi cuốn sách con đọc xong là một lần con được khen. Chính lời khen ấy giữ con lại với trang sách.", "Cô Nguyễn Bảo Ngọc, giáo viên Tiếng Việt")}
<h2>Gợi ý sách theo độ tuổi</h2>${table(["Độ tuổi", "Loại sách phù hợp", "Thời gian đọc gợi ý"], [["6 - 7 tuổi", "Truyện tranh, truyện cổ tích ngắn", "10 - 15 phút"], ["8 - 9 tuổi", "Truyện thiếu nhi, sách khám phá", "15 - 20 phút"], ["10 - 11 tuổi", "Truyện dài, sách khoa học, danh nhân", "20 - 30 phút"]])}`,
  },
  "bi-quyet-viet-doan-van": {
    author: "nguyen-bao-ngoc",
    keyPoints: ["Câu chủ đề nêu rõ con sẽ viết về điều gì", "Mỗi ý triển khai đi kèm một ví dụ cụ thể", "Câu kết gắn với cảm xúc của con"],
    html: `<p>Nhiều phụ huynh lo lắng vì con "không biết viết gì" hoặc viết lan man. Thực ra, một đoạn văn hay ở tiểu học chỉ cần <strong>3 phần rõ ràng</strong>.</p>
<h2>Bước 1: Câu chủ đề</h2><p>Câu đầu tiên cho người đọc biết đoạn văn nói về điều gì. Ví dụ: <em>"Người em yêu quý nhất là bà nội."</em></p>
<h2>Bước 2: Triển khai ý</h2><p>Viết 3 - 5 câu, mỗi câu thêm một chi tiết. Hướng dẫn con dùng giác quan: con <strong>thấy</strong> gì, <strong>nghe</strong> gì, <strong>cảm thấy</strong> gì.</p>${list(["Hình dáng: Bà có mái tóc bạc như cước.", "Việc làm: Sáng nào bà cũng dậy sớm nấu xôi cho cả nhà.", "Kỷ niệm: Có lần em ốm, bà thức cả đêm quạt cho em."])}
<h2>Bước 3: Câu kết</h2><p>Câu kết nói lên tình cảm hoặc mong ước của con: <em>"Em mong bà luôn mạnh khoẻ để ở bên em thật lâu."</em></p>
<h2>Lỗi thường gặp và cách sửa</h2>${table(["Lỗi", "Ví dụ", "Cách sửa"], [["Lặp từ", "Bà em... Bà em... Bà em...", "Thay bằng: bà, người, ông bà..."], ["Câu quá dài", "Một câu 4 - 5 dòng", "Tách thành 2 câu ngắn"], ["Thiếu chi tiết", "Bà em rất tốt.", "Tốt như thế nào? Kể một việc cụ thể"]])}
${quote("Con viết hay khi con viết điều con thật sự thấy và thật sự thương.", "Cô Nguyễn Bảo Ngọc")}`,
  },
  "lo-trinh-on-thi-lop-10": {
    author: "nguyen-thu-ha",
    keyPoints: ["Ôn theo 3 giai đoạn, không dồn vào tháng cuối", "Mỗi tuần làm ít nhất 1 đề có bấm giờ", "Ghi sổ lỗi sai để không lặp lại"],
    html: `<p>Môn Ngữ văn thi vào lớp 10 kiểm tra cả kiến thức và kỹ năng viết. Một lộ trình rõ ràng giúp con không bị "ngợp" khi lượng bài nhiều.</p>
<h2>Giai đoạn 1: Củng cố kiến thức (tháng 9 - 12)</h2>${list(["Hệ thống các tác phẩm trọng tâm: tác giả, hoàn cảnh sáng tác, nội dung, nghệ thuật.", "Ôn tiếng Việt: biện pháp tu từ, thành phần câu, liên kết câu.", "Mỗi tuần viết 2 đoạn văn nghị luận xã hội 200 chữ."])}
<h2>Giai đoạn 2: Luyện kỹ năng làm bài (tháng 1 - 3)</h2>${list(["Luyện đọc hiểu với văn bản ngoài sách giáo khoa.", "Lập dàn ý nhanh trong 5 phút cho mỗi đề.", "Viết bài văn hoàn chỉnh, giáo viên chấm và nhận xét chi tiết."])}
<h2>Giai đoạn 3: Luyện đề tăng tốc (tháng 4 - 6)</h2>${list(["Làm đề hoàn chỉnh trong 120 phút, mỗi tuần 1 - 2 đề.", "Rà soát sổ lỗi sai trước mỗi buổi luyện đề.", "Giữ sức khoẻ, ngủ đủ giấc trong tháng cuối."])}
<h2>Phân bổ thời gian trong phòng thi</h2>${table(["Phần", "Thời gian gợi ý"], [["Đọc đề, gạch chân yêu cầu", "5 phút"], ["Đọc hiểu", "20 phút"], ["Đoạn văn nghị luận xã hội", "25 phút"], ["Bài văn nghị luận văn học", "60 phút"], ["Soát lỗi", "10 phút"]])}
${quote("Điểm cao không đến từ việc học thuộc văn mẫu, mà từ việc hiểu đề và viết bằng suy nghĩ của chính mình.", "ThS. Nguyễn Thu Hà")}`,
  },
  "eq-la-gi": {
    author: "do-thi-lan",
    keyPoints: ["EQ là khả năng hiểu và điều chỉnh cảm xúc", "EQ có thể rèn luyện qua hoạt động hằng ngày", "Trẻ có EQ tốt học tập và kết bạn dễ dàng hơn"],
    html: `<p><strong>Trí tuệ cảm xúc (EQ)</strong> là khả năng nhận biết, hiểu và điều chỉnh cảm xúc của bản thân, đồng thời thấu hiểu cảm xúc của người khác.</p>
<h2>5 thành phần của EQ</h2>${table(["Thành phần", "Biểu hiện ở trẻ"], [["Tự nhận thức", "Con biết mình đang vui, buồn hay tức giận"], ["Tự điều chỉnh", "Con bình tĩnh lại khi bị bạn trêu"], ["Động lực", "Con cố gắng dù bài khó"], ["Thấu cảm", "Con hỏi han khi thấy bạn buồn"], ["Kỹ năng xã hội", "Con biết hợp tác khi làm việc nhóm"]])}
<h2>Vì sao EQ quan trọng?</h2>${list(["Giúp trẻ tập trung học tốt hơn vì ít bị cảm xúc tiêu cực chi phối.", "Giúp trẻ kết bạn và giải quyết mâu thuẫn bằng lời nói.", "Giúp trẻ vượt qua áp lực thi cử và thất bại."])}
<h2>Cha mẹ có thể làm gì?</h2>${steps([["Gọi tên cảm xúc", "Con đang buồn vì không được đi chơi phải không?"], ["Chấp nhận cảm xúc", "Buồn là bình thường, mẹ hiểu."], ["Cùng tìm cách", "Mình có thể làm gì để con thấy tốt hơn?"]])}
${quote("Một đứa trẻ được lắng nghe sẽ biết lắng nghe người khác.", "Cô Đỗ Thị Lan, chủ nhiệm CLB kỹ năng EQ")}`,
  },
  "chia-se-va-dong-hanh": {
    author: "do-thi-lan",
    keyPoints: ["Cảm xúc ổn định là nền tảng của việc học", "Cha mẹ là người thầy EQ đầu tiên của con", "Mỗi ngày dành 10 phút hỏi con về cảm xúc"],
    html: `<p>Trong buổi chia sẻ với phụ huynh, đội ngũ giáo viên CLB đã trao đổi về mối liên hệ giữa cảm xúc và kết quả học tập của trẻ.</p>
<h2>Khi trẻ hiểu cảm xúc, trẻ học tốt hơn</h2><p>Một bạn nhỏ lo lắng sẽ khó tập trung vào bài. Khi con biết gọi tên nỗi lo và có cách bình tĩnh lại, con dành được nhiều năng lượng hơn cho việc học.</p>
<h2>3 thói quen nhỏ mỗi ngày</h2>${steps([["Hỏi đúng câu", "Hôm nay điều gì làm con vui nhất?"], ["Chia sẻ trước", "Cha mẹ kể cảm xúc của mình để con bắt chước."], ["Khen sự cố gắng", "Con đã rất kiên nhẫn với bài toán khó."]])}
<h2>Khi con nổi giận</h2><p>Đừng vội phạt. Hãy giúp con bình tĩnh trước bằng cách hít thở 3 lần cùng con, sau đó mới nói chuyện về việc đã xảy ra.</p>
${quote("Con không cần cha mẹ hoàn hảo. Con cần cha mẹ có mặt và lắng nghe.", "Cô Đỗ Thị Lan")}`,
  },

  // ===== Góc cha mẹ =====
  "dong-hanh-cung-con-mua-thi": {
    author: "le-thu-trang",
    keyPoints: ["Giữ nhịp sinh hoạt đều đặn, ngủ đủ 8 tiếng", "Hỏi con cần gì thay vì nhắc học liên tục", "Không so sánh con với bạn khác"],
    html: `<p>Mùa thi là giai đoạn căng thẳng với cả con và cha mẹ. Sự đồng hành đúng cách giúp con giữ được tinh thần tốt nhất trước kỳ thi.</p>
<h2>Những điều nên làm</h2>${list(["Giữ giờ ăn, giờ ngủ cố định; bữa sáng đầy đủ.", "Cùng con lập thời gian biểu ôn tập, xen kẽ nghỉ ngơi.", "Hỏi: <em>Con cần bố mẹ giúp gì không?</em>", "Cho con vận động nhẹ 20 - 30 phút mỗi ngày."])}
<h2>Những điều nên tránh</h2>${list(["So sánh con với anh chị hoặc con nhà hàng xóm.", "Đặt mục tiêu điểm số quá cao.", "Nhắc chuyện thi cử trong mọi bữa ăn."])}
<h2>Dấu hiệu con đang quá áp lực</h2>${table(["Dấu hiệu", "Cha mẹ nên"], [["Mất ngủ, ăn kém", "Giảm bớt giờ học thêm, cho con nghỉ ngơi"], ["Cáu gắt, dễ khóc", "Lắng nghe, không phán xét"], ["Nói 'con chắc trượt mất'", "Nhắc con về những tiến bộ đã đạt được"]])}
${quote("Kỳ thi chỉ là một chặng. Điều con nhớ lâu nhất là cha mẹ đã ở bên con thế nào.", "ThS. Lê Thu Trang, chuyên viên tâm lý học đường")}`,
  },

  // ===== Hoạt động nổi bật =====
  "clb-ngoai-ngu": activity({
    author: "vu-hoang-nam", time: "Chiều thứ Bảy hằng tuần", place: "Phòng sinh hoạt chung, CLB Ngôn ngữ và EQ", who: "Học sinh lớp 3 - 9", count: "40 học sinh",
    gallery: ["/uploads/media/activity-1-fec92223.jpg", "/uploads/media/post-1-85bc8621.jpg", "/uploads/media/activity-2-ef14e37f.jpg"],
    intro: "Câu lạc bộ ngoại ngữ là nơi các con được nói, được sai và được sửa trong không khí vui vẻ, không áp lực điểm số.",
    parts: [["Chào hỏi bằng 3 thứ tiếng", "Mỗi bạn giới thiệu tên, tuổi và sở thích bằng tiếng Việt, tiếng Anh và tiếng Pháp."], ["Góc văn hoá", "Các nhóm tìm hiểu một quốc gia và trình bày về món ăn, lễ hội, lá cờ."], ["Trò chơi từ vựng", "Đoán từ qua hình ảnh và hành động, đội thắng nhận sticker."]],
    result: ["100% học sinh tự tin giới thiệu bản thân bằng tiếng Anh", "Mỗi bạn học thêm 15 - 20 từ mới mỗi buổi"],
    voice: ["Con thích nhất phần nói tiếng Pháp, lúc đầu con ngại nhưng các bạn đều cổ vũ.", "Bạn Minh Khang, lớp 5"],
  }),
  "gio-hoc-cam-xuc": activity({
    author: "do-thi-lan", time: "Thứ Tư hằng tuần, 17h30 - 19h00", place: "Lớp Kỹ năng EQ", who: "Học sinh lớp 1 - 5", count: "24 học sinh",
    gallery: ["/uploads/media/activity-2-ef14e37f.jpg", "/uploads/media/post-3-46223e5e.jpg", "/uploads/media/corner-4-54839b0d.jpg"],
    intro: "Giờ học cảm xúc giúp các con biết gọi tên cảm xúc, bày tỏ suy nghĩ và lắng nghe bạn bè.",
    parts: [["Bánh xe cảm xúc", "Mỗi bạn chọn cảm xúc của mình hôm nay trên bánh xe màu và kể lý do."], ["Đóng vai", "Các nhóm diễn lại tình huống ở trường: bị bạn lấy đồ, bị điểm kém..."], ["Vòng tròn lắng nghe", "Một bạn nói, cả lớp nghe và nhắc lại điều bạn vừa chia sẻ."]],
    result: ["Học sinh gọi đúng tên 8 cảm xúc cơ bản", "Phụ huynh ghi nhận con chia sẻ nhiều hơn ở nhà"],
    voice: ["Con biết là khi giận thì hít thở trước rồi mới nói.", "Bạn Bảo An, lớp 2"],
  }),
  "ngay-hoi-abc-eq": activity({
    author: "nguyen-bao-ngoc", time: "Chủ nhật 13/09/2026, 8h00 - 11h00", place: "Sân trung tâm Cánh Cam", who: "Học sinh tiểu học và phụ huynh", count: "120 học sinh",
    gallery: ["/uploads/media/activity-3-69bbc5d4.jpg", "/uploads/media/activity-1-fec92223.jpg", "/uploads/media/corner-1-91dfe41d.jpg"],
    intro: "Ngày hội kết hợp ngôn ngữ và trí tuệ cảm xúc với các trạm trải nghiệm sáng tạo cho học sinh tiểu học.",
    parts: [["Trạm chữ cái", "Ghép chữ thành từ, thi đọc nhanh và đúng."], ["Trạm cảm xúc", "Vẽ khuôn mặt cảm xúc và kể một câu chuyện ngắn."], ["Trạm kể chuyện", "Phụ huynh và con cùng sáng tác một câu chuyện 5 câu."]],
    result: ["120 học sinh hoàn thành đủ 3 trạm", "30 câu chuyện được chọn đăng trên bảng tin CLB"],
    voice: ["Lần đầu tiên tôi cùng con sáng tác truyện, con rất hào hứng.", "Chị Thu Trang, phụ huynh lớp 2"],
  }),
  "le-khai-giang": activity({
    author: "pham-van-duc", time: "Thứ Bảy 05/09/2026, 8h00", place: "Hội trường trung tâm Cánh Cam", who: "Học sinh, phụ huynh và giáo viên", count: "Hơn 300 người tham dự",
    gallery: ["/uploads/media/corner-4-54839b0d.jpg", "/uploads/media/activity-3-69bbc5d4.jpg", "/uploads/media/activity-1-fec92223.jpg"],
    intro: "Lễ khai giảng năm học 2026 - 2027 chào đón học sinh khoá mới bằng chương trình văn nghệ và những phần quà ý nghĩa.",
    parts: [["Văn nghệ chào mừng", "Tiết mục múa, hát và kể chuyện do chính học sinh biểu diễn."], ["Phát biểu khai giảng", "Ban giám đốc chia sẻ định hướng năm học và lộ trình các khoá."], ["Trao quà và học bổng", "Trao 20 suất học bổng cho học sinh có thành tích tốt và hoàn cảnh khó khăn."]],
    result: ["20 suất học bổng được trao", "Khai giảng 18 lớp mới ở 3 cấp học"],
    voice: ["Con rất vui vì được gặp lại cô giáo và các bạn mới.", "Bạn Gia Huy, lớp 6"],
  }),
  "workshop-eq": activity({
    author: "do-thi-lan", time: "Thứ Bảy 12/09/2026, 9h00 - 11h00", place: "Phòng sinh hoạt chung", who: "Học sinh lớp 3 - 7", count: "36 học sinh",
    gallery: ["/uploads/media/post-3-46223e5e.jpg", "/uploads/media/activity-2-ef14e37f.jpg", "/uploads/media/post-2-ea6a913c.jpg"],
    intro: "Workshop giúp học sinh nhận biết, chia sẻ và điều chỉnh cảm xúc qua trò chơi thẻ cảm xúc.",
    parts: [["Thẻ cảm xúc", "Rút thẻ, diễn tả cảm xúc bằng nét mặt để cả nhóm đoán."], ["Nhật ký cảm xúc", "Mỗi bạn viết 3 dòng về một lần mình rất vui hoặc rất buồn."], ["Hộp bình tĩnh", "Cùng làm hộp đựng các cách giúp mình bình tĩnh: hít thở, uống nước, đếm đến 10."]],
    result: ["Mỗi học sinh mang về một hộp bình tĩnh", "Phụ huynh nhận tài liệu hướng dẫn đồng hành tại nhà"],
    voice: ["Con sẽ để hộp bình tĩnh trên bàn học.", "Bạn Khánh Linh, lớp 4"],
  }),
  "ngay-hoi-hoc-sinh": activity({
    author: "vu-hoang-nam", time: "Chủ nhật 23/08/2026, 8h00 - 16h00", place: "Sân trung tâm Cánh Cam", who: "Học sinh tất cả các cấp", count: "200 học sinh",
    gallery: ["/uploads/media/corner-4-54839b0d.jpg", "/uploads/media/activity-1-fec92223.jpg", "/uploads/media/activity-3-69bbc5d4.jpg"],
    intro: "Ngày hội học sinh là sân chơi để các con thử sức với trò chơi ngôn ngữ, thử thách đồng đội và gian hàng sáng tạo.",
    parts: [["Đấu trường chữ", "Giải ô chữ, thi đặt câu nhanh theo chủ đề."], ["Thử thách đồng đội", "Các đội vượt chướng ngại vật và giải mật thư."], ["Gian hàng sáng tạo", "Học sinh bán đồ thủ công tự làm, tiền gây quỹ tặng sách cho trường vùng cao."]],
    result: ["Quyên góp được 350 cuốn sách", "12 đội hoàn thành thử thách đồng đội"],
    voice: ["Đội con về nhì nhưng con học được cách nghe ý kiến của bạn.", "Bạn Hải Đăng, lớp 8"],
  }),
  "hoi-sach-mua-thu": activity({
    author: "nguyen-bao-ngoc", time: "Thứ Bảy 22/08/2026, 8h00 - 12h00", place: "Thư viện CLB", who: "Học sinh và phụ huynh", count: "150 lượt tham gia",
    gallery: ["/uploads/media/corner-1-91dfe41d.jpg", "/uploads/media/corner-2-7a895fa7.jpg", "/uploads/media/post-1-85bc8621.jpg"],
    intro: "Học sinh mang sách cũ đến trao đổi, cùng nhau đọc sách mới và giới thiệu cuốn sách mình yêu thích.",
    parts: [["Đổi sách", "Mỗi cuốn sách cũ đổi được một phiếu chọn sách mới."], ["Góc giới thiệu sách", "Học sinh trình bày 1 phút về cuốn sách mình thích nhất."], ["Đọc cùng nhau", "Giáo viên đọc truyện, các con cùng đoán đoạn kết."]],
    result: ["Hơn 400 cuốn sách được trao đổi", "45 học sinh giới thiệu sách trước các bạn"],
    voice: ["Con đổi được bộ truyện con tìm mãi không thấy.", "Bạn Thảo Vy, lớp 4"],
  }),
  "hung-bien-nhi": activity({
    author: "hoang-thi-mai", time: "Chủ nhật 16/08/2026, 8h30", place: "Hội trường trung tâm Cánh Cam", who: "Học sinh lớp 4 - 9", count: "32 thí sinh",
    gallery: ["/uploads/media/activity-1-fec92223.jpg", "/uploads/media/corner-3-9321b16d.jpg", "/uploads/media/activity-3-69bbc5d4.jpg"],
    intro: "Các con tự tin đứng trên sân khấu kể về quê hương bằng giọng văn của chính mình.",
    parts: [["Vòng kể chuyện", "Mỗi thí sinh có 3 phút kể về một địa danh, món ăn hoặc kỷ niệm ở quê."], ["Vòng ứng xử", "Trả lời câu hỏi bất ngờ của ban giám khảo trong 1 phút."], ["Trao giải", "Giải Nhất, Nhì, Ba và giải Giọng kể truyền cảm."]],
    result: ["32 thí sinh vượt qua nỗi sợ sân khấu", "8 giải thưởng được trao"],
    voice: ["Lúc lên sân khấu chân con run, nhưng nói xong con thấy rất tự hào.", "Bạn Ngọc Hân, lớp 6"],
  }),
  "trai-he-ky-nang": activity({
    author: "do-thi-lan", time: "3 ngày, 15 - 17/07/2026", place: "Khu trải nghiệm ngoại ô Hà Nội", who: "Học sinh lớp 3 - 8", count: "60 học sinh",
    gallery: ["/uploads/media/activity-2-ef14e37f.jpg", "/uploads/media/activity-3-69bbc5d4.jpg", "/uploads/media/post-3-46223e5e.jpg"],
    intro: "Ba ngày trải nghiệm với trò chơi đồng đội, lửa trại và những bài học thấu hiểu cảm xúc.",
    parts: [["Ngày 1: Làm quen", "Chia đội, đặt tên đội, xây dựng nội quy chung."], ["Ngày 2: Thử thách", "Vượt chướng ngại vật, nấu ăn theo đội, đêm lửa trại."], ["Ngày 3: Chia sẻ", "Viết thư cho bố mẹ, tổng kết và trao chứng nhận."]],
    result: ["60 học sinh tự lập 3 ngày xa nhà", "Mỗi con viết một lá thư gửi bố mẹ"],
    voice: ["Đọc thư con viết, cả nhà tôi đều xúc động.", "Anh Quốc Tuấn, phụ huynh lớp 5"],
  }),
  "gap-mat-phu-huynh": activity({
    author: "pham-van-duc", time: "Chủ nhật 19/07/2026, 9h00 - 11h00", place: "Hội trường trung tâm Cánh Cam", who: "Phụ huynh học sinh các lớp", count: "180 phụ huynh",
    gallery: ["/uploads/media/corner-4-54839b0d.jpg", "/uploads/media/post-2-ea6a913c.jpg", "/uploads/media/about-method-f8f7810b.jpg"],
    intro: "Giáo viên chia sẻ lộ trình học, cách theo dõi tiến bộ của con và lắng nghe mong muốn của phụ huynh.",
    parts: [["Giới thiệu lộ trình", "Mục tiêu từng giai đoạn của các khoá Tiểu học, THCS, THPT."], ["Cách theo dõi tiến bộ", "Sổ liên lạc điện tử, báo cáo hằng tháng và buổi gặp riêng với giáo viên."], ["Hỏi đáp", "Phụ huynh đặt câu hỏi trực tiếp với giáo viên chủ nhiệm."]],
    result: ["Phụ huynh nhận lộ trình học của từng lớp", "Lập nhóm liên lạc cho mỗi lớp"],
    voice: ["Tôi biết rõ con sẽ học gì trong cả năm, rất yên tâm.", "Chị Hồng Nhung, phụ huynh lớp 9"],
  }),
};

// Bài hoạt động: thông tin sự kiện + các phần chính + kết quả + cảm nhận
function activity({ author, time, place, who, count, gallery, intro, parts, result, voice }) {
  return {
    author,
    event: { time, place, who, count },
    gallery,
    keyPoints: result,
    html: `<p>${intro}</p>
<h2>Các hoạt động chính</h2>${steps(parts)}
<h2>Kết quả</h2>${list(result)}
<h2>Cảm nhận</h2>${quote(voice[0], voice[1])}`,
  };
}
