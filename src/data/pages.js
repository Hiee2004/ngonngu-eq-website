// Nội dung trang Giới thiệu và Chương trình học (sau này lấy từ API)

export const coreValues = [
  { title: "Nhân văn", color: "sun", icon: "book", text: "Lấy con người làm trung tâm, nuôi dưỡng tâm hồn, nhân cách và những giá trị tốt đẹp trong mỗi học sinh." },
  { title: "Thân thiện", color: "leaf", icon: "users", text: "Xây dựng môi trường học tập yêu thương, tôn trọng, lắng nghe và khuyến khích mỗi cá nhân tự tin phát triển." },
  { title: "Hiện đại", color: "sky", icon: "idea", text: "Đổi mới tư duy, phương pháp và công nghệ giáo dục, khơi mở tiềm năng, phát triển năng lực để học sinh thích ứng với tương lai." },
];

export const method = {
  title: "Học để hiểu, trải nghiệm để trưởng thành",
  text: "Chúng tôi áp dụng phương pháp giáo dục tích cực, kết hợp giữa ngôn ngữ - tư duy - cảm xúc - trải nghiệm thực tế, giúp học sinh không chỉ học tốt mà còn biết sống đẹp, sống có trách nhiệm.",
  points: ["Học tập dựa trên trải nghiệm", "Lấy học sinh làm trung tâm", "Kết hợp lý thuyết và thực hành", "Đồng hành cùng phụ huynh"],
  image: "/uploads/media/about-method-f8f7810b.jpg",
};

export const belief = {
  title: "Giá trị thật tạo nên sự khác biệt",
  text: "Từ những bài học nhỏ nhất về ngôn ngữ, chúng tôi giúp học sinh hình thành tư duy độc lập, khả năng diễn đạt và sự thấu cảm. Đó là nền tảng để các em tự tin bước vào tương lai, không chỉ với kiến thức mà còn với trái tim ấm áp và trí tuệ cảm xúc.",
  stats: [
    { value: "12+", label: "Năm kinh nghiệm giáo dục", color: "text-rose" },
    { value: "5.000+", label: "Học sinh đã đồng hành", color: "text-leaf" },
    { value: "30+", label: "Giáo viên tận tâm", color: "text-navy" },
    { value: "98%", label: "Phụ huynh hài lòng", color: "text-sun" },
  ],
  quote: "Mỗi đứa trẻ đều có những tiềm năng riêng và nhiệm vụ của người thầy là giúp các em khám phá, nuôi dưỡng và tỏa sáng",
  name: "TS. Diệu Lan Phương",
  role: "Chủ nhiệm Câu lạc bộ\nNgôn ngữ & EQ",
  image: "/uploads/media/about-founder-9ddc6bcc.jpg",
};

export const programGoals = [
  { label: "Phát triển\nngôn ngữ", color: "sun", icon: "book" },
  { label: "Nuôi dưỡng\ncảm xúc", color: "leaf", icon: "heart" },
  { label: "Rèn luyện\ntư duy", color: "sky", icon: "brain" },
  { label: "Tự tin\nthể hiện", color: "rose", icon: "trophy" },
];

const levelText = "Chương trình được xây dựng dựa trên nghiên cứu chuyên sâu, kết hợp giữa lý thuyết và thực hành, giúp học sinh phát triển năng lực ngôn ngữ, tư duy và trí tuệ cảm xúc một cách tự nhiên và bền vững.";

