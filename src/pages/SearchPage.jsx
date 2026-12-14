import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import NotFoundText from "../components/ui/NotFoundText";
import { searchSpec, useCleanParams } from "../utils/cleanUrl";
import { FaArrowRight } from "react-icons/fa";
import { CourseCard } from "../components/sections/CourseSection";
import PostCard from "../components/posts/PostCard";
import Breadcrumb from "../components/ui/Breadcrumb";
import { linkedOptions, searchAll } from "../utils/search";
import { usePosts } from "../utils/postApi";
import useCourses from "../hooks/useCourses";
import { useLang } from "../i18n/LangContext";

const select = "h-12 rounded-full border border-sky/50 bg-white px-5 font-light outline-none focus:border-sky";

// /tim-kiem/tu-khoa/van/lop/6/mon/ngu-van  (URL gọn, xem utils/cleanUrl.js)
export default function SearchPage() {
  const { t } = useLang();
  const [params, setParams, invalid] = useCleanParams("/tim-kiem", searchSpec);
  const q = params.get("q") || "";
  const lop = params.get("lop") || "";
  const mon = params.get("mon") || "";
  const [text, setText] = useState(q);
  const catalog = useCourses(); // khoá học từ API
  const { grades, subjects } = linkedOptions(lop, mon, catalog?.all);
  useEffect(() => setText(q), [q]);

  const set = (changes) => {
    const next = { q, lop, mon, ...changes };
    setParams(Object.fromEntries(Object.entries(next).filter(([, v]) => v)));
  };
  const { courses, pages } = searchAll({ q, lop, mon }, catalog?.all);
  // Bài viết chỉ tìm theo từ khoá (khi không lọc lớp / môn)
  const postSearch = !!q.trim() && !lop && !mon;
  const posts = usePosts({ keyword: q.trim(), pageSize: 50, skip: !postSearch })?.items ?? [];
  const total = courses.length + posts.length + pages.length;
  const hasFilter = q || lop || mon;

  if (invalid === "wait") return <div className="min-h-[60vh]" aria-busy="true" />; // đang đọc ?s=mã
  if (invalid) return <NotFoundText back="/tim-kiem" label="Tìm kiếm" />; // URL bị sửa / sai định dạng
  return (
    <>
      <Breadcrumb items={[{ label: "Tìm kiếm" }]} />
      <section className="mx-auto max-w-7xl px-4 py-12">
        <h1 className="text-3xl font-semibold uppercase text-navy md:text-4xl">{t("Tìm kiếm")}</h1>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            set({ q: text.trim() });
          }}
          className="mt-6 flex flex-wrap gap-3"
        >
          <input value={text} onChange={(e) => setText(e.target.value)} placeholder={t("Từ khóa")} className={`${select} min-w-60 flex-1`} />
          <select value={lop} onChange={(e) => set({ lop: e.target.value })} className={select} aria-label={t("Lớp học")}>
            <option value="">{t("Tất cả lớp")}</option>
            {grades.map((g) => <option key={g} value={g}>{t(g)}</option>)}
          </select>
          <select value={mon} onChange={(e) => set({ mon: e.target.value })} className={select} aria-label={t("Môn học")}>
            <option value="">{t("Tất cả môn")}</option>
            {subjects.map((s) => <option key={s} value={s}>{t(s)}</option>)}
          </select>
          <button className="h-12 rounded-full bg-sun px-10 font-semibold text-white hover:brightness-105">{t("Tìm kiếm")}</button>
        </form>

        {hasFilter && (
          <p className="mt-6 text-lg font-light">
            {t("Tìm thấy")} <b className="font-semibold">{total}</b> {t("kết quả")}
            {q && <> {t("cho")} “<b className="font-semibold">{q}</b>”</>}
            {lop && <> · {t(lop)}</>}
            {mon && <> · {t(mon)}</>}
            {" "}
            <button type="button" onClick={() => setParams({})} className="text-sky underline">{t("Xoá bộ lọc")}</button>
          </p>
        )}
        {hasFilter && total === 0 && <p className="mt-4 font-light">{t("Chưa có khoá học phù hợp. Hãy")} <Link to="/lien-he" className="text-sky underline">{t("để lại thông tin")}</Link> {t("để được tư vấn.")}</p>}

        {courses.length > 0 && (
          <div className="mt-10">
            <h2 className="mb-6 text-2xl font-semibold uppercase text-navy">{t("Khoá học")} ({courses.length})</h2>
            <div className="reveal-stagger grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {courses.map((c) => <CourseCard key={c.title} {...c} />)}
            </div>
          </div>
        )}
        {posts.length > 0 && (
          <div className="mt-14">
            <h2 className="mb-6 text-2xl font-semibold uppercase text-navy">{t("Bài viết")} ({posts.length})</h2>
            <div className="reveal-stagger grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {posts.map((p) => <PostCard key={p.id} post={p} />)}
            </div>
          </div>
        )}
        {pages.length > 0 && (
          <div className="mt-14">
            <h2 className="mb-4 text-2xl font-semibold uppercase text-navy">Trang ({pages.length})</h2>
            {pages.map((p) => (
              <Link key={p.slug} to={`/${p.slug}`} className="flex items-center justify-between border-b border-sky/20 py-3 text-lg hover:text-sky">
                {t(p.title)} <FaArrowRight />
              </Link>
            ))}
          </div>
        )}
      </section>
    </>
  );
}
