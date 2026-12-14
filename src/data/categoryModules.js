// Các loại nội dung có danh mục (khớp với CategoryModules trong API).
// url: trang web hiển thị danh mục đó
export const categoryModules = {
  post: { label: "Bài viết / Tài liệu / Đề thi", itemLabel: "bài viết", url: (slug) => `/bai-viet/chuyen-muc/${encodeURIComponent(slug)}` },
  course: { label: "Khoá học", itemLabel: "khoá học", url: () => "/chuong-trinh-hoc" },
  exam: { label: "Luyện thi", itemLabel: "khoá luyện thi", url: () => "/luyen-thi" },
};
