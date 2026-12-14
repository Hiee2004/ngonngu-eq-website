// Ô "Bản đồ" trong Cấu hình chung: admin chỉ cần gõ địa chỉ hoặc dán link Google Maps bình thường.
// Hàm này đổi giá trị đó thành link nhúng để hiện bản đồ. Trả về "" nếu không đọc được.
export default function mapSrc(value) {
  const v = (value || "").trim();
  if (!v) return "";
  const src = v.match(/src=["']([^"']+)["']/)?.[1] ?? v; // dán nhầm cả mã <iframe> vẫn dùng được

  if (/^https:\/\/(www\.google\.com\/maps\/embed|maps\.google\.com\/maps)/.test(src)) return src;

  if (/^https?:\/\//.test(src)) {
    // Link mở trên trình duyệt: https://www.google.com/maps/place/Tên+địa+điểm/@21.02,105.85,17z
    const place = src.match(/\/maps\/place\/([^/@?]+)/)?.[1];
    if (place) return `https://maps.google.com/maps?q=${place}&output=embed`;
    const at = src.match(/@(-?\d+\.\d+),(-?\d+\.\d+)/);
    if (at) return `https://maps.google.com/maps?q=${at[1]},${at[2]}&output=embed`;
    return ""; // link rút gọn (maps.app.goo.gl...) không đọc được
  }

  // Gõ địa chỉ: "Số 1 Tràng Tiền, Hoàn Kiếm, Hà Nội"
  return `https://maps.google.com/maps?q=${encodeURIComponent(src)}&output=embed`;
}
