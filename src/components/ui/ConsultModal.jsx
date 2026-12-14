import { useEffect } from "react";
import { createPortal } from "react-dom";
import { FaTimes } from "react-icons/fa";
import { ConsultForm } from "../sections/Consult";
import { useLang } from "../../i18n/LangContext";

// Popup "Đăng ký nhận tư vấn": mở từ nút ở đầu trang. Đóng bằng nút X, phím Esc hoặc bấm ra ngoài.
export default function ConsultModal({ open, onClose }) {
  const { t } = useLang();
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden"; // khoá cuộn trang phía sau
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  if (!open) return null;
  return createPortal(
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-navy/50 p-4" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div role="dialog" aria-modal="true" aria-label={t("Đăng ký nhận tư vấn")} className="relative w-full max-w-2xl">
        <button type="button" onClick={onClose} aria-label={t("Đóng")} className="absolute top-4 right-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white text-navy shadow hover:text-sky">
          <FaTimes />
        </button>
        <ConsultForm className="py-10" />
      </div>
    </div>,
    document.body,
  );
}
