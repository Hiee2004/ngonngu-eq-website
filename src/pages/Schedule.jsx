import { Link } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";
import { levelColors } from "../data/home";
import { fileUrl } from "../api/client";
import useFetch from "../hooks/useFetch";
import { fallbackLevels } from "../utils/scheduleApi";
import ProgramGoals from "../components/sections/programs/ProgramGoals";
import Breadcrumb from "../components/ui/Breadcrumb";
import FooterScene from "../components/ui/FooterScene";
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
      {/* nền dưới cùng #edf5fc = màu trời trong tranh cuối trang, để không lộ đường nối */}
      {/* nền trời có mây trắng + chút hồng như thiết kế */}
      <div className="relative overflow-x-clip bg-[radial-gradient(ellipse_at_12%_18%,#ffffffd9_0%,transparent_28%),radial-gradient(ellipse_at_85%_12%,#ffffffd9_0%,transparent_26%),radial-gradient(ellipse_at_50%_0%,#fbeaf3_0%,transparent_40%),radial-gradient(ellipse_at_30%_45%,#ffffffb3_0%,transparent_30%),linear-gradient(180deg,#d6eafb_0%,#eaf4fd_30%,#f4f9fd_60%,#edf5fc_100%)]">
        {/* lá xanh hai mép trên (tách từ thiết kế) */}
        <img src="/decor/sch-leaf-l.png" alt="" aria-hidden="true" className="pointer-events-none absolute top-0 left-0 hidden w-[149px] md:block" />
        <img src="/decor/sch-leaf-r.png" alt="" aria-hidden="true" className="pointer-events-none absolute top-0 right-0 hidden w-[77px] md:block" />
        <div className="mx-auto max-w-7xl px-4 pt-[52px] pb-6">
          <div className="relative">
            <ProgramGoals />
            {/* tim + nét hồng, nét vàng, máy bay giấy + vệt nét đứt: chỉ khi 4 thẻ nằm 1 hàng (xl) */}
            <img src="/decor/sch-heart.png" alt="" aria-hidden="true" className="pointer-events-none absolute top-[73px] left-[-14px] hidden w-[195px] xl:block" />
            <img src="/decor/sch-swoosh.png" alt="" aria-hidden="true" className="pointer-events-none absolute top-[111px] left-[430px] hidden w-[318px] xl:block" />
            <img src="/decor/sch-dash.png" alt="" aria-hidden="true" className="pointer-events-none absolute top-[70px] left-[949px] hidden w-[212px] xl:block" />
            <img src="/decor/sch-plane.png" alt="" aria-hidden="true" className="pointer-events-none absolute top-[2px] left-[1128px] hidden w-[91px] xl:block" />
          </div>
          <h1 className="reveal mt-24 text-center text-3xl font-semibold uppercase text-navy md:text-4xl">{t("Lịch khai giảng")}</h1>
          <div className="reveal-stagger mt-10 grid gap-8 md:grid-cols-3">
            {levels?.map((s) => (
              <ScheduleCard key={s.slug} {...s} />
            ))}
            {!levels && [0, 1, 2].map((i) => <div key={i} className="h-[460px] animate-pulse rounded-xl bg-white/70" />)}
          </div>
        </div>
        {/* tranh sách + đồi cỏ + sóng xanh cắt từ thiết kế, nối thẳng vào chân trang */}
        <FooterScene src="/decor/schedule-footer.jpg" />
      </div>
    </>
  );
}
