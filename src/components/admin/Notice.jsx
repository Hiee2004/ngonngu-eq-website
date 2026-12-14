import { useEffect, useRef } from "react";
import { toast } from "../../utils/toast";

// Thông báo thành công / lỗi: <Notice notice={{ type: "ok" | "error", text: "..." }} onClose={...} />
// - Thành công: hiện nổi ở góc màn hình rồi tự tắt (không đẩy nội dung trang xuống)
// - Lỗi: hiện ngay trên form và tự cuộn tới để người dùng thấy
export default function Notice({ notice, onClose }) {
  const ref = useRef(null);
  const isOk = notice?.text && notice.type !== "error";

  useEffect(() => {
    if (!notice?.text) return;
    if (isOk) {
      toast(notice.text);
      onClose?.();
    } else {
      ref.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [notice]);

  if (!notice?.text || isOk) return null;
  return (
    <div ref={ref} className="mb-4 flex items-start justify-between gap-4 rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
      <span>⚠ {notice.text}</span>
      {onClose && (
        <button type="button" onClick={onClose} className="opacity-60 hover:opacity-100">
          ✕
        </button>
      )}
    </div>
  );
}
