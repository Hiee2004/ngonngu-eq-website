import { studyMaterials } from "./studyMaterials";
import { postArticles } from "./postArticles";
// Bài viết + chuyên mục (cùng cấu trúc với API Camel: Category có ParentId, Post có CategoryId).
// Bước sau làm API + trang quản trị thì chỉ cần thay file utils/postApi.js bằng lời gọi fetch.

export const categories = [
  { id: 1, name: "Bài viết hữu ích", slug: "bai-viet-huu-ich", parentId: null },
  { id: 2, name: "Hoạt động nổi bật", slug: "hoat-dong", parentId: null },
  { id: 3, name: "Góc cha mẹ", slug: "goc-cha-me", parentId: null },
  { id: 4, name: "Tài liệu học tập", slug: "tai-lieu", parentId: null },
  { id: 5, name: "Tài liệu Tiểu học", slug: "tai-lieu-tieu-hoc", parentId: 4 },
  { id: 6, name: "Tài liệu THCS", slug: "tai-lieu-thcs", parentId: 4 },
  { id: 7, name: "Tài liệu THPT", slug: "tai-lieu-thpt", parentId: 4 },
  { id: 8, name: "Đề thi và đáp án", slug: "de-thi", parentId: null },
  { id: 9, name: "Đề thi Tiểu học", slug: "de-thi-tieu-hoc", parentId: 8 },
  { id: 10, name: "Đề thi cấp 2", slug: "de-thi-cap-2", parentId: 8 },
  { id: 11, name: "Đề thi cấp 3", slug: "de-thi-cap-3", parentId: 8 },
];

// Nội dung mẫu: đoạn mở + 2 mục nhỏ (admin sẽ soạn bằng trình soạn thảo như Camel)
const body = (summary) =>
  `<p>${summary}</p><h2>Vì sao điều này quan trọng?</h2><p>Mỗi học sinh có cách tiếp nhận riêng. Khi được hướng dẫn đúng cách và có người đồng hành, các con tiến bộ nhanh hơn và tự tin hơn mỗi ngày.</p><h2>Gợi ý cho phụ huynh</h2><ul><li>Dành 15 phút mỗi tối trò chuyện cùng con về bài học.</li><li>Khen ngợi sự cố gắng thay vì chỉ khen kết quả.</li><li>Giữ liên lạc với giáo viên để theo dõi tiến bộ của con.</li></ul>`;

// Tài liệu / đề thi có nội dung riêng (data/studyMaterials.js), bài khác dùng nội dung mẫu
const p = (id, categoryId, slug, title, summary, thumbnail, date) => ({
  id, categoryId, slug, title, summary, thumbnail, createdAt: date,
  content: studyMaterials[slug]?.content ?? postArticles[slug]?.html ?? body(summary),
  material: studyMaterials[slug]?.meta ?? null,
  article: postArticles[slug] ?? null, // tác giả, ý chính, thông tin sự kiện, ảnh (data/postArticles.js)
});

