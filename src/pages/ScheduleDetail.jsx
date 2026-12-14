import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { FaGift, FaMapMarkerAlt, FaRegCalendarAlt } from "react-icons/fa";
import { levelColors } from "../data/home";
import useSite from "../hooks/useSite";
import { registerSteps } from "../data/details";
import { fileUrl } from "../api/client";
import useFetch from "../hooks/useFetch";
import { fallbackDetail, formatDay, weekdayOf } from "../utils/scheduleApi";
import useCourses from "../hooks/useCourses";
import { CourseCard } from "../components/sections/CourseSection";
import Breadcrumb from "../components/ui/Breadcrumb";
import ConsultButton from "../components/ui/ConsultButton";
import NotFoundText from "../components/ui/NotFoundText";
import { useLang } from "../i18n/LangContext";

const h2 = "text-2xl font-semibold uppercase text-navy";

// /lich-khai-giang/:slug - lịch khai giảng 1 cấp học: bảng lớp sắp mở, ưu đãi, quy trình đăng ký, khoá học
export default function ScheduleDetail() {
  const { slug } = useParams();
  const { t } = useLang();
  const { info } = useSite(); // địa chỉ: admin > Cấu hình chung
  // admin > Lịch khai giảng. 404 = không có cấp này; lỗi khác (API tắt) -> dữ liệu dự phòng
  const { data, error, loading } = useFetch(`/api/schedules/${encodeURIComponent(slug)}`);
  const catalog = useCourses();
  const detail = data ?? (error && error.status !== 404 ? fallbackDetail(slug) : null);
  const s = detail?.item;
  useEffect(() => {
    if (s) document.title = `${s.title} - ${s.level} | Ngôn ngữ và EQ`;
  }, [s]);
  if (loading && !detail) return <div className="mx-auto h-[70vh] max-w-7xl px-4 py-12" aria-busy="true" />;
  if (!s) return <NotFoundText back="/lich-khai-giang" label="Xem lịch khai giảng" />;
  const color = levelColors[s.level] ?? levelColors.THPT;
  const { classes, others } = detail;
  const allCourses = catalog?.all ?? [];
  const slugByTitle = new Map(allCourses.map((c) => [c.title, c.slug])); // tên lớp trùng tên khoá học -> gắn link
  const courses = allCourses.filter((c) => c.level === s.level).slice(0, 6);

  return (
    <>
      <Breadcrumb items={[{ label: "Lịch khai giảng", to: "/lich-khai-giang" }, { label: s.level }]} />

      <section className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 lg:grid-cols-[481px_1fr]">
        <img src={fileUrl(s.imageUrl)} alt={`${s.title} - ${s.level}`} className="reveal reveal-left mx-auto aspect-[481/236] w-full max-w-[481px] rounded-2xl object-cover" />
        <div className="reveal reveal-right">
          <span className={`inline-block rounded-full px-6 py-1.5 text-lg font-semibold text-white ${color.badge}`}>{t(s.level)}</span>
          <h1 className="mt-4 flex items-center gap-3 text-3xl font-semibold uppercase text-navy md:text-4xl">
            <FaRegCalendarAlt className="shrink-0 text-rose" /> {s.title}
          </h1>
          <p className="mt-6 text-justify text-lg font-light text-navy">{s.summary}</p>
          <p className="mt-4 flex gap-3 font-light text-navy">
            <FaMapMarkerAlt className="mt-1 shrink-0 text-rose" /> {t(info.address)}
          </p>
          <ConsultButton className="mt-8" />
        </div>
      </section>

      {/* Bảng lớp sắp khai giảng */}
      <section className="mx-auto max-w-7xl px-4 py-8">
        <h2 className={`reveal ${h2}`}>{t("Các lớp sắp khai giảng")}</h2>
        <div className="reveal mt-6 overflow-x-auto rounded-2xl border border-sky/30">
          <table className="w-full min-w-[640px] text-left">
            <thead className="bg-navy text-white">
              <tr>
                <th className="px-5 py-4 font-medium">{t("Khoá học")}</th>
                <th className="px-5 py-4 font-medium">{t("Ngày khai giảng")}</th>
                <th className="px-5 py-4 font-medium">{t("Lịch học")}</th>
                <th className="px-5 py-4 text-center font-medium">{t("Chỗ còn lại")}</th>
              </tr>
            </thead>
            <tbody>
              {classes.map((o) => {
                const courseSlug = slugByTitle.get(o.courseName);
                return (
                  <tr key={o.id} className="border-t border-sky/20 font-light text-navy odd:bg-white even:bg-ice/60">
                    <td className="px-5 py-4">
                      {courseSlug ? (
                        <Link to={`/khoa-hoc/${courseSlug}`} className="font-medium hover:text-sky hover:underline">{o.courseName}</Link>
                      ) : (
                        <span className="font-medium">{o.courseName}</span>
                      )}
                      {o.note && <span className="block text-sm text-rose">{o.note}</span>}
                    </td>
                    <td className="px-5 py-4">
                      <span className="font-medium">{formatDay(o.startDate)}</span>
                      <span className="block text-sm">{t(weekdayOf(o.startDate))}</span>
                    </td>
                    <td className="px-5 py-4">{o.studyTime}</td>
                    <td className="px-5 py-4 text-center">
                      {o.seats === 0 ? (
                        <span className="rounded-full bg-gray-200 px-4 py-1 text-sm font-medium text-gray-600">{t("Hết chỗ")}</span>
                      ) : (
                        <span className={`rounded-full px-4 py-1 text-sm font-medium ${o.seats <= 3 ? "bg-rose/10 text-rose" : "bg-leaf/15 text-green-700"}`}>
                          {o.seats} {t("chỗ")}
                        </span>
                      )}
                    </td>
                  </tr>
                );
              })}
              {classes.length === 0 && (
                <tr>
                  <td colSpan={4} className="bg-white px-5 py-6 text-center font-light text-navy">
                    {t("Lớp mới sẽ được thông báo sớm. Đăng ký tư vấn để được báo lịch khai giảng gần nhất.")}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* Ưu đãi + quy trình đăng ký */}
      <section className={`mx-auto grid max-w-7xl gap-8 px-4 py-8 ${s.offers.length > 0 ? "lg:grid-cols-[2fr_3fr]" : ""}`}>
        {s.offers.length > 0 && <div className="reveal rounded-2xl bg-sun/15 p-6">
          <h2 className={`flex items-center gap-3 ${h2}`}><FaGift className="text-rose" /> {t("Ưu đãi khai giảng")}</h2>
          <ul className="mt-5 space-y-3">
            {s.offers.map((o) => (
              <li key={o} className="flex gap-3 font-light text-navy"><span className="text-rose">★</span> {o}</li>
            ))}
          </ul>
        </div>}
        <div className="reveal reveal-delay-1">
          <h2 className={h2}>{t("Quy trình đăng ký")}</h2>
          <ol className="reveal-stagger mt-5 grid gap-4 sm:grid-cols-2">
            {registerSteps.map((st, i) => (
              <li key={st.title} className="lift flex gap-4 rounded-2xl border border-sky/30 bg-white p-4">
                <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full font-bold text-white ${color.badge}`}>{i + 1}</span>
                <span>
                  <span className="block font-semibold text-navy">{t(st.title)}</span>
                  <span className="font-light text-navy">{t(st.text)}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10">
        <h2 className={`reveal mb-8 ${h2}`}>{t("Khoá học khai giảng")} - {t(s.level)}</h2>
        <div className="reveal-stagger grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {courses.map((c) => <CourseCard key={c.slug} {...c} showBadge={false} />)}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-12">
        <h2 className={`reveal mb-6 ${h2}`}>{t("Lịch khai giảng cấp học khác")}</h2>
        <div className="reveal-stagger flex flex-wrap gap-4">
          {others.map((o) => (
            <Link key={o.slug} to={`/lich-khai-giang/${o.slug}`} className={`btn-fx rounded-full px-8 py-3 text-lg font-semibold text-white ${(levelColors[o.level] ?? levelColors.THPT).badge}`}>
              {t(o.level)} →
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
