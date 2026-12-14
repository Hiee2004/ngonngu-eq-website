// Bỏ dấu + chữ thường để tìm kiếm: "Ngữ Văn" -> "ngu van"
export const normalize = (s) =>
  (s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[đĐ]/g, "d").toLowerCase();

// "Tiếng Việt vui học lớp 1 - 5" -> "tieng-viet-vui-hoc-lop-1-5" (dùng làm đường dẫn trang chi tiết)
export const slugify = (s) => normalize(s).replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
