// Nội dung tài liệu học tập và đề thi (trình bày như tài liệu/đề thật).
// Ngữ liệu trong đề do trung tâm tự biên soạn. Sau khi nối API, admin soạn trong trình soạn thảo.

// ===== Khung đề thi =====
// header: đơn vị ra đề, exam: tên kỳ thi, time: thời gian làm bài
// reading: { passage, source, questions: [[câu hỏi, điểm]] }, writing: [[đề, điểm]], answers: [[câu, đáp án, điểm]]
// 0.5 -> "0,5" (đề thi Việt Nam dùng dấu phẩy thập phân)
const pt = (d) => String(d).replace(".", ",");

function examHtml({ header, exam, subject, time, reading, writing, answers, note }) {
  const qs = reading.questions.map(([q, d], i) => `<li><strong>Câu ${i + 1}</strong> (${pt(d)} điểm). ${q}</li>`).join("");
  const ws = writing.map(([q, d], i) => `<li><strong>Câu ${reading.questions.length + i + 1}</strong> (${pt(d)} điểm). ${q}</li>`).join("");
  const rows = answers.map(([c, a, d]) => `<tr><td>${c}</td><td>${a}</td><td>${d}</td></tr>`).join("");
  return `
<div class="exam-paper">
  <div class="exam-head">
    <div><strong>${header}</strong><br/><span>ĐỀ LUYỆN TẬP</span><br/><em>(Đề gồm 02 phần)</em></div>
    <div><strong>${exam}</strong><br/>Môn: <strong>${subject}</strong><br/>Thời gian làm bài: <strong>${time}</strong>, không kể thời gian giao đề</div>
  </div>
  <h2>PHẦN I. ĐỌC HIỂU (${pt(reading.points)} điểm)</h2>
  <p><em>Đọc văn bản sau và thực hiện các yêu cầu:</em></p>
  <blockquote class="exam-passage">${reading.passage}<footer>${reading.source}</footer></blockquote>
  <ol class="exam-questions">${qs}</ol>
  <h2>PHẦN II. VIẾT (${pt(writing.reduce((s, [, d]) => s + d, 0))} điểm)</h2>
  <ol class="exam-questions">${ws}</ol>
  <p class="exam-end">----- HẾT -----</p>
  <p><em>Thí sinh không được sử dụng tài liệu. Cán bộ coi thi không giải thích gì thêm.</em></p>
</div>
<details class="exam-answer">
  <summary>Đáp án và hướng dẫn chấm</summary>
  <table><thead><tr><th>Câu</th><th>Nội dung cần đạt</th><th>Điểm</th></tr></thead><tbody>${rows}</tbody></table>
  ${note ? `<p><strong>Lưu ý khi chấm:</strong> ${note}</p>` : ""}
</details>`;
}

// ===== Khung tài liệu =====
// toc: mục lục; sections: [[tiêu đề, html]]; practice: bài luyện tập cuối tài liệu
function docHtml({ intro, toc, sections, practice }) {
  return `
<p>${intro}</p>
<div class="doc-toc"><strong>Mục lục</strong><ol>${toc.map((x) => `<li>${x}</li>`).join("")}</ol></div>
${sections.map(([h, html]) => `<h2>${h}</h2>${html}`).join("")}
<h2>Phiếu luyện tập</h2>
<ol class="exam-questions">${practice.map((x) => `<li>${x}</li>`).join("")}</ol>
<p><em>Tài liệu do tổ chuyên môn CLB Ngôn ngữ và EQ biên soạn, dùng cho học sinh của trung tâm.</em></p>`;
}

