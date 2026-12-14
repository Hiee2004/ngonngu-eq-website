import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { FaCalendarAlt, FaCheckCircle, FaChevronDown, FaClock, FaRegCalendarCheck, FaUsers } from "react-icons/fa";
import { levelColors } from "../data/home";
import useTeachers from "../hooks/useTeachers";
import { programLevels } from "../data/pages";
import { courseBenefits, courseFaqs, courseInfoByLevel, roadmaps } from "../data/details";
import useFetch from "../hooks/useFetch";
import { fallbackClasses, formatDay, weekdayOf } from "../utils/scheduleApi";
import useCourses from "../hooks/useCourses";
import { CourseCard, CourseSkeleton } from "../components/sections/CourseSection";
import { TeacherCard } from "../components/sections/Teachers";
import Breadcrumb from "../components/ui/Breadcrumb";
import ConsultButton from "../components/ui/ConsultButton";
import NotFoundText from "../components/ui/NotFoundText";
import { useLang } from "../i18n/LangContext";

const examSlug = { "Tiểu học": "lop-6", THCS: "lop-10", THPT: "thpt" };
const h2 = "text-2xl font-semibold uppercase text-navy";

// /khoa-hoc/:slug - chi tiết 1 khoá học (cả Chương trình học và Luyện thi)
export default function CourseDetail() {
  const { slug } = useParams();
  const { t } = useLang();
  const catalog = useCourses(); // admin > Khoá học / Luyện thi
  const allCourses = catalog?.all ?? [];
  const c = allCourses.find((x) => x.slug === slug);
  const teachers = useTeachers(); // admin > Giáo viên
  // Lớp sắp khai giảng của khoá này (khớp theo tên khoá): admin > Lịch khai giảng. API lỗi -> dữ liệu dự phòng
  const opening = useFetch(c ? `/api/schedules/classes?level=${encodeURIComponent(c.level)}&course=${encodeURIComponent(c.title)}` : null);
  useEffect(() => {
    if (c) document.title = `${c.title} | Ngôn ngữ và EQ`;
  }, [c]);
  if (!catalog) return <div className="mx-auto max-w-7xl px-4 py-12"><CourseSkeleton /></div>;
  if (!c) return <NotFoundText back="/chuong-trinh-hoc" label="Xem chương trình học" />;

  const color = levelColors[c.level] ?? levelColors.THPT;
  const isExam = c.kind === "Luyện thi";
  const lv = programLevels.find((l) => l.level === c.level);
  const crumbs = isExam
    ? [{ label: "Luyện thi", to: "/luyen-thi" }, { label: c.level, to: `/luyen-thi/${c.category || examSlug[c.level]}` }]
    : [{ label: "Chương trình học", to: "/chuong-trinh-hoc" }, { label: c.level, to: `/chuong-trinh-hoc/${lv?.slug ?? ""}` }];
  const info = courseInfoByLevel[c.level] ?? courseInfoByLevel.THPT;
  const facts = [
    { icon: FaCalendarAlt, label: t("Thời lượng"), value: t(info.duration) },
    { icon: FaClock, label: t("Mỗi buổi"), value: t(info.lesson) },
    { icon: FaRegCalendarCheck, label: t("Lịch học"), value: t(info.sessions) },
    { icon: FaUsers, label: t("Sĩ số"), value: t(info.classSize) },
  ];
  // Giáo viên dạy đúng cấp học + môn của khoá
  const courseTeachers = (teachers ?? []).filter((x) => x.profile.levels.includes(c.level) && x.profile.subjects.includes(c.subject)).slice(0, 4);
  const levelSlug = lv?.slug;
  const classes = opening.data ?? (opening.error ? fallbackClasses.filter((o) => o.courseName === c.title) : []);
  const related = allCourses.filter((x) => x.level === c.level && x.slug !== c.slug).slice(0, 3);

  return (
    <>
      <Breadcrumb items={[...crumbs, { label: c.title }]} />

      {/* Ảnh + thông tin chính */}
      <section className="mx-auto grid max-w-7xl items-start gap-10 px-4 py-12 lg:grid-cols-[481px_1fr]">
        <img src={c.image} alt={c.title} className="reveal reveal-left mx-auto aspect-[481/236] w-full max-w-[481px] rounded-2xl object-cover shadow-[0_4px_12px_rgba(0,0,0,0.12)]" />
        <div className="reveal reveal-right">
          <div className="flex flex-wrap gap-2">
            <span className={`rounded-full px-6 py-1.5 text-lg font-semibold text-white ${color.badge}`}>{t(c.level)}</span>
            <span className="rounded-full bg-ice px-5 py-1.5 text-lg text-navy">{t(c.kind)}</span>
          </div>
          <h1 className="mt-4 text-3xl font-semibold text-navy md:text-4xl">{c.title}</h1>
          <dl className="mt-6 grid grid-cols-2 gap-3">
            <div className="rounded-xl bg-ice px-4 py-3">
              <dt className="text-sm font-light text-navy/70">{t("Lớp")}</dt>
              <dd className="font-medium text-navy">{c.grades.map((g) => `${t("Lớp")} ${g}`).join(", ")}</dd>
            </div>
            <div className="rounded-xl bg-ice px-4 py-3">
              <dt className="text-sm font-light text-navy/70">{t("Môn học")}</dt>
              <dd className="font-medium text-navy">{t(c.subject)}</dd>
            </div>
          </dl>
          <h2 className="mt-6 text-xl font-semibold text-navy">{t("Khoá học giúp con")}</h2>
          <ul className="mt-4 space-y-3">
            {c.points.map((p) => (
              <li key={p} className="flex items-center gap-4 text-lg font-light text-navy">
                <FaCheckCircle className={`shrink-0 text-2xl ${color.check}`} /> {p}
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <ConsultButton />
            <span className="font-light text-navy">{t("Học phí")}: <b className="font-semibold text-rose">{t("Liên hệ")}</b></span>
          </div>
        </div>
      </section>

      {/* Thông tin lớp học */}
      <section className="mx-auto max-w-7xl px-4 pb-6">
        <div className="reveal-stagger grid grid-cols-2 gap-4 md:grid-cols-4">
          {facts.map((f) => (
            <div key={f.label} className="lift flex items-center gap-4 rounded-2xl border border-sky/30 bg-white p-5">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-ice text-xl text-sky"><f.icon /></span>
              <span>
                <span className="block text-sm font-light text-navy/70">{f.label}</span>
                <span className="font-semibold text-navy">{f.value}</span>
              </span>
            </div>
          ))}
        </div>
      </section>

      {lv && (
        <section className="reveal mx-auto max-w-7xl px-4 py-8">
          <h2 className={h2}>{t("Giới thiệu khoá học")}</h2>
          <p className="mt-4 text-justify text-lg font-light leading-relaxed text-navy">{t(lv.text)}</p>
        </section>
      )}

      {/* Lộ trình 4 bước */}
      <section className="bg-[#f2f9fe] py-12">
        <div className="mx-auto max-w-7xl px-4">
          <h2 className={`reveal ${h2}`}>{t("Lộ trình học")}</h2>
          <ol className="reveal-stagger mt-8 grid gap-6 md:grid-cols-4">
            {roadmaps[isExam ? "exam" : "program"].map((s, i) => (
              <li key={s.title} className="lift relative rounded-2xl bg-white p-6 shadow-[0_4px_12px_rgba(0,0,0,0.06)]">
                <span className={`flex h-12 w-12 items-center justify-center rounded-full text-xl font-bold text-white ${color.badge}`}>{i + 1}</span>
                <h3 className="mt-4 text-lg font-semibold text-navy">{t(s.title)}</h3>
                <p className="mt-2 font-light text-navy">{t(s.text)}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Quyền lợi + lịch khai giảng */}
      <section className="mx-auto grid max-w-7xl gap-8 px-4 py-12 lg:grid-cols-2">
        <div className="reveal">
          <h2 className={h2}>{t("Quyền lợi học viên")}</h2>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {courseBenefits.map((b) => (
              <li key={b} className="flex gap-3 rounded-xl bg-ice p-4 font-light text-navy">
                <FaCheckCircle className="mt-1 shrink-0 text-leaf" /> {t(b)}
              </li>
            ))}
          </ul>
        </div>
        <div className="reveal reveal-delay-1">
          <h2 className={h2}>{t("Lịch khai giảng")}</h2>
          {classes.length > 0 ? (
            <ul className="mt-6 space-y-3">
              {classes.map((o) => (
                <li key={o.id} className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-sky/30 p-4">
                  <span>
                    <span className="block font-semibold text-navy">{t("Khai giảng")} {t(weekdayOf(o.startDate))}, {formatDay(o.startDate)}</span>
                    <span className="font-light text-navy">{o.studyTime}</span>
                    {o.note && <span className="block text-sm text-rose">{o.note}</span>}
                  </span>
                  {o.seats === 0 ? (
                    <span className="rounded-full bg-gray-200 px-4 py-1 text-sm font-medium text-gray-600">{t("Hết chỗ")}</span>
                  ) : (
                    <span className="rounded-full bg-rose/10 px-4 py-1 text-sm font-medium text-rose">{t("Còn")} {o.seats} {t("chỗ")}</span>
                  )}
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-6 rounded-xl bg-ice p-4 font-light text-navy">{t("Lớp mới sẽ được thông báo sớm. Đăng ký tư vấn để được báo lịch khai giảng gần nhất.")}</p>
          )}
          {levelSlug && (
            <Link to={`/lich-khai-giang/${levelSlug}`} className="link-fx mt-4 font-medium text-sky hover:underline">
              {t("Xem lịch khai giảng")} {t(c.level)} →
            </Link>
          )}
        </div>
      </section>

      {courseTeachers.length > 0 && (
        <section className="bg-[#f2f9fe] py-12">
          <div className="mx-auto max-w-7xl px-4">
            <h2 className={`reveal ${h2}`}>{t("Giáo viên phụ trách")}</h2>
            <div className="reveal-stagger mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {courseTeachers.map((x) => <TeacherCard key={x.slug} {...x} />)}
            </div>
          </div>
        </section>
      )}

      {/* Câu hỏi thường gặp: bấm để mở */}
      <section className="mx-auto max-w-4xl px-4 py-12">
        <h2 className={`reveal text-center ${h2}`}>{t("Câu hỏi thường gặp")}</h2>
        <div className="reveal-stagger mt-8 space-y-3">
          {courseFaqs.map((f) => (
            <details key={f.q} className="group rounded-2xl border border-sky/30 bg-white px-6 py-4 open:bg-ice">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-navy">
                {t(f.q)} <FaChevronDown className="shrink-0 text-sky transition group-open:rotate-180" />
              </summary>
              <p className="mt-3 font-light text-navy">{t(f.a)}</p>
            </details>
          ))}
        </div>
      </section>

      {related.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 pb-12">
          <h2 className={`reveal mb-8 ${h2}`}>{t("Khoá học cùng cấp")}</h2>
          <div className="reveal-stagger grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((x) => <CourseCard key={x.slug} {...x} />)}
          </div>
        </section>
      )}
    </>
  );
}
