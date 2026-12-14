import { useEffect } from "react";
import { createPortal } from "react-dom";
import MediaLibrary from "./MediaLibrary";

// Khung chọn file từ Thư viện, hiện đè lên trang.
// <MediaPickerModal open kind="image" folder="Bài viết" onPick={(item) => ...} onClose={...} />
export default function MediaPickerModal({ open, onClose, onPick, kind, folder, title = "Chọn từ Thư viện", pickLabel }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden"; // không cuộn trang phía sau
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
    };
  }, [open, onClose]);

  if (!open) return null;
  return createPortal(
    <div className="fixed inset-0 z-[1000] flex items-center justify-center bg-black/50 p-2 sm:p-6" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div role="dialog" aria-modal="true" aria-label={title} className="flex h-full max-h-[90vh] w-full max-w-6xl flex-col rounded-xl bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b px-5 py-3">
          <h2 className="text-lg font-bold text-navy">{title}</h2>
          <button type="button" onClick={onClose} className="rounded px-2 text-2xl leading-none text-gray-400 hover:text-gray-700" aria-label="Đóng">×</button>
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto p-4 lg:overflow-hidden">
          <MediaLibrary
            kind={kind}
            folder={folder}
            pickLabel={pickLabel}
            onPick={(item) => {
              onPick(item);
              onClose();
            }}
          />
        </div>
      </div>
    </div>,
    document.body,
  );
}