// ===== Dữ liệu từng bài =====
// meta: thông tin hiện ở khung bên trên bài (loại, cấp học, môn, số trang / thời gian, số câu)
export const studyMaterials = {
  // ---------- Tài liệu Tiểu học ----------
  "bo-tai-lieu-tieng-viet-lop-3": {
    meta: { type: "doc", level: "Tiểu học", subject: "Tiếng Việt", grade: "Lớp 3", pages: 24, format: "PDF", year: "2026 - 2027" },
    content: docHtml({
      intro: "Bộ tài liệu gồm 4 chủ đề đọc hiểu gần gũi với học sinh lớp 3 và phiếu luyện viết đoạn văn, bám sát chương trình Tiếng Việt mới. Mỗi chủ đề có bài đọc, câu hỏi và gợi ý trả lời để phụ huynh cùng con ôn tập ở nhà.",
      toc: ["Chủ đề 1: Mái trường thân yêu", "Chủ đề 2: Gia đình của em", "Chủ đề 3: Thiên nhiên quanh em", "Chủ đề 4: Bạn bè và tình bạn", "Phiếu luyện viết đoạn văn"],
      sections: [
        ["Chủ đề 1: Mái trường thân yêu", `<p><strong>Bài đọc: Buổi sáng ở trường</strong></p><blockquote>Sáng nào Na cũng đến trường thật sớm. Bác bảo vệ mở cổng, mỉm cười chào Na. Sân trường còn ướt sương, mấy cây bàng xoè lá như những chiếc ô xanh. Na thích nhất là lúc tiếng trống vang lên, cả sân trường bỗng rộn rã tiếng cười nói.</blockquote><p><strong>Câu hỏi:</strong></p><ol><li>Na đến trường vào lúc nào?</li><li>Tìm từ ngữ tả cây bàng trong bài.</li><li>Vì sao Na thích lúc tiếng trống vang lên?</li></ol><p><strong>Gợi ý:</strong> Câu 2: “xoè lá như những chiếc ô xanh” (hình ảnh so sánh).</p>`],
        ["Chủ đề 2: Gia đình của em", `<p>Học sinh luyện kể về một người thân: giới thiệu người đó là ai, hình dáng, tính tình, việc làm em nhớ nhất và tình cảm của em.</p><table><thead><tr><th>Phần</th><th>Nội dung</th><th>Câu mẫu</th></tr></thead><tbody><tr><td>Mở đoạn</td><td>Giới thiệu người thân</td><td>Người em yêu quý nhất là bà nội.</td></tr><tr><td>Thân đoạn</td><td>Hình dáng, tính tình, việc làm</td><td>Bà có mái tóc bạc và giọng nói rất ấm.</td></tr><tr><td>Kết đoạn</td><td>Tình cảm của em</td><td>Em mong bà luôn mạnh khoẻ.</td></tr></tbody></table>`],
        ["Chủ đề 3: Thiên nhiên quanh em", `<p>Ôn tập biện pháp <strong>so sánh</strong> và <strong>nhân hoá</strong>.</p><ul><li>So sánh: <em>Mặt trăng tròn như cái đĩa bạc.</em></li><li>Nhân hoá: <em>Chị gió nhẹ nhàng vuốt tóc em.</em></li></ul><p><strong>Bài tập:</strong> Đặt 2 câu có hình ảnh so sánh tả cơn mưa, 1 câu có hình ảnh nhân hoá tả ông mặt trời.</p>`],
        ["Chủ đề 4: Bạn bè và tình bạn", `<p>Luyện đọc phân vai và trả lời câu hỏi về cách cư xử với bạn. Học sinh viết 3 - 4 câu kể về một lần em giúp đỡ bạn hoặc được bạn giúp đỡ.</p>`],
      ],
      practice: ["Viết đoạn văn 5 - 7 câu kể về một buổi học đáng nhớ.", "Tìm 5 từ chỉ đặc điểm của thầy cô giáo.", "Đặt câu theo mẫu “Ai thế nào?” nói về người bạn thân."],
    }),
  },
  "phieu-on-tap-tieng-viet-lop-5": {
    meta: { type: "doc", level: "Tiểu học", subject: "Tiếng Việt", grade: "Lớp 5", pages: 18, format: "PDF", year: "2026 - 2027" },
    content: docHtml({
      intro: "Tổng hợp kiến thức Luyện từ và câu lớp 5 theo 3 chuyên đề, mỗi chuyên đề có phần ghi nhớ ngắn gọn, ví dụ và bài tập vận dụng. Phù hợp ôn tập cuối học kỳ và chuẩn bị thi chuyển cấp.",
      toc: ["Từ đồng nghĩa, từ trái nghĩa", "Câu ghép và cách nối các vế câu", "Liên kết câu trong đoạn văn"],
      sections: [
        ["1. Từ đồng nghĩa, từ trái nghĩa", `<p><strong>Ghi nhớ:</strong> Từ đồng nghĩa là những từ có nghĩa giống nhau hoặc gần giống nhau. Từ trái nghĩa là những từ có nghĩa trái ngược nhau.</p><table><thead><tr><th>Từ</th><th>Đồng nghĩa</th><th>Trái nghĩa</th></tr></thead><tbody><tr><td>siêng năng</td><td>chăm chỉ, cần cù</td><td>lười biếng</td></tr><tr><td>dũng cảm</td><td>gan dạ, can đảm</td><td>hèn nhát</td></tr><tr><td>hiền lành</td><td>hiền hậu, nhân hậu</td><td>độc ác</td></tr></tbody></table>`],
        ["2. Câu ghép và cách nối các vế câu", `<p>Câu ghép do nhiều vế câu ghép lại, mỗi vế thường có cấu tạo giống một câu đơn. Các vế được nối bằng dấu câu hoặc quan hệ từ (<em>vì... nên, tuy... nhưng, nếu... thì</em>).</p><p><em>Ví dụ:</em> Vì trời mưa to <strong>nên</strong> đường làng ngập nước.</p>`],
        ["3. Liên kết câu trong đoạn văn", `<p>Các cách liên kết: lặp từ ngữ, thay thế từ ngữ, dùng từ ngữ nối (<em>tuy nhiên, vì vậy, ngoài ra...</em>).</p>`],
      ],
      practice: ["Tìm 3 cặp từ trái nghĩa trong câu tục ngữ: “Lá lành đùm lá rách”, “Chết vinh còn hơn sống nhục”.", "Đặt 2 câu ghép có cặp quan hệ từ “tuy... nhưng”.", "Viết đoạn văn 6 - 8 câu tả cảnh sân trường giờ ra chơi, gạch chân các từ ngữ dùng để liên kết câu."],
    }),
  },

  // ---------- Tài liệu THCS ----------
  "tai-lieu-nghi-luan-xa-hoi-thcs": {
    meta: { type: "doc", level: "THCS", subject: "Ngữ văn", grade: "Lớp 8 - 9", pages: 32, format: "PDF", year: "2026 - 2027" },
    content: docHtml({
      intro: "Tài liệu hệ thống cách làm bài nghị luận xã hội cho học sinh THCS: cấu trúc bài, cách lập dàn ý nhanh, cách mở bài - kết bài và kho dẫn chứng theo chủ đề thường gặp trong đề thi vào lớp 10.",
      toc: ["Cấu trúc đoạn văn nghị luận 200 chữ", "Dàn ý nghị luận về một hiện tượng đời sống", "Dàn ý nghị luận về một tư tưởng, đạo lý", "Kho dẫn chứng theo chủ đề"],
      sections: [
        ["1. Cấu trúc đoạn văn nghị luận 200 chữ", `<ol><li><strong>Mở đoạn:</strong> nêu vấn đề cần bàn (1 - 2 câu).</li><li><strong>Giải thích:</strong> làm rõ từ khoá, ý nghĩa vấn đề.</li><li><strong>Bàn luận:</strong> vì sao? biểu hiện? dẫn chứng.</li><li><strong>Phản đề:</strong> phê phán biểu hiện trái ngược.</li><li><strong>Bài học:</strong> nhận thức và hành động của bản thân.</li></ol>`],
        ["2. Nghị luận về một hiện tượng đời sống", `<p><strong>Ví dụ đề:</strong> Suy nghĩ của em về hiện tượng học sinh dành quá nhiều thời gian cho điện thoại.</p><ul><li>Thực trạng: biểu hiện, số liệu khảo sát trong lớp.</li><li>Nguyên nhân: chủ quan (thiếu tự giác), khách quan (nội dung hấp dẫn, ít hoạt động ngoài trời).</li><li>Hậu quả: sức khoẻ, kết quả học tập, các mối quan hệ.</li><li>Giải pháp: tự đặt giới hạn thời gian, tham gia câu lạc bộ, gia đình cùng thống nhất quy tắc.</li></ul>`],
        ["3. Nghị luận về một tư tưởng, đạo lý", `<p><strong>Ví dụ đề:</strong> Bàn về lòng biết ơn. Học sinh cần giải thích “biết ơn”, nêu biểu hiện, ý nghĩa, phê phán thái độ vô ơn và rút ra bài học hành động cụ thể.</p>`],
        ["4. Kho dẫn chứng theo chủ đề", `<table><thead><tr><th>Chủ đề</th><th>Gợi ý dẫn chứng</th></tr></thead><tbody><tr><td>Ý chí, nghị lực</td><td>Tấm gương học sinh vượt khó học giỏi ở địa phương; vận động viên khuyết tật thi đấu thể thao</td></tr><tr><td>Lòng biết ơn</td><td>Truyền thống “Uống nước nhớ nguồn”; phong trào đền ơn đáp nghĩa</td></tr><tr><td>Sống có trách nhiệm</td><td>Học sinh tham gia dọn rác bãi biển, trồng cây xanh</td></tr></tbody></table>`],
      ],
      practice: ["Viết đoạn văn 200 chữ trình bày suy nghĩ về ý nghĩa của việc đọc sách.", "Lập dàn ý cho đề: “Sự tự tin giúp ta thành công”.", "Tìm 3 dẫn chứng cho chủ đề “Sống chan hoà với mọi người”."],
    }),
  },
  "chuyen-de-doc-hieu-van-ban-thcs": {
    meta: { type: "doc", level: "THCS", subject: "Ngữ văn", grade: "Lớp 6 - 9", pages: 28, format: "PDF", year: "2026 - 2027" },
    content: docHtml({
      intro: "Chuyên đề giúp học sinh nắm chắc các dạng câu hỏi đọc hiểu thường gặp: nhận biết, thông hiểu và vận dụng, kèm mẹo trả lời đủ ý, đúng trọng tâm.",
      toc: ["Các dạng câu hỏi nhận biết", "Các dạng câu hỏi thông hiểu", "Câu hỏi vận dụng, liên hệ bản thân", "Lỗi thường gặp"],
      sections: [
        ["1. Câu hỏi nhận biết", `<ul><li>Xác định phương thức biểu đạt chính (tự sự, miêu tả, biểu cảm, nghị luận...).</li><li>Xác định ngôi kể, thể thơ, biện pháp tu từ.</li></ul><p><strong>Mẹo:</strong> Trả lời ngắn gọn, đúng thuật ngữ, không cần giải thích dài.</p>`],
        ["2. Câu hỏi thông hiểu", `<p>Dạng “Em hiểu câu... như thế nào?”: giải thích nghĩa đen, nghĩa bóng rồi nêu thông điệp. Dạng “Tác dụng của biện pháp tu từ”: gọi tên biện pháp, chỉ ra từ ngữ, nêu tác dụng về nội dung và nghệ thuật.</p>`],
        ["3. Câu hỏi vận dụng", `<p>Trình bày 3 - 5 câu: nêu quan điểm, lý giải ngắn, liên hệ bản thân. Tránh trả lời chung chung.</p>`],
        ["4. Lỗi thường gặp", `<ul><li>Chép lại nguyên văn bản thay vì diễn đạt lại.</li><li>Nêu biện pháp tu từ nhưng quên tác dụng.</li><li>Viết câu trả lời quá dài, mất thời gian cho phần viết.</li></ul>`],
      ],
      practice: ["Đọc một bài thơ trong sách giáo khoa và chỉ ra 2 biện pháp tu từ cùng tác dụng.", "Viết 5 câu trả lời câu hỏi: “Thông điệp nào trong văn bản có ý nghĩa nhất với em?”"],
    }),
  },

  // ---------- Tài liệu THPT ----------
  "tai-lieu-nghi-luan-van-hoc-thpt": {
    meta: { type: "doc", level: "THPT", subject: "Ngữ văn", grade: "Lớp 12", pages: 40, format: "PDF", year: "2026 - 2027" },
    content: docHtml({
      intro: "Tài liệu hướng dẫn kỹ năng nghị luận văn học cho học sinh lớp 12: cách đọc đề, lập dàn ý, triển khai luận điểm, so sánh mở rộng và các dạng đề thường gặp theo định hướng đánh giá năng lực.",
      toc: ["Quy trình 4 bước làm bài nghị luận văn học", "Dạng đề phân tích một đoạn thơ", "Dạng đề phân tích nhân vật", "Dạng đề so sánh hai đoạn trích", "Mở bài và kết bài ấn tượng"],
      sections: [
        ["1. Quy trình 4 bước", `<ol><li><strong>Đọc đề:</strong> gạch chân yêu cầu chính, phạm vi văn bản, yêu cầu phụ.</li><li><strong>Lập dàn ý:</strong> 2 - 3 luận điểm, mỗi luận điểm có dẫn chứng.</li><li><strong>Viết bài:</strong> phân tích nội dung gắn với nghệ thuật.</li><li><strong>Soát lại:</strong> chính tả, câu, sự liên kết giữa các đoạn.</li></ol>`],
        ["2. Phân tích một đoạn thơ", `<p>Đi theo mạch cảm xúc hoặc theo từng khổ. Mỗi ý cần: trích dẫn → chỉ ra tín hiệu nghệ thuật (từ ngữ, hình ảnh, nhịp điệu) → nêu ý nghĩa → nhận xét.</p>`],
        ["3. Phân tích nhân vật", `<p>Giới thiệu nhân vật → hoàn cảnh → ngoại hình, hành động, lời nói, nội tâm → đánh giá nghệ thuật xây dựng nhân vật → ý nghĩa, thông điệp của tác giả.</p>`],
        ["4. So sánh hai đoạn trích", `<table><thead><tr><th>Bước</th><th>Việc cần làm</th></tr></thead><tbody><tr><td>1</td><td>Phân tích lần lượt từng đoạn</td></tr><tr><td>2</td><td>Chỉ ra điểm giống về nội dung, nghệ thuật</td></tr><tr><td>3</td><td>Chỉ ra điểm khác và lý giải nguyên nhân (hoàn cảnh, phong cách tác giả)</td></tr></tbody></table>`],
        ["5. Mở bài và kết bài", `<p>Mở bài nên đi từ một nhận định về văn chương hoặc về tác giả rồi dẫn vào vấn đề. Kết bài khẳng định giá trị và nêu cảm nhận riêng, tránh lặp lại mở bài.</p>`],
      ],
      practice: ["Lập dàn ý phân tích một đoạn thơ trữ tình em yêu thích trong chương trình lớp 12.", "Viết mở bài theo 2 cách (trực tiếp, gián tiếp) cho đề phân tích nhân vật.", "Viết đoạn so sánh 300 chữ về hình tượng người lính trong hai bài thơ đã học."],
    }),
  },
  "so-tay-on-thi-ngu-van-thpt": {
    meta: { type: "doc", level: "THPT", subject: "Ngữ văn", grade: "Lớp 12", pages: 20, format: "PDF", year: "2026 - 2027" },
    content: docHtml({
      intro: "Sổ tay tóm tắt những điều cần nhớ trước kỳ thi tốt nghiệp: cấu trúc đề, phân bổ thời gian, các lỗi trừ điểm thường gặp và danh sách kiểm tra trước khi nộp bài.",
      toc: ["Cấu trúc đề và phân bổ thời gian", "Các lỗi thường bị trừ điểm", "Danh sách kiểm tra trước khi nộp bài"],
      sections: [
        ["1. Cấu trúc đề và phân bổ thời gian (120 phút)", `<table><thead><tr><th>Phần</th><th>Điểm</th><th>Thời gian gợi ý</th></tr></thead><tbody><tr><td>Đọc hiểu</td><td>4,0</td><td>25 phút</td></tr><tr><td>Đoạn văn nghị luận</td><td>2,0</td><td>25 phút</td></tr><tr><td>Bài văn nghị luận</td><td>4,0</td><td>60 phút</td></tr><tr><td>Soát bài</td><td>-</td><td>10 phút</td></tr></tbody></table>`],
        ["2. Các lỗi thường bị trừ điểm", `<ul><li>Viết đoạn văn sai hình thức (xuống dòng giữa đoạn, quá dài hoặc quá ngắn).</li><li>Lạc đề do đọc lướt yêu cầu.</li><li>Dẫn chứng chung chung, không phân tích.</li><li>Sai chính tả, câu thiếu thành phần.</li></ul>`],
        ["3. Danh sách kiểm tra trước khi nộp bài", `<ol><li>Đã trả lời đủ tất cả câu hỏi đọc hiểu?</li><li>Đoạn văn có đúng một đoạn, đủ khoảng 200 chữ?</li><li>Bài văn có đủ mở bài, thân bài, kết bài?</li><li>Đã soát lỗi chính tả và tên tác giả, tác phẩm?</li></ol>`],
      ],
      practice: ["Bấm giờ làm một đề hoàn chỉnh trong 120 phút và ghi lại thời gian từng phần.", "Đọc lại một bài viết cũ, tìm và sửa 5 lỗi diễn đạt."],
    }),
  },

  // ---------- Đề thi Tiểu học ----------
  "de-thi-chuyen-cap-lop-6": {
    meta: { type: "exam", level: "Tiểu học", subject: "Tiếng Việt", grade: "Lớp 5", time: "60 phút", questions: 6, format: "PDF", year: "2026 - 2027" },
    content: examHtml({
      header: "CLB NGÔN NGỮ VÀ EQ", exam: "ĐỀ THI THỬ VÀO LỚP 6", subject: "Tiếng Việt", time: "60 phút",
      reading: {
        points: 4,
        passage: "Ông tôi có một khu vườn nhỏ sau nhà. Mỗi sáng, ông dậy từ khi trời còn mờ sương để tưới cây. Ông bảo: “Cây cũng như người, được chăm chút thì mới lớn khoẻ.” Mùa hè năm ấy, tôi theo ông ra vườn mỗi ngày. Lúc đầu tôi chỉ thấy mệt, nhưng rồi một buổi sáng, khi thấy nụ hoa hồng đầu tiên hé nở, tôi bỗng hiểu niềm vui của ông: niềm vui của người biết chờ đợi.",
        source: "(Theo tài liệu do trung tâm biên soạn)",
        questions: [
          ["Người ông trong đoạn văn thường làm gì vào mỗi buổi sáng?", 0.5],
          ["Tìm một hình ảnh so sánh trong đoạn văn và cho biết hai sự vật nào được so sánh với nhau.", 1],
          ["Em hiểu “niềm vui của người biết chờ đợi” là gì?", 1],
          ["Qua đoạn văn, em học được điều gì từ người ông? Trả lời bằng 2 - 3 câu.", 1.5],
        ],
      },
      writing: [["Tả một người thân trong gia đình đã để lại cho em nhiều kỷ niệm đẹp.", 6]],
      answers: [
        ["1", "Ông dậy sớm khi trời còn mờ sương để tưới cây.", "0,5"],
        ["2", "“Cây cũng như người”: so sánh cây với người (cần được chăm chút mới lớn khoẻ).", "1,0"],
        ["3", "Niềm vui khi kiên nhẫn chăm sóc và được thấy thành quả (nụ hoa nở) sau thời gian chờ đợi.", "1,0"],
        ["4", "Học được sự kiên nhẫn, chăm chỉ, yêu thiên nhiên; biết trân trọng thành quả lao động. Diễn đạt rõ, đủ 2 - 3 câu.", "1,5"],
        ["5", "Bài văn đủ 3 phần; tả ngoại hình, tính tình, hoạt động tiêu biểu; lồng kỷ niệm và cảm xúc chân thật; dùng từ ngữ gợi tả, câu văn mạch lạc.", "6,0"],
      ],
      note: "Bài viết sáng tạo, có hình ảnh so sánh, nhân hoá phù hợp được cộng điểm trong khung điểm của câu. Sai từ 5 lỗi chính tả trở lên trừ 0,5 điểm.",
    }),
  },
  "de-on-tap-tieng-viet-lop-4-hoc-ky-2": {
    meta: { type: "exam", level: "Tiểu học", subject: "Tiếng Việt", grade: "Lớp 4", time: "40 phút", questions: 5, format: "PDF", year: "2026 - 2027" },
    content: examHtml({
      header: "CLB NGÔN NGỮ VÀ EQ", exam: "ĐỀ ÔN TẬP CUỐI HỌC KỲ II - LỚP 4", subject: "Tiếng Việt", time: "40 phút",
      reading: {
        points: 4,
        passage: "Chú mèo Mướp nhà em có bộ lông vàng óng như tơ. Đôi mắt chú tròn xoe, sáng long lanh như hai hòn bi ve. Ban ngày, Mướp hay nằm sưởi nắng bên hiên. Nhưng cứ đêm xuống, chú lại rón rén đi tuần quanh bếp, canh không cho lũ chuột phá phách.",
        source: "(Bài làm của học sinh CLB, có chỉnh sửa)",
        questions: [
          ["Tìm những từ ngữ tả bộ lông và đôi mắt của mèo Mướp.", 1],
          ["Ban đêm, mèo Mướp làm gì?", 1],
          ["Tìm 2 động từ có trong đoạn văn.", 1],
          ["Đặt một câu có hình ảnh so sánh tả một con vật nuôi trong nhà em.", 1],
        ],
      },
      writing: [["Viết bài văn tả một con vật mà em yêu thích.", 6]],
      answers: [
        ["1", "Bộ lông: vàng óng như tơ. Đôi mắt: tròn xoe, sáng long lanh như hai hòn bi ve.", "1,0"],
        ["2", "Rón rén đi tuần quanh bếp, canh không cho chuột phá phách.", "1,0"],
        ["3", "Ví dụ: nằm, sưởi, đi, canh (mỗi từ đúng 0,5 điểm).", "1,0"],
        ["4", "Câu đúng ngữ pháp, có từ so sánh (như, tựa như...).", "1,0"],
        ["5", "Bài văn đủ bố cục; tả hình dáng, hoạt động, thói quen; thể hiện tình cảm với con vật.", "6,0"],
      ],
    }),
  },

  // ---------- Đề thi cấp 2 ----------
  "de-thi-vao-lop-10-ngu-van": {
    meta: { type: "exam", level: "THCS", subject: "Ngữ văn", grade: "Lớp 9", time: "120 phút", questions: 6, format: "PDF", year: "2026 - 2027" },
    content: examHtml({
      header: "CLB NGÔN NGỮ VÀ EQ", exam: "ĐỀ THI THỬ TUYỂN SINH VÀO LỚP 10", subject: "Ngữ văn", time: "120 phút",
      reading: {
        points: 4,
        passage: "Có người hỏi một người thợ xây đang đặt từng viên gạch: “Anh đang làm gì vậy?”. Người thứ nhất đáp: “Tôi đang xếp gạch.” Người thứ hai nói: “Tôi đang kiếm tiền nuôi gia đình.” Người thứ ba ngẩng lên, mắt sáng rỡ: “Tôi đang xây một ngôi trường cho trẻ em trong làng.” Cùng một công việc, nhưng mỗi người mang trong mình một ý nghĩa khác nhau. Và chính ý nghĩa ấy quyết định ai sẽ làm việc bằng cả trái tim.",
        source: "(Câu chuyện do trung tâm biên soạn lại)",
        questions: [
          ["Xác định phương thức biểu đạt chính của văn bản.", 0.5],
          ["Ba người thợ xây trả lời câu hỏi như thế nào?", 0.5],
          ["Vì sao người thợ thứ ba trả lời với “mắt sáng rỡ”?", 1],
          ["Em có đồng tình với ý kiến: “ý nghĩa ấy quyết định ai sẽ làm việc bằng cả trái tim” không? Vì sao?", 2],
        ],
      },
      writing: [
        ["Viết đoạn văn (khoảng 200 chữ) trình bày suy nghĩ của em về ý nghĩa của việc xác định mục đích trong học tập.", 2],
        ["Viết bài văn nghị luận phân tích một đoạn thơ viết về tình cảm gia đình mà em đã học trong chương trình Ngữ văn THCS.", 4],
      ],
      answers: [
        ["1", "Tự sự (kết hợp nghị luận).", "0,5"],
        ["2", "Người 1: xếp gạch; người 2: kiếm tiền nuôi gia đình; người 3: xây ngôi trường cho trẻ em.", "0,5"],
        ["3", "Vì anh thấy rõ ý nghĩa lớn lao, tốt đẹp của công việc mình làm nên làm với niềm vui, niềm tự hào.", "1,0"],
        ["4", "Nêu rõ quan điểm; lý giải thuyết phục: khi hiểu ý nghĩa, con người có động lực, trách nhiệm và sáng tạo hơn.", "2,0"],
        ["5", "Đúng hình thức đoạn văn; giải thích mục đích học tập; vai trò (định hướng, động lực, kiên trì); phản đề; bài học bản thân.", "2,0"],
        ["6", "Bố cục rõ ràng; phân tích nội dung và nghệ thuật đoạn thơ; có dẫn chứng chính xác; đánh giá chung và cảm nhận riêng.", "4,0"],
      ],
      note: "Khuyến khích những bài viết có cảm nhận riêng, diễn đạt sáng tạo. Không cho điểm tối đa nếu bài viết mắc nhiều lỗi diễn đạt, chính tả.",
    }),
  },
  "de-kiem-tra-giua-ky-ngu-van-8": {
    meta: { type: "exam", level: "THCS", subject: "Ngữ văn", grade: "Lớp 8", time: "90 phút", questions: 5, format: "PDF", year: "2026 - 2027" },
    content: examHtml({
      header: "CLB NGÔN NGỮ VÀ EQ", exam: "ĐỀ KIỂM TRA GIỮA HỌC KỲ I - LỚP 8", subject: "Ngữ văn", time: "90 phút",
      reading: {
        points: 4,
        passage: "Mỗi buổi chiều, mẹ lại ngồi bên khung cửa sổ, chậm rãi khâu lại những chiếc áo đã sờn vai. Tôi từng nghĩ đó là việc thật nhỏ. Mãi đến khi xa nhà, mặc chiếc áo mẹ khâu giữa những ngày gió lạnh, tôi mới hiểu: trong từng mũi chỉ là bao nhiêu lo toan, bao nhiêu thương yêu mẹ không nói thành lời.",
        source: "(Trích bài viết của học sinh CLB, có chỉnh sửa)",
        questions: [
          ["Văn bản được kể theo ngôi thứ mấy?", 0.5],
          ["Tìm chi tiết cho thấy sự thay đổi trong suy nghĩ của nhân vật “tôi”.", 1],
          ["Nêu ý nghĩa của hình ảnh “từng mũi chỉ” trong câu văn cuối.", 1],
          ["Từ văn bản, em hãy viết 3 - 5 câu về cách bày tỏ tình yêu thương với cha mẹ.", 1.5],
        ],
      },
      writing: [["Kể lại một trải nghiệm đáng nhớ giúp em hiểu thêm về tình cảm gia đình.", 6]],
      answers: [
        ["1", "Ngôi thứ nhất.", "0,5"],
        ["2", "Từ “nghĩ đó là việc thật nhỏ” đến khi xa nhà “mới hiểu” tình thương của mẹ.", "1,0"],
        ["3", "Biểu tượng cho sự lo toan, tình yêu thương thầm lặng của mẹ.", "1,0"],
        ["4", "Có những việc làm cụ thể: lắng nghe, giúp việc nhà, nói lời cảm ơn...", "1,5"],
        ["5", "Bài văn tự sự đúng ngôi kể; sự việc rõ ràng; có yếu tố miêu tả, biểu cảm; rút ra bài học ý nghĩa.", "6,0"],
      ],
    }),
  },

  // ---------- Đề thi cấp 3 ----------
  "de-thi-tot-nghiep-thpt-ngu-van": {
    meta: { type: "exam", level: "THPT", subject: "Ngữ văn", grade: "Lớp 12", time: "120 phút", questions: 7, format: "PDF", year: "2026 - 2027" },
    content: examHtml({
      header: "CLB NGÔN NGỮ VÀ EQ", exam: "ĐỀ THI THỬ TỐT NGHIỆP THPT", subject: "Ngữ văn", time: "120 phút",
      reading: {
        points: 4,
        passage: "Người trẻ hôm nay sống giữa vô vàn lựa chọn. Ta có thể học bất cứ điều gì chỉ với một chiếc điện thoại, có thể đi đến bất cứ nơi đâu bằng một tấm vé máy bay giá rẻ. Thế nhưng, càng nhiều lựa chọn, ta càng dễ hoang mang. Có lẽ điều quan trọng không phải là có bao nhiêu con đường trước mặt, mà là ta có đủ dũng khí để chọn một con đường và đi đến cùng hay không.",
        source: "(Văn bản do trung tâm biên soạn)",
        questions: [
          ["Xác định phương thức biểu đạt chính của văn bản.", 0.5],
          ["Theo văn bản, người trẻ hôm nay có những lựa chọn nào?", 0.5],
          ["Vì sao “càng nhiều lựa chọn, ta càng dễ hoang mang”?", 1],
          ["Anh/chị hiểu thế nào về “dũng khí để chọn một con đường và đi đến cùng”?", 1],
          ["Thông điệp nào trong văn bản có ý nghĩa nhất với anh/chị? Vì sao?", 1],
        ],
      },
      writing: [
        ["Viết đoạn văn nghị luận (khoảng 200 chữ) trình bày suy nghĩ về sự kiên định của người trẻ khi theo đuổi mục tiêu.", 2],
        ["Viết bài văn nghị luận phân tích vẻ đẹp của một nhân vật trong tác phẩm truyện hiện đại Việt Nam mà anh/chị đã học.", 4],
      ],
      answers: [
        ["1", "Nghị luận.", "0,5"],
        ["2", "Học bất cứ điều gì bằng điện thoại; đi đến bất cứ nơi đâu bằng vé máy bay giá rẻ.", "0,5"],
        ["3", "Vì phải cân nhắc, so sánh, sợ chọn sai, thiếu định hướng rõ ràng.", "1,0"],
        ["4", "Sự can đảm đưa ra quyết định, chịu trách nhiệm và kiên trì theo đuổi đến khi đạt mục tiêu.", "1,0"],
        ["5", "Nêu một thông điệp, lý giải hợp lý, thuyết phục.", "1,0"],
        ["6", "Đúng hình thức đoạn văn; giải thích kiên định; biểu hiện, ý nghĩa; phản đề (bảo thủ, cố chấp); bài học.", "2,0"],
        ["7", "Giới thiệu tác giả, tác phẩm, nhân vật; phân tích vẻ đẹp qua chi tiết tiêu biểu; đánh giá nghệ thuật xây dựng nhân vật; ý nghĩa.", "4,0"],
      ],
      note: "Thí sinh có thể chọn bất kỳ nhân vật nào trong chương trình, miễn đáp ứng yêu cầu đề. Đánh giá cao bài viết có liên hệ, so sánh mở rộng hợp lý.",
    }),
  },
  "de-luyen-thi-ngu-van-12-so-2": {
    meta: { type: "exam", level: "THPT", subject: "Ngữ văn", grade: "Lớp 12", time: "120 phút", questions: 7, format: "PDF", year: "2026 - 2027" },
    content: examHtml({
      header: "CLB NGÔN NGỮ VÀ EQ", exam: "ĐỀ LUYỆN THI TỐT NGHIỆP THPT - SỐ 2", subject: "Ngữ văn", time: "120 phút",
      reading: {
        points: 4,
        passage: "Cái cây không vội vàng. Nó lặng lẽ đâm rễ sâu vào lòng đất suốt nhiều mùa mưa nắng trước khi vươn những cành lá đầu tiên lên trời. Người ta thường chỉ nhìn thấy tán lá xanh tươi mà quên rằng, bên dưới mặt đất là cả một quá trình bền bỉ. Thành công của con người cũng vậy.",
        source: "(Văn bản do trung tâm biên soạn)",
        questions: [
          ["Chỉ ra phương thức biểu đạt chính của văn bản.", 0.5],
          ["Theo văn bản, cái cây làm gì trước khi vươn những cành lá đầu tiên?", 0.5],
          ["Nêu tác dụng của phép so sánh trong câu cuối văn bản.", 1],
          ["Anh/chị hiểu thế nào về “quá trình bền bỉ” bên dưới mặt đất?", 1],
          ["Rút ra bài học có ý nghĩa nhất đối với bản thân.", 1],
        ],
      },
      writing: [
        ["Viết đoạn văn (khoảng 200 chữ) bàn về sự kiên nhẫn trong cuộc sống.", 2],
        ["Phân tích một đoạn thơ trữ tình hiện đại mà anh/chị yêu thích trong chương trình Ngữ văn THPT.", 4],
      ],
      answers: [
        ["1", "Nghị luận (kết hợp miêu tả).", "0,5"],
        ["2", "Lặng lẽ đâm rễ sâu vào lòng đất suốt nhiều mùa mưa nắng.", "0,5"],
        ["3", "So sánh thành công của con người với sự lớn lên của cái cây: nhấn mạnh thành công cần thời gian tích luỹ, làm lời văn sinh động, thuyết phục.", "1,0"],
        ["4", "Là sự nỗ lực, rèn luyện âm thầm, kiên trì mà người khác thường không nhìn thấy.", "1,0"],
        ["5", "Bài học hợp lý, diễn đạt rõ ràng.", "1,0"],
        ["6", "Giải thích, bàn luận vai trò của kiên nhẫn; dẫn chứng; phản đề; bài học hành động.", "2,0"],
        ["7", "Phân tích nội dung, nghệ thuật đoạn thơ; dẫn chứng chính xác; đánh giá và cảm nhận riêng.", "4,0"],
      ],
    }),
  },
};
