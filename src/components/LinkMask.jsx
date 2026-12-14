import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import api from "../api/client";

// Mã hoá phần bộ lọc trên thanh địa chỉ, đường dẫn trang giữ nguyên:
//   /bai-viet/chuyen-muc/hoat-dong/trang/2  ->  /bai-viet?s=WbqtW6FBpy
//   /tai-lieu/loai/de-thi/cap/thcs          ->  /tai-lieu?s=...
//   /bai-viet/ten-bai, /gioi-thieu...       ->  giữ nguyên (không có bộ lọc)
// Web vẫn chạy bằng đường dẫn bộ lọc bên trong; mã ngẫu nhiên do máy chủ cấp (api/links),
// nhìn mã không đoán được bộ lọc. Mở link ?s=mã -> resolveFilterCode() hỏi máy chủ rồi mở đúng bộ lọc.

const LIST_PAGES = ["/bai-viet", "/tai-lieu", "/tim-kiem"];
const codeByPath = new Map();
const pathByCode = new Map();
const CODE = /^[A-Za-z0-9]{10}$/;

const remember = (path, code) => {
  codeByPath.set(path, code);
  pathByCode.set(code, path);
};

// "/bai-viet/chuyen-muc/hoat-dong" -> "/bai-viet" ; trang chi tiết / trang khác -> null
function listBase(pathname) {
  const segs = pathname.split("/").filter(Boolean);
  const base = "/" + segs[0];
  return LIST_PAGES.includes(base) && segs.length >= 3 && segs.length % 2 === 1 ? base : null;
}

// Đổi chữ trên thanh địa chỉ, giữ nguyên trạng thái của react-router (Back / Forward vẫn đúng trang)
const showCode = (base, code, hash) => window.history.replaceState(window.history.state, "", `${base}?s=${code}${hash}`);

// Đặt 1 lần trong <BrowserRouter>
export function LinkMasker() {
  const { pathname, search, hash } = useLocation();

  useEffect(() => {
    const base = listBase(pathname);
    if (!base || search) return; // không có bộ lọc, hoặc đang đọc ?s= / link cũ ?...
    const known = codeByPath.get(pathname);
    if (known) return showCode(base, known, hash);
    let alive = true;
    api.post("/api/links", { path: pathname })
      .then(({ code }) => {
        remember(pathname, code);
        if (alive && window.location.pathname === pathname) showCode(base, code, hash);
      })
      .catch(() => {}); // máy chủ lỗi -> để nguyên URL bộ lọc, web vẫn chạy
    return () => {
      alive = false;
    };
  }, [pathname, search, hash]);

  return null;
}

// ?s=mã -> đường dẫn bộ lọc; null = mã sai hoặc mã của trang khác
export async function resolveFilterCode(code, base) {
  if (!CODE.test(code ?? "")) return null;
  let path = pathByCode.get(code);
  if (!path) {
    path = await api.get(`/api/links/${code}`).then((r) => r.path, () => null);
    if (path) remember(path, code);
  }
  return path && listBase(path) === base ? path : null;
}
