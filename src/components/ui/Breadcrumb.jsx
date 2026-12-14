import { Link } from "react-router-dom";
import { FaHome } from "react-icons/fa";
import { useLang } from "../../i18n/LangContext";

// Thanh xám dưới menu: 🏠 / TÊN TRANG
export default function Breadcrumb({ items }) {
  const { t } = useLang();
  return (
    <nav aria-label={t("Đường dẫn")} className="bg-[#f2f2f2]">
      <ol className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-2 gap-y-1 px-4 py-3 text-sm uppercase md:gap-x-3 md:py-4 md:text-lg">
        <li>
          <Link to="/" aria-label={t("Trang chủ")} className="text-navy hover:text-sky">
            <FaHome />
          </Link>
        </li>
        {items.map((it, i) => (
          <li key={it.label} className="flex items-center gap-2 whitespace-nowrap md:gap-3">
            <span className="text-navy">/</span>
            {it.to && i < items.length - 1 ? (
              <Link to={it.to} className="text-navy hover:text-sky">{t(it.label)}</Link>
            ) : (
              <span className="text-sky">{t(it.label)}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
