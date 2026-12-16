import { ViewAllLink } from "./Buttons";
import { useLang } from "../../i18n/LangContext";

// Tiêu đề khối: chữ in hoa xanh đậm + mô tả + nút "Xem tất cả" bên phải
export default function SectionTitle({ title, subtitle, to, center = false, plain = false }) {
  const { t } = useLang();
  return (
    <div className={`reveal mb-10 flex flex-col gap-4 ${center ? "items-center text-center" : "md:flex-row md:items-start md:justify-between"}`}>
      <div className="max-w-4xl">
        <h2 className={`text-2xl uppercase ${plain ? "font-bold md:text-5xl" : "font-semibold md:text-[28px]"} text-navy`}>{t(title)}</h2>
        {subtitle && <p className={plain ? "mt-3 text-lg text-gray-900" : "mt-3 text-lg font-light text-navy md:text-xl"}>{t(subtitle)}</p>}
      </div>
      {to && <ViewAllLink to={to} className="self-start" />}
    </div>
  );
}
