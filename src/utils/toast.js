// Thông báo nổi góc màn hình cho trang admin.
// toast("Đã lưu")  hoặc  toast("Lỗi...", "error"). <Toaster /> trong AdminLayout sẽ hiển thị.
const listeners = new Set();
let nextId = 1;

export function toast(text, type = "ok") {
  const item = { id: nextId++, text, type };
  listeners.forEach((fn) => fn(item));
}

export function subscribeToast(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}
