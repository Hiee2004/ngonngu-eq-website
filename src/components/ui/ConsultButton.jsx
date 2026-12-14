import { useState } from "react";
import ConsultModal from "./ConsultModal";
import { useLang } from "../../i18n/LangContext";

// Nút "Đăng ký tư vấn" mở popup form (dùng ở các trang chi tiết)
export default function ConsultButton({ className = "" }) {
  const { t } = useLang();
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className={`btn-fx rounded-full bg-sky px-8 py-3 text-lg font-medium text-white ${className}`}>
        {t("Đăng ký tư vấn")}
      </button>
      <ConsultModal open={open} onClose={() => setOpen(false)} />
    </>
  );
}