export const programLevels = [
  {
    level: "Tiểu học",
    slug: "tieu-hoc",
    text: levelText,
    courses: [
      { title: "Tiếng Việt vui học lớp 1 - 2", points: ["Đọc trôi chảy, viết đúng chính tả", "Mở rộng vốn từ qua trò chơi", "Tự tin kể chuyện trước lớp"] },
      { title: "Tiếng Việt nâng cao lớp 3 - 4", points: ["Nâng cao năng lực đọc hiểu", "Viết đoạn văn mạch lạc", "Cảm thụ thơ, truyện thiếu nhi"] },
      { title: "Ôn thi chuyển cấp lớp 5 lên 6", points: ["Nâng cao năng lực đọc hiểu", "Luyện đề theo cấu trúc mới", "Rèn kỹ năng làm bài văn"] },
      { title: "EQ cho bé: hiểu và gọi tên cảm xúc", points: ["Nhận biết cảm xúc bản thân", "Biết lắng nghe, chia sẻ", "Ứng xử khéo léo với bạn bè"] },
      { title: "Đọc hiểu và cảm thụ văn bản lớp 5", points: ["Đọc hiểu theo thể loại", "Trả lời câu hỏi mở", "Cảm nhận nhân vật, chi tiết"] },
      { title: "Viết văn sáng tạo cho bé", points: ["Quan sát và miêu tả", "Viết thư, viết nhật ký", "Sáng tác truyện ngắn"] },
      { title: "Kể chuyện tự tin trước lớp", points: ["Nhớ và kể lại câu chuyện", "Giọng kể truyền cảm", "Tự tin trước đám đông"] },
    ],
  },
  {
    level: "THCS",
    slug: "thcs",
    text: levelText,
    courses: [
      { title: "Ngữ văn nền tảng lớp 6 - 7", points: ["Đọc hiểu theo thể loại", "Viết bài văn đúng bố cục", "Mở rộng vốn văn học"] },
      { title: "Ngữ văn nâng cao lớp 8 - 9", points: ["Rèn kỹ năng nghị luận", "Phân tích tác phẩm sâu sắc", "Diễn đạt giàu cảm xúc"] },
      { title: "Luyện thi vào lớp 10", points: ["Ôn trọng tâm theo đề thi", "Luyện đề có chấm chữa", "Chiến thuật phân bổ thời gian"] },
      { title: "Kỹ năng thuyết trình THCS", points: ["Tự tin nói trước đám đông", "Lập luận chặt chẽ", "Làm việc nhóm hiệu quả"] },
      { title: "Đọc hiểu văn bản theo chương trình mới", points: ["Đọc hiểu ngữ liệu ngoài SGK", "Kỹ năng trả lời câu hỏi", "Luyện đề kiểm tra định kỳ"] },
      { title: "Nghị luận xã hội THCS", points: ["Lập dàn ý nhanh", "Dẫn chứng theo chủ đề", "Viết đoạn 200 chữ"] },
      { title: "EQ tuổi teen: hiểu mình, hiểu bạn", points: ["Quản lý cảm xúc tuổi dậy thì", "Giao tiếp tích cực", "Giải quyết mâu thuẫn"] },
    ],
  },
  {
    level: "THPT",
    slug: "thpt",
    text: levelText,
    courses: [
      { title: "Ngữ văn chuyên sâu lớp 10 - 11", points: ["Đọc hiểu văn bản đa dạng", "Nghị luận xã hội sắc bén", "Nghị luận văn học chuyên sâu"] },
      { title: "Ôn thi tốt nghiệp THPT", points: ["Bám sát cấu trúc đề mới", "Luyện đề có chấm chữa", "Mục tiêu điểm 8+"] },
      { title: "Bồi dưỡng học sinh giỏi Văn", points: ["Mở rộng lý luận văn học", "Rèn văn phong riêng", "Luyện đề thi cấp tỉnh"] },
      { title: "Viết luận và phản biện", points: ["Tư duy phản biện", "Viết luận học thuật", "Trình bày quan điểm thuyết phục"] },
      { title: "Nghị luận văn học lớp 12", points: ["Phân tích tác phẩm trọng tâm", "So sánh, liên hệ mở rộng", "Viết bài đạt điểm cao"] },
      { title: "Đọc hiểu ngữ liệu mới THPT", points: ["Ngữ liệu ngoài sách giáo khoa", "Kỹ năng xử lý câu hỏi", "Luyện đề có chấm chữa"] },
      { title: "Kỹ năng thuyết trình và tranh biện", points: ["Xây dựng luận điểm", "Phản biện có văn hoá", "Thuyết trình trước hội đồng"] },
    ],
  },
];

const whyText = "Chúng tôi không chỉ giúp học sinh đạt điểm cao, mà còn rèn cho các em tư duy độc lập, kỹ năng làm bài, khả năng diễn đạt và sự tự tin - những hành trang quan trọng cho hành trình học tập và cuộc sống sau này.";

export const examWhy = {
  paragraphs: [
    whyText,
    "Mỗi lộ trình được thiết kế riêng theo năng lực đầu vào, bám sát cấu trúc đề thi mới và có bài kiểm tra định kỳ để phụ huynh theo dõi tiến bộ của con.",
    "Đội ngũ giáo viên giàu kinh nghiệm luyện thi chấm chữa chi tiết từng bài, chỉ ra lỗi sai và cách khắc phục, giúp học sinh vững vàng bước vào phòng thi.",
  ],
  image: "/uploads/media/about-method-f8f7810b.jpg", // ảnh tạm; khi có ảnh riêng thì tải vào Thư viện và đổi lại
};

