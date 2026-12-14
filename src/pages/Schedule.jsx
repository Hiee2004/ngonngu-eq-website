import { Link } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";
import { levelColors } from "../data/home";
import { fileUrl } from "../api/client";
import useFetch from "../hooks/useFetch";
import { fallbackLevels } from "../utils/scheduleApi";
import ProgramGoals from "../components/sections/programs/ProgramGoals";
import Breadcrumb from "../components/ui/Breadcrumb";
import { useLang } from "../i18n/LangContext";

function ScheduleCard({ level, title, summary, imageUrl, slug, classCount }) {
  const { t } = useLang();
  const color = levelColors[level];
  return (
    <article className="lift flex h-full flex-col overflow-hidden rounded-xl border border-sky/40 bg-white">
      <div className="relative">
        <img src={fileUrl(imageUrl)} alt={`${title} - ${level}`} className="aspect-[473/295] w-full object-cover" />
        <span className={`absolute -bottom-5 left-6 rounded-full px-8 py-2 text-xl font-semibold text-white ${color.badge}`}>{level}</span>
      </div>
      <div className="flex flex-1 flex-col px-6 pt-10 pb-5">
        <h2 className="text-xl font-semibold uppercase text-navy">{title}</h2>
        <p className="mt-3 text-justify text-lg font-light">{summary}</p>
        {classCount > 0 && <p className="mt-3 font-medium text-rose">{classCount} {t("lớp sắp khai giảng")}</p>}
        <Link to={`/lich-khai-giang/${slug}`} className="mt-auto flex items-center justify-center gap-2 pt-4 text-lg font-light text-sky hover:underline">
          <span className="link-fx flex items-center gap-2">{t("Xem chi tiết")} <FaArrowRight /></span>
        </Link>
      </div>
    </article>
  );
}

// Trang "Lịch khai giảng" (/lich-khai-giang): nền trời xanh nhạt, đồi cỏ cuối trang
export default function Schedule() {
  const { t } = useLang();
  // 3 cấp học: admin > Lịch khai giảng. API lỗi thì dùng dữ liệu dự phòng
  const { data, error } = useFetch("/api/schedules");
  const levels = data ?? (error ? fallbackLevels : null);
  return (
    <>
      <Breadcrumb items={[{ label: "Góc học tập", to: "/goc-hoc-tap" }, { label: "Lịch khai giảng" }]} />
      <div className="relative bg-gradient-to-b from-[#dff1fd] via-[#f3f9fe] to-white">
        <div className="mx-auto max-w-7xl px-4 pt-16 pb-6">
          <ProgramGoals />
          <h1 className="reveal mt-24 text-center text-3xl font-semibold uppercase text-navy md:text-4xl">{t("Lịch khai giảng")}</h1>
          <div className="reveal-stagger mt-10 grid gap-8 md:grid-cols-3">
            {levels?.map((s) => (
              <ScheduleCard key={s.slug} {...s} />
            ))}
            {!levels && [0, 1, 2].map((i) => <div key={i} className="h-[460px] animate-pulse rounded-xl bg-white/70" />)}
          </div>
        </div>
        {/* đồi cỏ vàng - xanh - hồng, nối vào sóng xanh của chân trang */}
        <svg viewBox="0 0 1440 160" preserveAspectRatio="none" className="block h-24 w-full md:h-40" aria-hidden="true">
          <path d="M0 120 C 300 60 600 150 900 110 S 1300 40 1440 70 V160 H0Z" fill="#fdf3a7" opacity=".8" />
          <path d="M0 140 C 350 90 700 160 1000 120 S 1350 70 1440 100 V160 H0Z" fill="#cfe9a0" opacity=".8" />
          <path d="M600 160 C 900 120 1200 120 1440 90 V160Z" fill="#f9c8dc" opacity=".7" />
        </svg>
      </div>
    </>
  );
}
