// Dữ liệu mẫu của trang chủ. Bước sau sẽ lấy từ API (admin quản lý) thay cho file này.

export const menu = [
  {
    label: "Về chúng tôi",
    to: "/gioi-thieu",
    children: [
      { label: "Giới thiệu", to: "/gioi-thieu" },
      { label: "Đội ngũ giáo viên", to: "/giao-vien" },
      { label: "Cơ sở vật chất", to: "/co-so-vat-chat" },
    ],
  },
  {
    label: "Chương trình học",
    to: "/chuong-trinh-hoc",
    children: [
      { label: "Tiểu học", to: "/chuong-trinh-hoc/tieu-hoc" },
      { label: "THCS", to: "/chuong-trinh-hoc/thcs" },
      { label: "THPT", to: "/chuong-trinh-hoc/thpt" },
    ],
  },
  {
    label: "Luyện thi",
    to: "/luyen-thi",
    children: [
      { label: "Thi chuyển cấp lớp 5 lên 6", to: "/luyen-thi/lop-6" },
      { label: "Thi vào lớp 10", to: "/luyen-thi/lop-10" },
      { label: "Thi tốt nghiệp THPT", to: "/luyen-thi/thpt" },
    ],
  },
  { label: "Lịch khai giảng", to: "/lich-khai-giang" },
  {
    label: "Góc học tập",
    to: "/goc-hoc-tap",
    children: [
      { label: "Kho tài liệu", to: "/tai-lieu/loai/tai-lieu" },
      { label: "Đề thi và đáp án", to: "/tai-lieu/loai/de-thi" },
      { label: "Bài viết hữu ích", to: "/bai-viet/chuyen-muc/bai-viet-huu-ich" },
    ],
  },
  { label: "Liên hệ", to: "/lien-he" },
];

export const grades = ["Lớp 1", "Lớp 2", "Lớp 3", "Lớp 4", "Lớp 5", "Lớp 6", "Lớp 7", "Lớp 8", "Lớp 9", "Lớp 10", "Lớp 11", "Lớp 12"];
export const subjects = ["Ngữ văn", "Tiếng Việt", "Tiếng Anh", "Kỹ năng EQ", "Kỹ năng thuyết trình"];

// Màu nhãn cấp học: Tiểu học vàng, THCS xanh lá, THPT xanh dương
export const levelColors = {
  "Tiểu học": { badge: "bg-sun", text: "text-sun", check: "text-sun" },
  THCS: { badge: "bg-leaf", text: "text-leaf", check: "text-leaf" },
  THPT: { badge: "bg-sky", text: "text-sky", check: "text-sky" },
};

export const programs = [
  {
    level: "Tiểu học",
    title: "Tiếng Việt vui học lớp 1 - 5",
    image: "/uploads/media/program-1-1efeecc6.jpg",
    points: ["Đọc hiểu và cảm thụ văn bản", "Viết câu, viết đoạn mạch lạc", "Tự tin kể chuyện trước lớp"],
  },
  {
    level: "THCS",
    title: "Ngữ văn nâng cao lớp 6 - 9",
    image: "/uploads/media/program-2-69cea931.jpg",
    points: ["Nâng cao năng lực đọc hiểu", "Rèn kỹ năng nghị luận", "Mở rộng vốn văn học"],
  },
  {
    level: "THPT",
    title: "Ngữ văn chuyên sâu THPT",
    image: "/uploads/media/program-3-c66ceb2d.jpg",
    points: ["Phân tích tác phẩm theo chủ đề", "Viết bài nghị luận xã hội", "Phát triển tư duy phản biện"],
  },
  {
    level: "Tiểu học",
    title: "Kỹ năng EQ cho học sinh tiểu học",
    image: "/uploads/media/activity-2-ef14e37f.jpg",
    points: ["Nhận biết và gọi tên cảm xúc", "Biết lắng nghe, chia sẻ", "Tự tin giao tiếp"],
  },
  {
    level: "THCS",
    title: "Kỹ năng thuyết trình cho học sinh THCS",
    image: "/uploads/media/activity-1-fec92223.jpg",
    points: ["Tự tin nói trước đám đông", "Sắp xếp ý mạch lạc", "Làm chủ giọng nói, cử chỉ"],
  },
  {
    level: "Tiểu học",
    title: "Đọc sách cùng con lớp 1 - 3",
    image: "/uploads/media/corner-1-91dfe41d.jpg",
    points: ["Hình thành thói quen đọc", "Kể lại câu chuyện đã đọc", "Mở rộng vốn từ tự nhiên"],
  },
  {
    level: "THPT",
    title: "Viết luận và tư duy phản biện",
    image: "/uploads/media/post-2-ea6a913c.jpg",
    points: ["Lập luận chặt chẽ, có dẫn chứng", "Phản biện ý kiến trái chiều", "Viết luận học thuật"],
  },
  {
    level: "THCS",
    title: "EQ tuổi teen: hiểu mình, hiểu bạn",
    image: "/uploads/media/activity-3-69bbc5d4.jpg",
    points: ["Quản lý cảm xúc tuổi dậy thì", "Giao tiếp tích cực với bố mẹ", "Ứng xử khéo léo với bạn bè"],
  },
];

