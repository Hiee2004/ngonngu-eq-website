import { FaCheckCircle } from "react-icons/fa";
import { ArrowLink } from "../../ui/Buttons";
import { method } from "../../../data/pages";
import { useLang } from "../../../i18n/LangContext";

// Phương pháp giáo dục: chữ bên trái, ảnh minh hoạ bên phải, nền xanh nhạt
export default function Method() {
  const { t } = useLang();
  return (
    <section className="bg-ice">
      <div className="reveal-stagger mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 lg:grid-cols-2">
        <div>
          <p className="font-script text-4xl text-sky md:text-5xl">{t("Phương pháp giáo dục")}</p>
          <h2 className="mt-2 text-2xl font-semibold text-navy md:text-3xl">{t(method.title)}</h2>
          <p className="mt-5 text-lg leading-relaxed font-light">{t(method.text)}</p>
          <ul className="mt-6 space-y-3">
            {method.points.map((p) => (
              <li key={p} className="flex items-center gap-3 text-lg font-light">
                <FaCheckCircle className="shrink-0 text-2xl text-leaf" /> {t(p)}
              </li>
            ))}
          </ul>
          <ArrowLink to="/phuong-phap-hoc" className="mt-8">Tìm hiểu về phương pháp học</ArrowLink>
        </div>
        <img src={method.image} alt={t("Đọc hiểu, viết văn bản, tư duy, cảm xúc, kỹ năng sống")} className="w-full rounded-xl" />
      </div>
    </section>
  );
}
