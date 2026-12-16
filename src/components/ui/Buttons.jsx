import { Link } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";
import { useLang } from "../../i18n/LangContext";

// Nút "XEM TẤT CẢ" (tiêu đề khối, dưới băng trượt giáo viên)
export function ViewAllLink({ to, className = "" }) {
  const { t } = useLang();
  return (
    <Link to={to} className={`inline-block shrink-0 btn-fx rounded-full bg-sky px-11 py-2 font-semibold uppercase text-white ${className}`}>
      {t("Xem tất cả")}
    </Link>
  );
}

// Nút xanh bo tròn có mũi tên: "Tìm hiểu thêm →", "Khám phá ngay →"...
export function ArrowLink({ to, children, className = "" }) {
  const { t } = useLang();
  return (
    <Link to={to} className={`btn-fx inline-flex items-center gap-3 rounded-full bg-sky px-8 py-3.5 text-lg font-medium text-white ${className}`}>
      {t(children)} <FaArrowRight />
    </Link>
  );
}