export const exams = [
  {
    level: "Tiểu học",
    title: "Ôn thi chuyển cấp lớp 5 lên 6",
    image: "/uploads/media/program-1-1efeecc6.jpg",
    points: ["Nâng cao năng lực đọc hiểu", "Luyện đề sát cấu trúc đề thi", "Rèn kỹ năng làm bài tự luận"],
  },
  {
    level: "THCS",
    title: "Luyện thi vào lớp 10",
    image: "/uploads/media/program-2-69cea931.jpg",
    points: ["Hệ thống kiến thức trọng tâm", "Luyện đề theo từng dạng bài", "Chấm chữa bài chi tiết"],
  },
  {
    level: "THPT",
    title: "Luyện thi tốt nghiệp THPT",
    image: "/uploads/media/program-3-c66ceb2d.jpg",
    points: ["Ôn tập theo chuyên đề", "Thi thử định kỳ có chấm điểm", "Chiến lược phân bổ thời gian"],
  },
  {
    level: "THCS",
    title: "Luyện thi học sinh giỏi Ngữ văn",
    image: "/uploads/media/corner-3-9321b16d.jpg",
    points: ["Bồi dưỡng năng khiếu văn chương", "Luyện đề thi các năm", "Phát triển giọng văn riêng"],
  },
  {
    level: "Tiểu học",
    title: "Luyện đề Tiếng Việt vào lớp 6 chất lượng cao",
    image: "/uploads/media/corner-2-7a895fa7.jpg",
    points: ["Đề thi các trường chất lượng cao", "Rèn kỹ năng đọc hiểu nhanh", "Chấm chữa bài văn chi tiết"],
  },
  {
    level: "THCS",
    title: "Tăng tốc Ngữ văn vào lớp 10 (8 tuần)",
    image: "/uploads/media/corner-3-9321b16d.jpg",
    points: ["Tổng ôn kiến thức trọng tâm", "Thi thử hằng tuần", "Mục tiêu điểm 8+"],
  },
  {
    level: "THCS",
    title: "Luyện thi vào lớp 10 chuyên Văn",
    image: "/uploads/media/post-1-85bc8621.jpg",
    points: ["Nghị luận văn học chuyên sâu", "Đề thi chuyên các năm", "Rèn giọng văn riêng"],
  },
  {
    level: "THPT",
    title: "Luyện đề Ngữ văn tốt nghiệp THPT cấp tốc",
    image: "/uploads/media/post-3-46223e5e.jpg",
    points: ["Bám sát đề minh họa mới", "Dàn ý mẫu theo dạng đề", "Kỹ năng làm bài trong 120 phút"],
  },
];

export const corner = {
  posts: [
    { title: "5 cách giúp con yêu thích đọc sách mỗi ngày", image: "/uploads/media/corner-1-91dfe41d.jpg", to: "/bai-viet/giup-con-yeu-doc-sach" },
    { title: "Bí quyết viết đoạn văn hay cho học sinh tiểu học", image: "/uploads/media/corner-2-7a895fa7.jpg", to: "/bai-viet/bi-quyet-viet-doan-van" },
    { title: "Lộ trình ôn thi vào lớp 10 môn Ngữ văn hiệu quả", image: "/uploads/media/corner-3-9321b16d.jpg", to: "/bai-viet/lo-trinh-on-thi-lop-10" },
    { title: "Ngày hội học sinh: sân chơi kỹ năng và sáng tạo", image: "/uploads/media/corner-4-54839b0d.jpg", to: "/bai-viet/ngay-hoi-hoc-sinh" },
  ],
  featured: {
    heading: "Chia sẻ và đồng hành",
    tagline: "Tự tin giao tiếp - Thấu hiểu bản thân - Lan tỏa yêu thương",
    image: "/uploads/media/corner-video-poster-7cca835c.jpg", // ảnh bìa video
    videoUrl: "/video/lesson-3.webm", // video mẫu; thay bằng link YouTube hoặc file .mp4 của video thật
    title: "Khi trẻ hiểu cảm xúc của mình, trẻ học tốt hơn và sống hạnh phúc hơn",
    summary: "Chia sẻ từ đội ngũ giáo viên về cách cha mẹ cùng con nhận biết cảm xúc, rèn sự tự tin và kỹ năng giao tiếp ngay từ những năm đầu đến trường.",
    to: "/bai-viet/chia-se-va-dong-hanh",
  },
};

