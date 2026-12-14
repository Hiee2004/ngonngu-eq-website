import { useEffect, useState } from "react";
import { subscribeToast } from "../../utils/toast";

const MAX = 3; // tối đa 3 thông báo cùng lúc, cái cũ nhất tự trôi đi khi có cái mới
const DURATION = { ok: 3000, error: 6000 };

// 1 thông báo: trượt vào -> vạch thời gian chạy hết -> mờ dần trượt ra -> biến mất.
// Rê chuột lên thì dừng đếm (để kịp đọc). Bấm ✕ thì trôi đi ngay.
function ToastItem({ item, forceLeave, onRemove }) {
  const [leaving, setLeaving] = useState(false);
  const out = leaving || forceLeave;
  const isError = item.type === "error";

  return (
    <div
      role={isError ? "alert" : "status"}
      onAnimationEnd={(e) => e.animationName === "toast-out" && onRemove(item.id)}
      className={`${out ? "toast-out" : "toast-in"} group pointer-events-auto relative w-80 max-w-[calc(100vw-2.5rem)] overflow-hidden rounded-lg text-sm font-medium text-white shadow-lg ${isError ? "bg-red-600" : "bg-navy"}`}
    >
      <div className="flex items-start gap-2 px-4 py-3">
        <span>{isError ? "⚠" : "✓"}</span>
        <span className="flex-1">
          {item.text}
          {item.count > 1 && <span className="ml-1.5 rounded bg-white/20 px-1.5 text-xs">×{item.count}</span>}
        </span>
        <button type="button" onClick={() => setLeaving(true)} className="opacity-70 hover:opacity-100" aria-label="Đóng">✕</button>
      </div>
      {/* Vạch thời gian còn lại. key đổi khi gộp thông báo trùng -> chạy lại từ đầu */}
      <div
        key={item.count}
        onAnimationEnd={() => setLeaving(true)}
        className="toast-bar absolute bottom-0 left-0 h-1 w-full origin-left bg-white/50 group-hover:[animation-play-state:paused]"
        style={{ animationDuration: `${DURATION[item.type] ?? DURATION.ok}ms` }}
      />
    </div>
  );
}

// Hiện thông báo ở góc dưới bên phải (toast("Đã lưu") / toast("Lỗi", "error"))
export default function Toaster() {
  const [items, setItems] = useState([]);

  useEffect(
    () =>
      subscribeToast((item) =>
        setItems((list) => {
          // Trùng nội dung với thông báo đang hiện -> gộp lại (×2, ×3...) thay vì chồng thêm
          const same = list.find((i) => i.text === item.text && i.type === item.type);
          if (same) return list.map((i) => (i === same ? { ...i, count: i.count + 1 } : i));
          return [...list, { ...item, count: 1 }];
        }),
      ),
    [],
  );

  const remove = (id) => setItems((list) => list.filter((i) => i.id !== id));

  return (
    <div className="pointer-events-none fixed right-5 bottom-5 z-[100] flex flex-col items-end gap-2" aria-live="polite">
      {items.map((i, idx) => (
        <ToastItem key={i.id} item={i} forceLeave={idx < items.length - MAX} onRemove={remove} />
      ))}
    </div>
  );
}