export const schedules = [
  { level: "Tiểu học", title: "Lịch khai giảng T6 năm 2027", text: "Khai giảng các lớp Tiếng Việt và EQ cho học sinh lớp 1 - 5. Học thử miễn phí buổi đầu, xếp lớp theo bài kiểm tra đầu vào.", image: "/uploads/media/program-1-1efeecc6.jpg", slug: "tieu-hoc", to: "/lich-khai-giang/tieu-hoc" },
  { level: "THCS", title: "Lịch khai giảng T6 năm 2027", text: "Khai giảng lớp Ngữ văn nâng cao và luyện thi vào lớp 10. Lớp nhỏ tối đa 15 học sinh, có chấm chữa bài hằng tuần.", image: "/uploads/media/program-2-69cea931.jpg", slug: "thcs", to: "/lich-khai-giang/thcs" },
  { level: "THPT", title: "Lịch khai giảng T6 năm 2027", text: "Khai giảng lớp Ngữ văn chuyên sâu và ôn thi tốt nghiệp THPT, bám sát cấu trúc đề mới, luyện đề định kỳ.", image: "/uploads/media/program-3-c66ceb2d.jpg", slug: "thpt", to: "/lich-khai-giang/thpt" },
];

// ===== Góc học tập =====
export const lessonVideos = [
  { title: "Video bài giảng", summary: "Tự tin giao tiếp - Thấu hiểu bản thân - Lan tỏa yêu thương", poster: "/uploads/media/post-1-85bc8621.jpg", videoUrl: "/video/lesson-1.webm" },
  { title: "Video bài giảng", summary: "Đọc hiểu văn bản - Cảm thụ văn học - Viết sáng tạo", poster: "/uploads/media/post-2-ea6a913c.jpg", videoUrl: "/video/lesson-2.webm" },
  { title: "Video bài giảng", summary: "Nhận biết cảm xúc - Ứng xử khéo léo - Làm việc nhóm", poster: "/uploads/media/post-3-46223e5e.jpg", videoUrl: "/video/lesson-3.webm" },
  { title: "Video bài giảng", summary: "Kể chuyện sáng tạo - Mở rộng vốn từ - Tự tin trước lớp", poster: "/uploads/media/corner-1-91dfe41d.jpg", videoUrl: "/video/lesson-4.webm" },
  { title: "Video bài giảng", summary: "Nghị luận xã hội - Lập luận chặt chẽ - Dẫn chứng thuyết phục", poster: "/uploads/media/corner-3-9321b16d.jpg", videoUrl: "/video/lesson-5.webm" },
  { title: "Video bài giảng", summary: "Thuyết trình tự tin - Giọng nói - Ngôn ngữ cơ thể", poster: "/uploads/media/activity-1-fec92223.jpg", videoUrl: "/video/lesson-6.webm" },
];

const docText = "Để bắt đầu học bạn cần chọn cho mình tài liệu thích hợp";
export const documents = [
  { title: "Tiểu học", text: docText, color: "sun", to: "/tai-lieu/loai/tai-lieu/cap/tieu-hoc" },
  { title: "THCS", text: docText, color: "leaf", to: "/tai-lieu/loai/tai-lieu/cap/thcs" },
  { title: "THPT", text: docText, color: "sky", to: "/tai-lieu/loai/tai-lieu/cap/thpt" },
];
export const examPapers = [
  { title: "Tiểu học", text: docText, color: "sun", to: "/tai-lieu/loai/de-thi/cap/tieu-hoc" },
  { title: "Cấp 2", text: docText, color: "leaf", to: "/tai-lieu/loai/de-thi/cap/thcs" },
  { title: "Cấp 3", text: docText, color: "sky", to: "/tai-lieu/loai/de-thi/cap/thpt" },
];

export const parentsCorner = {
  title: "Góc cha mẹ",
  text: "Đồng hành cùng con trên hành trình học tập và trưởng thành.",
  image: "/uploads/media/parents-corner-4fee2928.jpg",
  to: "/bai-viet/chuyen-muc/goc-cha-me",
};

// ===== Liên hệ =====
export const contactPage = {
  intro: "Để lại thông tin, đội ngũ tư vấn sẽ gọi lại trong vòng 24 giờ để giúp gia đình chọn lộ trình phù hợp nhất cho con.",
  hotline: "0123.456.789",
  email: "info@ngonnguvaeq.vn",
  address: "Lô 2, số 35 Lê Văn Thiêm, Phường Thanh Xuân, Thành phố Hà Nội",
  centerName: "Trung tâm Bồi dưỡng Văn hóa Cánh Cam\nCLB Ngôn ngữ và EQ",
  // Bản đồ: gõ địa chỉ bình thường HOẶC dán link Google Maps (không cần mã HTML)
  mapName: "Trung tâm Cánh Cam",
  map: "Lô 2, số 35 Lê Văn Thiêm, Thanh Xuân, Hà Nội",
};

// Ảnh tạm theo cấp học (sau này mỗi khoá có ảnh riêng từ admin) + danh sách khoá của 1 cấp
export const levelImage = { "Tiểu học": "/uploads/media/program-1-1efeecc6.jpg", THCS: "/uploads/media/program-2-69cea931.jpg", THPT: "/uploads/media/program-3-c66ceb2d.jpg" };
export const coursesOfLevel = (lv) => lv.courses.map((c) => ({ ...c, level: lv.level, image: levelImage[lv.level] }));