export const activities = [
  {
    date: "01/10/2026",
    image: "/uploads/media/activity-1-fec92223.jpg",
    title: "Câu lạc bộ ngoại ngữ: Hello - Xin chào - Bonjour",
    summary: "Học sinh giao lưu, giới thiệu bản thân bằng nhiều thứ tiếng và tìm hiểu văn hoá các nước trên thế giới.",
    to: "/bai-viet/clb-ngoai-ngu",
  },
  {
    date: "24/09/2026",
    image: "/uploads/media/activity-2-ef14e37f.jpg",
    title: "Giờ học cảm xúc: con biết chia sẻ và lắng nghe",
    summary: "Qua trò chơi và thảo luận nhóm, các con học cách gọi tên cảm xúc và bày tỏ suy nghĩ của mình.",
    to: "/bai-viet/gio-hoc-cam-xuc",
  },
  {
    date: "15/09/2026",
    image: "/uploads/media/activity-3-69bbc5d4.jpg",
    title: "Ngày hội ABC và EQ dành cho học sinh tiểu học",
    summary: "Một buổi học trải nghiệm kết hợp ngôn ngữ và trí tuệ cảm xúc với nhiều hoạt động sáng tạo.",
    to: "/bai-viet/ngay-hoi-abc-eq",
  },
  {
    date: "05/09/2026",
    image: "/uploads/media/corner-4-54839b0d.jpg",
    title: "Lễ khai giảng năm học mới 2026 - 2027",
    summary: "Chào đón học sinh khoá mới với chương trình văn nghệ và những phần quà ý nghĩa.",
    to: "/bai-viet/le-khai-giang",
  },
  {
    date: "28/08/2026",
    image: "/uploads/media/corner-1-91dfe41d.jpg",
    title: "Hội sách mùa thu: đổi sách cũ, đọc sách mới",
    summary: "Học sinh mang sách cũ đến trao đổi, cùng giới thiệu cuốn sách yêu thích với bạn bè.",
    to: "/bai-viet/hoi-sach-mua-thu",
  },
  {
    date: "20/08/2026",
    image: "/uploads/media/activity-1-fec92223.jpg",
    title: "Cuộc thi hùng biện nhí: Em kể chuyện quê hương",
    summary: "Các con tự tin đứng trên sân khấu kể về quê hương, gia đình bằng giọng kể truyền cảm.",
    to: "/bai-viet/hung-bien-nhi",
  },
  {
    date: "10/08/2026",
    image: "/uploads/media/post-3-46223e5e.jpg",
    title: "Trại hè kỹ năng: Thấu hiểu cảm xúc",
    summary: "Ba ngày trải nghiệm với trò chơi đồng đội, nhật ký cảm xúc và hoạt động ngoài trời.",
    to: "/bai-viet/trai-he-ky-nang",
  },
  {
    date: "25/07/2026",
    image: "/uploads/media/corner-3-9321b16d.jpg",
    title: "Buổi gặp mặt phụ huynh đầu năm học",
    summary: "Giáo viên chia sẻ lộ trình học, cách theo dõi tiến bộ và giải đáp thắc mắc của phụ huynh.",
    to: "/bai-viet/gap-mat-phu-huynh",
  },
];

