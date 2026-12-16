import { ArrowLink } from "../../ui/Buttons";
import { examWhy } from "../../../data/pages";
import { useLang } from "../../../i18n/LangContext";

// "Vì sao nên chọn Luyện thi tại Ngôn ngữ và EQ?": ảnh trái, chữ phải
export default function ExamWhy() {
  const { t } = useLang();
  return (
    <section className="bg-[#f3f8f6]">
      <div className="reveal-stagger mx-auto grid max-w-7xl items-center gap-10 px-4 py-6 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
        <img src={examWhy.image} alt={t("Kiến thức là hành trang cho tương lai")} className="aspect-[719/502] w-full object-cover mix-blend-multiply" /> {/* ảnh nền trắng: multiply cho phần trắng hoà vào màu nền khối, không thành khung trắng */}
        <div>
          <h2 className="text-2xl leading-snug font-semibold text-navy md:text-3xl">
            {t("Vì sao nên chọn")}
            <br />
            {t("Luyện thi tại")} <span className="text-rose">{t("Ngôn ngữ và EQ")}?</span>
          </h2>
          <div className="mt-5 space-y-2 text-lg leading-relaxed font-light">
            {examWhy.paragraphs.map((p) => (
              <p key={p}>{t(p)}</p>
            ))}
          </div>
          <ArrowLink to="/lien-he" className="mt-8">Tìm hiểu thêm</ArrowLink>
        </div>
      </div>
    </section>
  );
}
