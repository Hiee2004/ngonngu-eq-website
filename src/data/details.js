// Nội dung chi tiết cho 3 trang: giáo viên, khoá học, lịch khai giảng.
// Sau khi nối API, các thông tin này sẽ nhập trong trang quản trị.

// ===== Giáo viên =====
// levels / subjects: dùng để tìm "Khoá học phụ trách" (khớp với cấp học + môn của khoá)
export const teacherProfiles = {
  "nguyen-thu-ha": {
    experience: 12, students: 1200, levels: ["THCS"], subjects: ["Ngữ văn"],
    education: ["Thạc sĩ Lý luận và Phương pháp dạy học Ngữ văn - ĐH Sư phạm Hà Nội", "Cử nhân Sư phạm Ngữ văn - ĐH Sư phạm Hà Nội"],
    specialties: ["Luyện thi vào lớp 10", "Bồi dưỡng học sinh giỏi Văn THCS", "Nghị luận văn học"],
    achievements: ["Hơn 200 học sinh đỗ vào các trường THPT công lập top đầu", "Giáo viên dạy giỏi cấp Thành phố", "Hướng dẫn 15 học sinh đạt giải HSG cấp Quận, Thành phố"],
    intro: "Cô Hà tin rằng mỗi bài văn hay bắt đầu từ việc các con được đọc nhiều và được lắng nghe. Trong lớp, cô luôn dành thời gian chữa từng bài viết, chỉ ra điểm mạnh trước rồi mới góp ý điểm cần sửa, giúp các con tiến bộ mà không áp lực.",
  },
  "tran-minh-anh": {
    experience: 8, students: 900, levels: ["Tiểu học"], subjects: ["Tiếng Việt"],
    education: ["Cử nhân Giáo dục Tiểu học - ĐH Sư phạm Hà Nội", "Chứng chỉ Phương pháp dạy đọc cho trẻ"],
    specialties: ["Tiếng Việt lớp 1 - 5", "Đọc hiểu và cảm thụ văn bản", "Viết văn sáng tạo"],
    achievements: ["Xây dựng góc đọc sách cho hơn 30 lớp học", "Giáo viên dạy giỏi cấp Quận", "Tác giả bộ phiếu luyện viết đoạn văn lớp 3 - 5"],
    intro: "Cô Minh Anh biến mỗi giờ Tiếng Việt thành một buổi kể chuyện. Các con được đóng vai nhân vật, vẽ tranh minh hoạ rồi mới viết, nhờ vậy các con nhớ lâu và yêu thích việc viết hơn.",
  },
  "le-quang-huy": {
    experience: 15, students: 1500, levels: ["THPT"], subjects: ["Ngữ văn"],
    education: ["Thạc sĩ Văn học Việt Nam - ĐH Khoa học Xã hội và Nhân văn", "Cử nhân Sư phạm Ngữ văn"],
    specialties: ["Ôn thi tốt nghiệp THPT", "Nghị luận văn học lớp 12", "Đọc hiểu ngữ liệu mới"],
    achievements: ["Nhiều học sinh đạt điểm 9+ môn Văn thi tốt nghiệp", "Biên soạn bộ đề luyện thi theo cấu trúc mới", "Báo cáo viên chuyên đề đổi mới kiểm tra đánh giá"],
    intro: "Thầy Huy dạy học sinh cách hiểu đề trước khi viết. Mỗi buổi học có một đề luyện ngắn và phần chữa chi tiết, giúp các con nắm chắc cách phân bổ thời gian và tránh lạc đề.",
  },
  "pham-van-duc": {
    experience: 20, students: 3000, levels: ["Tiểu học", "THCS", "THPT"], subjects: ["Ngữ văn", "Tiếng Việt"],
    education: ["Tiến sĩ Ngôn ngữ học - Viện Ngôn ngữ học", "Thạc sĩ Ngôn ngữ học"],
    specialties: ["Xây dựng chương trình học", "Đào tạo giáo viên", "Ngôn ngữ học ứng dụng"],
    achievements: ["Chủ biên khung chương trình Ngôn ngữ và EQ", "Tác giả nhiều bài báo khoa học về dạy học tiếng Việt", "Cố vấn chuyên môn cho nhiều trung tâm giáo dục"],
    intro: "Thầy Đức là người đặt nền móng cho lộ trình học của trung tâm: học sinh học ngôn ngữ để hiểu mình, hiểu người và tự tin thể hiện. Thầy trực tiếp góp ý giáo án và dự giờ các lớp mỗi tháng.",
  },
  "do-thi-lan": {
    experience: 10, students: 800, levels: ["Tiểu học", "THCS"], subjects: ["Kỹ năng EQ"],
    education: ["Cử nhân Tâm lý học - ĐH Khoa học Xã hội và Nhân văn", "Chứng chỉ Giáo dục cảm xúc - xã hội (SEL)"],
    specialties: ["Kỹ năng EQ cho trẻ", "Kỹ năng giao tiếp", "Tổ chức hoạt động trải nghiệm"],
    achievements: ["Tổ chức hơn 50 buổi ngày hội EQ", "Xây dựng bộ thẻ cảm xúc dùng trong lớp học", "Tư vấn cho hơn 300 gia đình"],
    intro: "Cô Lan giúp các con gọi tên cảm xúc, bình tĩnh khi gặp khó khăn và biết lắng nghe bạn bè. Lớp của cô luôn có trò chơi, thảo luận nhóm và phần chia sẻ cuối buổi.",
  },
  "vu-hoang-nam": {
    experience: 11, students: 1000, levels: ["THCS"], subjects: ["Ngữ văn"],
    education: ["Thạc sĩ Văn học - ĐH Sư phạm Hà Nội", "Cử nhân Sư phạm Ngữ văn chất lượng cao"],
    specialties: ["Luyện thi vào lớp 10 chuyên Văn", "Nghị luận xã hội", "Rèn giọng văn riêng"],
    achievements: ["Nhiều học sinh đỗ lớp chuyên Văn các trường chuyên", "Giải Nhất thi giáo viên dạy giỏi cấp Quận", "Biên soạn tài liệu nghị luận xã hội THCS"],
    intro: "Thầy Nam chú trọng tư duy lập luận: mỗi luận điểm phải có lý lẽ và dẫn chứng thuyết phục. Học sinh của thầy được luyện viết thường xuyên và nhận nhận xét chi tiết sau mỗi bài.",
  },
  "nguyen-bao-ngoc": {
    experience: 6, students: 500, levels: ["Tiểu học"], subjects: ["Tiếng Việt"],
    education: ["Cử nhân Giáo dục Tiểu học - ĐH Sư phạm Hà Nội 2"],
    specialties: ["Tiếng Việt lớp 1 - 3", "Luyện đọc trôi chảy", "Chính tả và vốn từ"],
    achievements: ["Lớp học có 100% học sinh đọc trôi chảy sau 3 tháng", "Giáo viên được phụ huynh bình chọn yêu thích", "Thiết kế bộ trò chơi học chữ"],
    intro: "Cô Ngọc kiên nhẫn với từng con, đặc biệt các bạn mới vào lớp 1. Các con học chữ qua trò chơi, bài hát và câu chuyện, nên mỗi buổi học đều nhẹ nhàng, vui vẻ.",
  },
  "hoang-thi-mai": {
    experience: 9, students: 700, levels: ["THCS", "THPT"], subjects: ["Kỹ năng thuyết trình"],
    education: ["Cử nhân Báo chí - Học viện Báo chí và Tuyên truyền", "Chứng chỉ Huấn luyện kỹ năng mềm"],
    specialties: ["Thuyết trình trước đám đông", "Tranh biện", "Làm việc nhóm"],
    achievements: ["Huấn luyện đội tranh biện đạt giải cấp Thành phố", "Tổ chức cuộc thi hùng biện nhí hằng năm", "Hơn 100 buổi workshop kỹ năng"],
    intro: "Cô Mai giúp các con vượt qua nỗi sợ nói trước đám đông bằng từng bước nhỏ: nói trong nhóm, nói trước lớp rồi lên sân khấu. Mỗi khoá kết thúc bằng một buổi thuyết trình có phụ huynh tham dự.",
  },
  "dang-minh-tuan": {
    experience: 13, students: 1100, levels: ["THPT"], subjects: ["Ngữ văn"],
    education: ["Thạc sĩ Lý luận văn học - ĐH Khoa học Xã hội và Nhân văn", "Cử nhân Sư phạm Ngữ văn"],
    specialties: ["Nghị luận xã hội", "Tư duy phản biện", "Viết luận học thuật"],
    achievements: ["Học sinh đạt giải HSG Văn cấp Thành phố", "Tác giả chuyên đề nghị luận xã hội cho học sinh cuối cấp", "Giáo viên dạy giỏi cấp Thành phố"],
    intro: "Thầy Tuấn khuyến khích học sinh đặt câu hỏi và tranh luận. Các buổi học của thầy thường bắt đầu bằng một vấn đề thời sự để các con cùng phân tích trước khi viết bài.",
  },
  "le-thu-trang": {
    experience: 7, students: 600, levels: ["Tiểu học", "THCS", "THPT"], subjects: ["Kỹ năng EQ"],
    education: ["Thạc sĩ Tâm lý học lâm sàng trẻ em và vị thành niên", "Cử nhân Tâm lý học"],
    specialties: ["Tham vấn tâm lý học đường", "Quản lý căng thẳng mùa thi", "Kết nối cha mẹ - con cái"],
    achievements: ["Tổ chức chuỗi buổi nói chuyện cho phụ huynh", "Đồng hành cùng học sinh trong các kỳ thi chuyển cấp", "Xây dựng bộ công cụ theo dõi cảm xúc"],
    intro: "Cô Trang lắng nghe các con bằng sự tôn trọng và không phán xét. Cô cũng thường xuyên trao đổi với phụ huynh để cả gia đình cùng đồng hành với con.",
  },
};

