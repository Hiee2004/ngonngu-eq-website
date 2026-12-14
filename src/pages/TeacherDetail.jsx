import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { FaAward, FaBriefcase, FaCertificate, FaCheckCircle, FaGraduationCap, FaQuoteLeft, FaSearchPlus, FaTimes, FaUserGraduate } from "react-icons/fa";
import useFetch from "../hooks/useFetch";
import { fallbackTeachers, toTeacher } from "../hooks/useTeachers";
import useCourses from "../hooks/useCourses";
import { TeacherCard } from "../components/sections/Teachers";
import { CourseCard } from "../components/sections/CourseSection";
import Breadcrumb from "../components/ui/Breadcrumb";
import ConsultButton from "../components/ui/ConsultButton";
import NotFoundText from "../components/ui/NotFoundText";
import { useLang } from "../i18n/LangContext";

// Một khối danh sách có tiêu đề + biểu tượng (Học vấn, Chuyên môn, Thành tích)
function InfoList({ icon: Icon, title, items, tone = "text-sky" }) {
  return (
    <div className="lift rounded-2xl border border-sky/30 bg-white p-6">
      <h2 className="flex items-center gap-3 text-xl font-semibold text-navy">
        <Icon className={`text-2xl ${tone}`} /> {title}
      </h2>
      <ul className="mt-4 space-y-3">
        {items.map((x) => (
          <li key={x} className="flex gap-3 font-light text-navy">
            <FaCheckCircle className={`mt-1 shrink-0 ${tone}`} /> {x}
          </li>
        ))}
      </ul>
    </div>
  );
}

// Bằng cấp & chứng chỉ: thẻ có ảnh chụp, bấm ảnh để xem to (Esc / bấm nền để đóng)
function Certificates({ items, title }) {
  const { t } = useLang();
  const [open, setOpen] = useState(null);
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);
  return (
    <section className="mx-auto max-w-6xl px-4 py-8">
      <h2 className="reveal flex items-center gap-3 text-2xl font-semibold uppercase text-navy"><FaCertificate className="text-rose" /> {title}</h2>
      <div className="reveal-stagger mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((c, i) => (
          <figure key={i} className="lift overflow-hidden rounded-2xl border border-sky/30 bg-white">
            {c.image ? (
              <button type="button" onClick={() => setOpen(c)} className="group relative block w-full bg-ice" aria-label={`${t("Xem ảnh")}: ${c.name}`}>
                <img src={c.image} alt={c.name} className="aspect-[4/3] w-full object-contain p-2" />
                <span className="absolute inset-0 flex items-center justify-center bg-navy/0 text-3xl text-white opacity-0 transition group-hover:bg-navy/30 group-hover:opacity-100"><FaSearchPlus /></span>
              </button>
            ) : (
              <div className="flex aspect-[4/3] items-center justify-center bg-ice text-6xl text-sun"><FaAward /></div>
            )}
            <figcaption className="p-4">
              <p className="font-semibold text-navy">{c.name}</p>
              {(c.issuer || c.year) && <p className="mt-1 text-sm font-light text-navy/70">{[c.issuer, c.year].filter(Boolean).join(" · ")}</p>}
            </figcaption>
          </figure>
        ))}
      </div>
      {open && (
        <div role="dialog" aria-modal="true" aria-label={open.name} onClick={() => setOpen(null)} className="fixed inset-0 z-[90] flex flex-col items-center justify-center gap-3 bg-black/80 p-4">
          <button type="button" onClick={() => setOpen(null)} className="absolute top-4 right-4 text-3xl text-white" aria-label={t("Đóng")}><FaTimes /></button>
          <img src={open.image} alt={open.name} onClick={(e) => e.stopPropagation()} className="max-h-[80vh] max-w-full rounded-lg bg-white object-contain" />
          <p className="text-center text-white">{open.name}{open.issuer ? ` - ${open.issuer}` : ""}{open.year ? ` (${open.year})` : ""}</p>
        </div>
      )}
    </section>
  );
}

