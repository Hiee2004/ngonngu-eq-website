// Mọi lời gọi API đi qua file này.
// VITE_API_URL đặt trong file .env.development (máy dev) hoặc trên Vercel (khi deploy).
// Để trống = gọi cùng địa chỉ với web (/api/...). Máy dev: Vite chuyển tiếp sang API (xem vite.config.js),
// nên trình duyệt không thấy địa chỉ thật của API.
export const API_URL = (import.meta.env.VITE_API_URL ?? "").replace(/\/$/, "");

// Ảnh nằm ở API: /uploads/media/... là ảnh của Thư viện, /uploads/... là ảnh tải trực tiếp
export function fileUrl(path) {
  if (!path) return "";
  if (path.startsWith("/uploads/")) return API_URL + path;
  return path;
}

// Ảnh / file trong nội dung HTML lưu dạng /uploads/... -> thêm địa chỉ API phía trước
export function withUploads(html) {
  return (html ?? "").replace(/(src|href)="\/uploads\//g, `$1="${API_URL}/uploads/`);
}

// { keyword: "thue", page: 2, category: "" } -> "?keyword=thue&page=2"
export function qs(params) {
  const search = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") search.set(key, value);
  });
  const text = search.toString();
  return text ? `?${text}` : "";
}

const SERVER_DOWN = "Không kết nối được máy chủ, vui lòng thử lại sau ít phút";

function errorMessage(data, status) {
  // Câu báo lỗi ngắn do API trả về (vd: "Danh mục còn bài viết"). Bỏ qua nếu là cả trang HTML
  // (trang lỗi của Cloudflare, Vercel, IIS...) hoặc chữ quá dài, không nên hiện cho người dùng.
  if (typeof data === "string" && data && !data.trimStart().startsWith("<") && data.length <= 300) return data;
  if (data?.errors) return Object.values(data.errors).flat().join(", ");
  if (data?.title) return data.title;
  if (status === 401) return "Bạn cần đăng nhập";
  if (status === 403) return "Bạn không có quyền thực hiện thao tác này";
  if (status === 404) return "Không tìm thấy dữ liệu";
  if (status === 429) return "Bạn thao tác quá nhanh, vui lòng thử lại sau ít phút";
  if ([502, 503, 504].includes(status)) return SERVER_DOWN; // máy chủ tắt hoặc quá tải
  if (status >= 500) return "Máy chủ đang gặp lỗi, vui lòng thử lại sau";
  return `Có lỗi xảy ra (${status})`;
}

async function request(method, path, body) {
  const options = { method, credentials: "include", headers: {} };
  if (method !== "GET") options.headers["X-Requested-With"] = "ngonngu"; // API yêu cầu header này khi ghi

  if (body instanceof FormData) {
    options.body = body; // trình duyệt tự đặt Content-Type multipart
  } else if (body !== undefined) {
    options.headers["Content-Type"] = "application/json";
    options.body = JSON.stringify(body);
  }

  let res;
  try {
    res = await fetch(API_URL + path, options);
  } catch {
    // Mất mạng hoặc máy chủ tắt hẳn: fetch báo "Failed to fetch", đổi sang câu dễ hiểu
    const error = new Error(SERVER_DOWN);
    error.status = 0;
    throw error;
  }
  const text = await res.text();
  let data = null;
  try {
    data = text ? JSON.parse(text) : null;
  } catch {
    data = text;
  }

  if (!res.ok) {
    const error = new Error(errorMessage(data, res.status));
    error.status = res.status;
    throw error;
  }
  return data;
}

const api = {
  get: (path) => request("GET", path),
  post: (path, body) => request("POST", path, body),
  put: (path, body) => request("PUT", path, body),
  del: (path) => request("DELETE", path),
};

export default api;
