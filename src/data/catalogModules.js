// Cấu hình cho Khoá học và Luyện thi. Trang admin dùng chung 1 bộ component, chỉ khác cấu hình ở đây.
// fields: trường riêng (hiện ở form admin + cột "Thông tin" trong danh sách)
export const levels = ["Tiểu học", "THCS", "THPT"];
export const subjects = ["Tiếng Việt", "Ngữ văn", "Kỹ năng EQ", "Kỹ năng thuyết trình"];

const fields = [
  { name: "level", label: "Cấp học", type: "select", options: levels, default: levels[0] },
  { name: "subject", label: "Môn học", type: "select", options: ["", ...subjects] },
  { name: "grades", label: "Lớp học (vd: 6,7,8,9)", type: "text", placeholder: "6,7,8,9" },
  { name: "points", label: "3 ý chính trên thẻ (mỗi ý 1 dòng)", type: "textarea" },
];

const meta = (x) =>
  [
    { label: "Cấp", value: x.level, highlight: true },
    x.subject && { label: "Môn", value: x.subject },
    x.grades && { label: "Lớp", value: x.grades },
  ].filter(Boolean);

export const catalogModules = {
  course: {
    module: "course",
    label: "Khoá học",
    item: "khoá học",
    api: "/api/courses",
    path: "/chuong-trinh-hoc",
    admin: "/admin/courses",
    title: "Chương trình học",
    fields,
    meta,
  },
  exam: {
    module: "exam",
    label: "Luyện thi",
    item: "khoá luyện thi",
    api: "/api/exams",
    path: "/luyen-thi",
    admin: "/admin/exams",
    title: "Luyện thi",
    fields,
    meta,
  },
};

// Link "Xem trên web": web chưa có trang chi tiết từng khoá nên mở trang danh sách
export const catalogUrl = (config) => config.path;