// ===== Khoá học =====
// Thông tin lớp học theo cấp học (khoá nào cũng có, admin sửa riêng sau)
export const courseInfoByLevel = {
  "Tiểu học": { duration: "24 buổi (3 tháng)", lesson: "90 phút / buổi", classSize: "8 - 12 học sinh", sessions: "2 buổi / tuần" },
  THCS: { duration: "32 buổi (4 tháng)", lesson: "120 phút / buổi", classSize: "10 - 15 học sinh", sessions: "2 buổi / tuần" },
  THPT: { duration: "36 buổi (4,5 tháng)", lesson: "120 phút / buổi", classSize: "10 - 15 học sinh", sessions: "2 buổi / tuần" },
};

// Lộ trình học: khoá học thường và khoá luyện thi
export const roadmaps = {
  program: [
    { title: "Kiểm tra đầu vào", text: "Đánh giá năng lực đọc hiểu, viết và giao tiếp để xếp lớp phù hợp." },
    { title: "Xây nền tảng", text: "Củng cố kiến thức cốt lõi, mở rộng vốn từ và hình thành thói quen đọc." },
    { title: "Rèn kỹ năng", text: "Luyện đọc hiểu, viết đoạn, viết bài và trình bày ý kiến trước lớp." },
    { title: "Vận dụng và tổng kết", text: "Làm dự án nhỏ, thuyết trình sản phẩm và nhận báo cáo tiến bộ cuối khoá." },
  ],
  exam: [
    { title: "Kiểm tra đầu vào", text: "Làm bài thi thử để xác định điểm mạnh, điểm yếu và mục tiêu điểm số." },
    { title: "Hệ thống kiến thức", text: "Ôn tập trọng tâm theo cấu trúc đề thi mới, có tài liệu riêng cho từng chuyên đề." },
    { title: "Luyện đề theo dạng", text: "Luyện từng dạng câu hỏi, chấm chữa chi tiết và rút kinh nghiệm sau mỗi bài." },
    { title: "Tăng tốc trước kỳ thi", text: "Thi thử định kỳ trong thời gian thật, luyện chiến thuật phân bổ thời gian." },
  ],
};