// /giao-vien/:slug - hồ sơ 1 giáo viên: giới thiệu, học vấn, chuyên môn, thành tích, khoá học phụ trách
export default function TeacherDetail() {
  const { slug } = useParams();
  const { t } = useLang();
  // admin > Giáo viên. 404 = không có giáo viên này; lỗi khác (API tắt) -> dữ liệu dự phòng
  const { data, error, loading } = useFetch(`/api/teachers/${encodeURIComponent(slug)}`);
  const catalog = useCourses();
  let teacher = null;
  let others = [];
  if (data) {
    teacher = toTeacher(data.item);
    others = data.others.map(toTeacher);
  } else if (error && error.status !== 404) {
    teacher = fallbackTeachers.find((x) => x.slug === slug);
    others = fallbackTeachers.filter((x) => x.slug !== slug).slice(0, 4);
  }
  useEffect(() => {
    if (teacher) document.title = `${teacher.name} | Ngôn ngữ và EQ`;
  }, [teacher?.name]); // eslint-disable-line react-hooks/exhaustive-deps
  if (loading && !teacher) return <div className="mx-auto h-[70vh] max-w-6xl px-4 py-12" aria-busy="true" />;
  if (!teacher) return <NotFoundText back="/giao-vien" label="Xem đội ngũ giáo viên" />;

  const p = teacher.profile;
  const courses = (catalog?.all ?? []).filter((c) => p.levels.includes(c.level) && p.subjects.includes(c.subject)).slice(0, 6);
  const stats = [
    p.experience && { icon: FaBriefcase, value: `${p.experience}+`, label: t("Năm kinh nghiệm") },
    p.students && { icon: FaUserGraduate, value: `${p.students.toLocaleString("vi-VN")}+`, label: t("Học sinh đã dạy") },
    courses.length > 0 && { icon: FaGraduationCap, value: courses.length, label: t("Khoá học phụ trách") },
  ].filter(Boolean);

  return (
    <>
      <Breadcrumb items={[{ label: "Đội ngũ giáo viên", to: "/giao-vien" }, { label: teacher.name }]} />

      <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-12 md:grid-cols-[279px_1fr]">
        <img src={teacher.image} alt={teacher.name} className="reveal reveal-left mx-auto aspect-[279/206] w-full max-w-[279px] rounded-2xl border-4 border-white object-cover shadow-[0_8px_24px_rgba(11,63,140,0.18)]" />
        <div className="reveal reveal-right">
          <p className="font-medium uppercase text-rose">{teacher.role}</p>
          <h1 className="mt-2 text-3xl font-semibold text-navy md:text-4xl">{teacher.name}</h1>
          {teacher.bio && (
            <blockquote className="mt-6 rounded-2xl bg-ice p-6 text-xl font-light italic text-navy">
              <FaQuoteLeft className="mb-3 text-2xl text-sky" />
              {teacher.bio}
            </blockquote>
          )}
          {stats.length > 0 && (
            <div className="reveal-stagger mt-6 grid grid-cols-3 gap-3">
              {stats.map((s) => (
                <div key={s.label} className="rounded-2xl border border-sky/30 p-4 text-center">
                  <s.icon className="mx-auto text-2xl text-sky" />
                  <p className="mt-2 text-2xl font-semibold text-navy">{s.value}</p>
                  <p className="text-sm font-light text-navy/70">{s.label}</p>
                </div>
              ))}
            </div>
          )}
          <ConsultButton className="mt-6" />
        </div>
      </section>

      {p.intro && (
        <section className="reveal mx-auto max-w-6xl px-4 pb-6">
          <h2 className="text-2xl font-semibold uppercase text-navy">{t("Giới thiệu")}</h2>
          <p className="mt-4 text-justify text-lg font-light leading-relaxed text-navy">{p.intro}</p>
        </section>
      )}

      {(p.education || p.specialties || p.achievements) && (
        <section className="reveal-stagger mx-auto grid max-w-6xl gap-6 px-4 py-8 md:grid-cols-3">
          {p.education && <InfoList icon={FaGraduationCap} title={t("Học vấn")} items={p.education} />}
          {p.specialties && <InfoList icon={FaBriefcase} title={t("Chuyên môn")} items={p.specialties} tone="text-leaf" />}
          {p.achievements && <InfoList icon={FaAward} title={t("Thành tích")} items={p.achievements} tone="text-sun" />}
        </section>
      )}

      {p.certificates?.length > 0 && <Certificates items={p.certificates} title={t("Bằng cấp & chứng chỉ")} />}

      {courses.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 py-10">
          <h2 className="reveal mb-8 text-2xl font-semibold uppercase text-navy">{t("Khoá học phụ trách")}</h2>
          <div className="reveal-stagger grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {courses.map((c) => <CourseCard key={c.slug} {...c} />)}
          </div>
        </section>
      )}

      {others.length > 0 && <section className="bg-[#f2f9fe] py-12">
        <div className="mx-auto max-w-7xl px-4">
          <h2 className="reveal mb-8 text-center text-2xl font-semibold uppercase text-navy">{t("Giáo viên khác")}</h2>
          <div className="reveal-stagger grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {others.map((x) => <TeacherCard key={x.slug} {...x} />)}
          </div>
        </div>
      </section>}
    </>
  );
}
