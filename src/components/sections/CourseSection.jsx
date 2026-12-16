import { Link } from "react-router-dom";
import { FaArrowRight, FaCheckCircle } from "react-icons/fa";
import { levelColors } from "../../data/home";
import Carousel from "../ui/Carousel";
import SectionTitle from "../ui/SectionTitle";
import { useLang } from "../../i18n/LangContext";
import { slugify } from "../../utils/text";

// Thẻ khoá học: ảnh + nhãn cấp học + 3 ý chính + "Xem chi tiết" (màu theo cấp học)
export function CourseCard({ slug, level, title, image, points, to, showBadge = true }) {
  to ??= `/khoa-hoc/${slug || slugify(title)}`; // trang chi tiết khoá học
  const { t } = useLang();
  const color = levelColors[level] ?? levelColors.THPT;
  return (
    <article className="lift flex h-full flex-col overflow-hidden rounded-xl bg-white shadow-[0_4px_12px_rgba(0,0,0,0.12)]">
      <div className="relative">
        <Link to={to}>
          <img src={image} alt={title} className="aspect-[481/236] w-full object-cover" />
        </Link>
        {showBadge && <span className={`absolute -bottom-5 left-8 rounded-t-2xl rounded-br-2xl px-8 py-2 text-xl font-semibold text-white ${color.badge}`}>{t(level)}</span>}
      </div>
      <div className={`flex flex-1 flex-col px-7 pb-5 ${showBadge ? "pt-9" : "pt-7"}`}>
        <h3 className="text-xl font-semibold text-navy">
          <Link to={to} className="hover:text-sky">{title}</Link>
        </h3>
        <ul className="mt-3 space-y-1">
          {points.map((p) => (
            <li key={p} className="flex items-center gap-3 text-base leading-7 font-light text-navy">
              <FaCheckCircle className={`shrink-0 text-[22px] ${color.check}`} /> {p}
            </li>
          ))}
        </ul>
        <Link to={to} className={`mt-auto flex items-center justify-center gap-2 pt-5 font-light ${color.text} hover:underline`}>
          <span className="link-fx flex items-center gap-2">
          {t("Xem chi tiết")} <FaArrowRight /></span>
        </Link>
      </div>
    </article>
  );
}

export function CourseSkeleton({ count = 3 }) {
  return (
    <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3" aria-busy="true">
      {Array.from({ length: count }, (_, i) => <div key={i} className={`h-[480px] animate-pulse rounded-xl bg-ice ${i > 0 ? "hidden sm:block" : ""} ${i > 1 ? "sm:hidden lg:block" : ""}`} />)}
    </div>
  );
}

// Dùng cho cả "Chương trình học" và "Chinh phục mọi kỳ thi"
// items = null: đang tải -> giữ chỗ để trang không bị giật
export default function CourseSection({ title, subtitle, to, items }) {
  return (
    <section className="mx-auto max-w-7xl px-4 py-14">
      <SectionTitle title={title} subtitle={subtitle} to={to} />
      {items ? <Carousel items={items} render={(c) => <CourseCard {...c} />} /> : <CourseSkeleton />}
    </section>
  );
}
