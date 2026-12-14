import api from "../api/client";

// Link bộ lọc giờ để dạng dễ đọc: /bai-viet/chuyen-muc/hoat-dong, /tai-lieu/loai/de-thi...
// Trước đây phần bộ lọc từng được mã hoá thành ?s=<mã>. File này chỉ còn giữ để
// link cũ đã gửi đi (/tai-lieu?s=5ek3GoicaA) vẫn mở được: hỏi máy chủ mã đó ứng với
// đường dẫn nào, rồi chuyển sang link dễ đọc.

const LIST_PAGES = ["/bai-viet", "/tai-lieu", "/tim-kiem"];
const CODE = /^[A-Za-z0-9]{10}$/;

// "/bai-viet/chuyen-muc/hoat-dong" -> "/bai-viet" ; trang chi tiết / trang khác -> null
function listBase(pathname) {
  const segs = pathname.split("/").filter(Boolean);
  const base = "/" + segs[0];
  return LIST_PAGES.includes(base) && segs.length >= 3 && segs.length % 2 === 1 ? base : null;
}

// ?s=mã -> đường dẫn bộ lọc; null = mã sai hoặc mã của trang khác
export async function resolveFilterCode(code, base) {
  if (!CODE.test(code ?? "")) return null;
  const path = await api.get(`/api/links/${code}`).then((r) => r.path, () => null);
  return path && listBase(path) === base ? path : null;
}