export const posts = [
  p(1, 1, "giup-con-yeu-doc-sach", "5 cách giúp con yêu thích đọc sách mỗi ngày", "Đọc cùng con mỗi tối, để con tự chọn sách và trò chuyện về nhân vật là những cách đơn giản giúp con hình thành thói quen đọc.", "/uploads/media/corner-1-91dfe41d.jpg", "2026-10-01"),
  p(2, 1, "bi-quyet-viet-doan-van", "Bí quyết viết đoạn văn hay cho học sinh tiểu học", "Câu chủ đề rõ ràng, ý triển khai có dẫn chứng và câu kết gọn gàng: ba bước giúp đoạn văn của con chặt chẽ hơn.", "/uploads/media/corner-2-7a895fa7.jpg", "2026-09-28"),
  p(3, 1, "lo-trinh-on-thi-lop-10", "Lộ trình ôn thi vào lớp 10 môn Ngữ văn hiệu quả", "Chia lộ trình thành 3 giai đoạn: củng cố kiến thức, luyện kỹ năng làm bài và luyện đề tăng tốc trước kỳ thi.", "/uploads/media/corner-3-9321b16d.jpg", "2026-09-25"),
  p(4, 1, "eq-la-gi", "Trí tuệ cảm xúc (EQ) là gì và vì sao quan trọng với trẻ?", "EQ giúp trẻ hiểu cảm xúc của mình và người khác, từ đó học tốt hơn, kết bạn dễ hơn và vượt qua áp lực thi cử.", "/uploads/media/post-2-ea6a913c.jpg", "2026-09-20"),
  p(5, 1, "chia-se-va-dong-hanh", "Khi trẻ hiểu cảm xúc của mình, trẻ học tốt hơn và sống hạnh phúc hơn", "Chia sẻ từ đội ngũ giáo viên về cách cha mẹ cùng con nhận biết cảm xúc, rèn sự tự tin và kỹ năng giao tiếp ngay từ những năm đầu đến trường.", "/uploads/media/corner-video-poster-7cca835c.jpg", "2026-09-18"),
  p(6, 2, "clb-ngoai-ngu", "Câu lạc bộ ngoại ngữ: Hello - Xin chào - Bonjour", "Học sinh giao lưu, giới thiệu bản thân bằng nhiều thứ tiếng và tìm hiểu văn hoá các nước trên thế giới.", "/uploads/media/activity-1-fec92223.jpg", "2026-10-01"),
  p(7, 2, "gio-hoc-cam-xuc", "Giờ học cảm xúc: con biết chia sẻ và lắng nghe", "Qua trò chơi và thảo luận nhóm, các con học cách gọi tên cảm xúc và bày tỏ suy nghĩ của mình.", "/uploads/media/activity-2-ef14e37f.jpg", "2026-09-24"),
  p(8, 2, "ngay-hoi-abc-eq", "Ngày hội ABC và EQ dành cho học sinh tiểu học", "Một buổi học trải nghiệm kết hợp ngôn ngữ và trí tuệ cảm xúc với nhiều hoạt động sáng tạo.", "/uploads/media/activity-3-69bbc5d4.jpg", "2026-09-15"),
  p(9, 2, "le-khai-giang", "Lễ khai giảng năm học mới 2026 - 2027", "Chào đón học sinh khoá mới với chương trình văn nghệ và những phần quà ý nghĩa.", "/uploads/media/corner-4-54839b0d.jpg", "2026-09-05"),
  p(10, 2, "workshop-eq", "Workshop EQ: Gọi tên cảm xúc", "Qua trò chơi thẻ cảm xúc, học sinh học cách nhận biết, chia sẻ và điều chỉnh cảm xúc của bản thân.", "/uploads/media/post-3-46223e5e.jpg", "2026-09-12"),
  p(11, 3, "dong-hanh-cung-con-mua-thi", "Đồng hành cùng con mùa thi: cha mẹ nên làm gì?", "Giữ nhịp sinh hoạt đều đặn, lắng nghe nỗi lo của con và tránh so sánh là ba điều giúp con bình tĩnh bước vào kỳ thi.", "/uploads/media/parents-corner-4fee2928.jpg", "2026-09-10"),
  p(12, 5, "bo-tai-lieu-tieng-viet-lop-3", "Bộ tài liệu Tiếng Việt lớp 3: đọc hiểu và luyện viết", "Tổng hợp bài đọc hiểu theo chủ đề và phiếu luyện viết đoạn văn, bám sát chương trình mới.", "/uploads/media/program-1-1efeecc6.jpg", "2026-09-08"),
  p(13, 6, "tai-lieu-nghi-luan-xa-hoi-thcs", "Tài liệu nghị luận xã hội dành cho học sinh THCS", "Dàn ý mẫu, cách mở bài - kết bài và kho dẫn chứng theo chủ đề giúp học sinh tự tin viết bài nghị luận.", "/uploads/media/program-2-69cea931.jpg", "2026-09-06"),
  p(14, 7, "tai-lieu-nghi-luan-van-hoc-thpt", "Tài liệu nghị luận văn học THPT theo tác phẩm", "Hệ thống kiến thức trọng tâm từng tác phẩm và các dạng đề thường gặp trong đề thi tốt nghiệp.", "/uploads/media/program-3-c66ceb2d.jpg", "2026-09-04"),
  p(15, 9, "de-thi-chuyen-cap-lop-6", "Đề thi chuyển cấp lớp 5 lên 6 môn Tiếng Việt (có đáp án)", "Bộ đề luyện tập theo cấu trúc đề thi của các trường chất lượng cao, kèm đáp án và hướng dẫn chấm.", "/uploads/media/program-1-1efeecc6.jpg", "2026-09-03"),
  p(16, 10, "de-thi-vao-lop-10-ngu-van", "Đề thi vào lớp 10 môn Ngữ văn (có đáp án)", "Đề thi các năm gần đây kèm đáp án chi tiết và nhận xét của giáo viên về cách phân bổ thời gian.", "/uploads/media/program-2-69cea931.jpg", "2026-09-02"),
  p(18, 2, "ngay-hoi-hoc-sinh", "Ngày hội học sinh: sân chơi kỹ năng và sáng tạo", "Các con thử sức với trò chơi ngôn ngữ, kể chuyện sáng tạo và thử thách làm việc nhóm trong một ngày hội đầy màu sắc.", "/uploads/media/corner-4-54839b0d.jpg", "2026-08-28"),
  p(29, 5, "phieu-on-tap-tieng-viet-lop-5", "Phiếu ôn tập Luyện từ và câu lớp 5", "Từ đồng nghĩa - trái nghĩa, câu ghép và liên kết câu: ghi nhớ ngắn gọn, ví dụ và bài tập vận dụng.", "/uploads/media/corner-2-7a895fa7.jpg", "2026-08-25"),
  p(30, 6, "chuyen-de-doc-hieu-van-ban-thcs", "Chuyên đề đọc hiểu văn bản THCS: các dạng câu hỏi thường gặp", "Cách trả lời câu hỏi nhận biết, thông hiểu, vận dụng đủ ý và đúng trọng tâm, kèm lỗi thường gặp.", "/uploads/media/corner-3-9321b16d.jpg", "2026-08-22"),
  p(31, 7, "so-tay-on-thi-ngu-van-thpt", "Sổ tay ôn thi Ngữ văn THPT: phân bổ thời gian và lỗi trừ điểm", "Những điều cần nhớ trước kỳ thi tốt nghiệp: cấu trúc đề, thời gian từng phần và danh sách kiểm tra trước khi nộp bài.", "/uploads/media/post-2-ea6a913c.jpg", "2026-08-20"),
  p(32, 9, "de-on-tap-tieng-viet-lop-4-hoc-ky-2", "Đề ôn tập Tiếng Việt lớp 4 cuối học kỳ II (có đáp án)", "Đề gồm phần đọc hiểu và bài văn tả con vật, kèm đáp án và hướng dẫn chấm chi tiết.", "/uploads/media/program-1-1efeecc6.jpg", "2026-08-18"),
  p(33, 10, "de-kiem-tra-giua-ky-ngu-van-8", "Đề kiểm tra giữa học kỳ I Ngữ văn 8 (có đáp án)", "Đọc hiểu văn bản tự sự và viết bài văn kể lại trải nghiệm, có hướng dẫn chấm theo thang điểm.", "/uploads/media/program-2-69cea931.jpg", "2026-08-15"),
  p(34, 11, "de-luyen-thi-ngu-van-12-so-2", "Đề luyện thi tốt nghiệp THPT môn Ngữ văn - Số 2 (có đáp án)", "Đề luyện theo cấu trúc mới: đọc hiểu, đoạn văn nghị luận xã hội và bài văn nghị luận văn học.", "/uploads/media/program-3-c66ceb2d.jpg", "2026-08-12"),
  p(17, 11, "de-thi-tot-nghiep-thpt-ngu-van", "Đề minh họa tốt nghiệp THPT môn Ngữ văn (có đáp án)", "Phân tích cấu trúc đề minh họa mới và gợi ý dàn bài cho từng câu hỏi.", "/uploads/media/program-3-c66ceb2d.jpg", "2026-09-01"),
  p(19, 2, "hoi-sach-mua-thu", "Hội sách mùa thu: đổi sách cũ, đọc sách mới", "Học sinh mang sách cũ đến trao đổi, cùng giới thiệu cuốn sách yêu thích với bạn bè.", "/uploads/media/corner-1-91dfe41d.jpg", "2026-08-28"),
  p(20, 2, "hung-bien-nhi", "Cuộc thi hùng biện nhí: Em kể chuyện quê hương", "Các con tự tin đứng trên sân khấu kể về quê hương, gia đình bằng giọng kể truyền cảm.", "/uploads/media/activity-1-fec92223.jpg", "2026-08-20"),
  p(21, 2, "trai-he-ky-nang", "Trại hè kỹ năng: Thấu hiểu cảm xúc", "Ba ngày trải nghiệm với trò chơi đồng đội, nhật ký cảm xúc và hoạt động ngoài trời.", "/uploads/media/post-3-46223e5e.jpg", "2026-08-10"),
  p(22, 2, "gap-mat-phu-huynh", "Buổi gặp mặt phụ huynh đầu năm học", "Giáo viên chia sẻ lộ trình học, cách theo dõi tiến bộ và giải đáp thắc mắc của phụ huynh.", "/uploads/media/corner-3-9321b16d.jpg", "2026-07-25"),
];