export const courseBenefits = [
  "Lớp nhỏ, giáo viên theo sát từng học sinh",
  "Tài liệu riêng biên soạn theo chương trình mới",
  "Chấm chữa bài chi tiết sau mỗi buổi học",
  "Báo cáo tiến bộ gửi phụ huynh hằng tháng",
  "Học bù miễn phí khi con nghỉ có lý do",
  "Học thử miễn phí buổi đầu tiên",
];

export const courseFaqs = [
  { q: "Con có được học thử trước khi đăng ký không?", a: "Có. Con được học thử miễn phí 1 buổi để làm quen với giáo viên và lớp học trước khi phụ huynh quyết định." },
  { q: "Làm sao biết con phù hợp với lớp nào?", a: "Con làm bài kiểm tra đầu vào khoảng 30 phút. Giáo viên sẽ tư vấn lớp phù hợp với năng lực và mục tiêu của con." },
  { q: "Phụ huynh theo dõi việc học của con như thế nào?", a: "Sau mỗi buổi, giáo viên cập nhật nhận xét qua Zalo nhóm lớp. Cuối mỗi tháng phụ huynh nhận báo cáo tiến bộ chi tiết." },
  { q: "Nếu con nghỉ học thì sao?", a: "Con được học bù ở lớp cùng trình độ hoặc nhận video bài giảng và bài tập để tự ôn tập ở nhà." },
];