// slug: đường dẫn trang chi tiết /giao-vien/<slug>
export const teachers = [
  { slug: "nguyen-thu-ha", name: "ThS. Nguyễn Thu Hà", role: "Giáo viên Ngữ văn THCS", bio: "Hơn 10 năm kinh nghiệm luyện thi vào lớp 10 và bồi dưỡng học sinh giỏi.", image: "/uploads/media/teacher-1-041937fb.jpg" },
  { slug: "tran-minh-anh", name: "Cô Trần Minh Anh", role: "Giáo viên Tiếng Việt tiểu học", bio: "Giúp các con yêu tiếng Việt qua đọc sách, kể chuyện và viết sáng tạo.", image: "/uploads/media/teacher-2-d629b1da.jpg" },
  { slug: "le-quang-huy", name: "Thầy Lê Quang Huy", role: "Giáo viên Ngữ văn THPT", bio: "Chuyên ôn thi tốt nghiệp THPT, nhiều học sinh đạt điểm 9 trở lên.", image: "/uploads/media/teacher-3-4c25d2e0.jpg" },
  { slug: "pham-van-duc", name: "TS. Phạm Văn Đức", role: "Cố vấn chuyên môn", bio: "Tiến sĩ Ngôn ngữ học, xây dựng lộ trình học cho từng cấp học.", image: "/uploads/media/teacher-4-73123b26.jpg" },
  { slug: "do-thi-lan", name: "Cô Đỗ Thị Lan", role: "Chủ nhiệm CLB kỹ năng EQ", bio: "Đồng hành cùng học sinh rèn sự tự tin và kỹ năng giao tiếp.", image: "/uploads/media/teacher-5-c9c5b9d5.jpg" },
  { slug: "vu-hoang-nam", name: "Thầy Vũ Hoàng Nam", role: "Giáo viên luyện thi vào lớp 10", bio: "Nhiều năm ôn thi chuyên Văn, giúp học sinh làm chủ kỹ năng nghị luận.", image: "/uploads/media/teacher-3-4c25d2e0.jpg" },
  { slug: "nguyen-bao-ngoc", name: "Cô Nguyễn Bảo Ngọc", role: "Giáo viên Tiếng Việt lớp 1 - 3", bio: "Kiên nhẫn, vui vẻ, giúp các con yêu thích đọc viết từ những ngày đầu.", image: "/uploads/media/teacher-2-d629b1da.jpg" },
  { slug: "hoang-thi-mai", name: "Cô Hoàng Thị Mai", role: "Giáo viên kỹ năng thuyết trình", bio: "Huấn luyện học sinh tự tin nói trước đám đông qua các dự án nhóm.", image: "/uploads/media/teacher-5-c9c5b9d5.jpg" },
  { slug: "dang-minh-tuan", name: "Thầy Đặng Minh Tuấn", role: "Giáo viên Ngữ văn THPT", bio: "Chuyên đề nghị luận xã hội, rèn tư duy phản biện cho học sinh cuối cấp.", image: "/uploads/media/teacher-4-73123b26.jpg" },
  { slug: "le-thu-trang", name: "ThS. Lê Thu Trang", role: "Chuyên viên tâm lý học đường", bio: "Đồng hành cùng học sinh và phụ huynh trong các vấn đề cảm xúc tuổi học trò.", image: "/uploads/media/teacher-1-041937fb.jpg" },
];

export const contact = {
  // Messenger: m.me/<tên trang Facebook>; Zalo: zalo.me/<số điện thoại>. Đang là link mẫu, thay bằng trang thật.
  messenger: "https://m.me/facebook",
  zalo: "https://zalo.me/0812034714",
  hotlines: ["0123.456.789", "0123.987.000"],
};

export const company = {
  name: "Công ty Cổ phần Sách Cánh Cam",
  taxCode: "0110896942",
  address: "Lô 2, số 35 Lê Văn Thiêm, Phường Thanh Xuân, Thành phố Hà Nội.",
  hotline: "0812 034 714",
  email: "canhcambooks.com@gmail.com",
  quickLinks: [
    { label: "Giới thiệu", to: "/gioi-thieu" },
    { label: "Cơ sở vật chất", to: "/co-so-vat-chat" },
    { label: "Tin tức & Sự kiện", to: "/bai-viet" },
    { label: "Liên hệ", to: "/lien-he" },
  ],
  policies: [
    { label: "Chính sách bảo mật", to: "/chinh-sach-bao-mat" },
    { label: "Hướng dẫn đăng ký khóa học", to: "/huong-dan-dang-ky" },
    { label: "Chính sách hoàn học phí", to: "/chinh-sach-hoan-hoc-phi" },
    { label: "Điều khoản sử dụng", to: "/dieu-khoan-su-dung" },
  ],
  // Fanpage: dán link trang Facebook bình thường (khung tự hiện). Đang là link mẫu.
  fanpage: "https://www.facebook.com/facebook",
  socials: [
    { name: "facebook", url: "https://facebook.com" },
    { name: "instagram", url: "https://instagram.com" },
    { name: "twitter", url: "https://twitter.com" },
    { name: "youtube", url: "https://youtube.com" },
  ],
  copyright: "Copyright ©2026 Ngonngu&EQ. All Rights Reserved. Designed by Vicogroup",
};