// ===== Lịch khai giảng =====
// Các lớp sắp mở theo cấp học (slug khớp với schedules trong pages.js)
export const openings = {
  "tieu-hoc": [
    { course: "Tiếng Việt vui học lớp 1 - 2", date: "06/06/2027", time: "Thứ 3, 5 · 17:30 - 19:00", seats: 4 },
    { course: "Tiếng Việt nâng cao lớp 3 - 4", date: "08/06/2027", time: "Thứ 2, 4 · 17:30 - 19:00", seats: 6 },
    { course: "Ôn thi chuyển cấp lớp 5 lên 6", date: "10/06/2027", time: "Thứ 7, CN · 8:00 - 9:30", seats: 3 },
    { course: "EQ cho bé: hiểu và gọi tên cảm xúc", date: "13/06/2027", time: "Chủ nhật · 9:00 - 10:30", seats: 8 },
  ],
  thcs: [
    { course: "Ngữ văn nền tảng lớp 6 - 7", date: "05/06/2027", time: "Thứ 3, 5 · 18:00 - 20:00", seats: 5 },
    { course: "Ngữ văn nâng cao lớp 8 - 9", date: "07/06/2027", time: "Thứ 2, 6 · 18:00 - 20:00", seats: 4 },
    { course: "Luyện thi vào lớp 10", date: "09/06/2027", time: "Thứ 7, CN · 14:00 - 16:00", seats: 2 },
    { course: "Kỹ năng thuyết trình THCS", date: "14/06/2027", time: "Thứ 7 · 9:00 - 11:00", seats: 7 },
  ],
  thpt: [
    { course: "Ngữ văn chuyên sâu lớp 10 - 11", date: "06/06/2027", time: "Thứ 4, 6 · 18:30 - 20:30", seats: 6 },
    { course: "Ôn thi tốt nghiệp THPT", date: "08/06/2027", time: "Thứ 3, 5 · 18:30 - 20:30", seats: 3 },
    { course: "Bồi dưỡng học sinh giỏi Văn", date: "12/06/2027", time: "Chủ nhật · 14:00 - 16:30", seats: 5 },
    { course: "Viết luận và phản biện", date: "15/06/2027", time: "Thứ 7 · 14:00 - 16:00", seats: 8 },
  ],
};

export const scheduleOffers = [
  "Giảm 10% học phí khi đăng ký trước ngày khai giảng 2 tuần",
  "Giảm thêm 5% cho anh chị em ruột cùng học",
  "Tặng bộ tài liệu và sổ tay học tập cho học sinh mới",
  "Học thử miễn phí buổi đầu tiên",
];

export const registerSteps = [
  { title: "Đăng ký tư vấn", text: "Để lại thông tin qua form, hotline hoặc Zalo." },
  { title: "Kiểm tra đầu vào", text: "Con làm bài kiểm tra ngắn, miễn phí, khoảng 30 phút." },
  { title: "Học thử miễn phí", text: "Con học thử 1 buổi để làm quen giáo viên và lớp." },
  { title: "Nhập học", text: "Hoàn tất thủ tục, nhận tài liệu và lịch học chính thức." },
];
