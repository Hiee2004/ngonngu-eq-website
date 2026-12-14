import { useEffect, useState } from "react";
import NotFoundText from "../components/ui/NotFoundText";
import { FaSearch } from "react-icons/fa";
import api, { qs } from "../api/client";
import Breadcrumb from "../components/ui/Breadcrumb";
import Pagination from "../components/ui/Pagination";
import DocCard from "../components/docs/DocCard";
import { docKindLabel, docLevels, listStaticDocs, staticDocOptions } from "../utils/docApi";
import { useLang } from "../i18n/LangContext";
import { addSubjects, docSpec, useCleanParams } from "../utils/cleanUrl";

const PAGE_SIZE = 9;
const select = "h-12 w-full rounded-full border border-sky/40 bg-white px-5 text-navy outline-none focus:border-sky";

// /tai-lieu/loai/de-thi/cap/thpt/mon/ngu-van/nam/2026-2027/trang/2  (URL gọn, xem utils/cleanUrl.js)
// Kho tài liệu: chọn loại, cấp học, môn, năm -> danh sách -> bấm vào để xem chi tiết. Bộ lọc nằm trên URL để gửi link được.
export default function DocLibrary() {
  const { t } = useLang();
  const [options, setOptions] = useState(() => { const o = staticDocOptions(); addSubjects(o.subjects); return o; });
  const [params, setParams, invalid] = useCleanParams("/tai-lieu", docSpec, options.subjects.length);
  const f = Object.fromEntries(["kind", "level", "subject", "year", "keyword"].map((k) => [k, params.get(k) ?? ""]));
  const page = Number(params.get("page")) || 1;
  const [keyword, setKeyword] = useState(f.keyword);
  const [result, setResult] = useState(null);

  useEffect(() => {
    document.title = "Kho tài liệu và đề thi | Ngôn ngữ và EQ";
    api.get("/api/documents/options").then((o) => { addSubjects(o.subjects); setOptions(o); }).catch(() => {});
  }, []);

  const query = params.toString();
  useEffect(() => {
    let ignore = false;
    const filters = { ...f, page, pageSize: PAGE_SIZE };
    // API chưa chạy -> dùng dữ liệu mẫu của web
    api.get("/api/documents" + qs(filters))
      .catch(() => listStaticDocs(filters))
      .then((r) => !ignore && setResult(r));
    return () => {
      ignore = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query]);

  // Đổi 1 bộ lọc -> về trang 1, bỏ ô trống khỏi URL
  const change = (changes) => {
    const next = { ...f, ...changes, page: "" };
    setParams(Object.fromEntries(Object.entries(next).filter(([, v]) => v)));
  };
  const totalPages = result ? Math.ceil(result.total / PAGE_SIZE) : 0;
  const hasFilter = Object.values(f).some(Boolean);

  if (invalid === "wait") return <div className="min-h-[60vh]" aria-busy="true" />; // đang đọc ?s=mã
  if (invalid) return <NotFoundText back="/tai-lieu" label="Quay lại Kho tài liệu" />; // URL bị sửa / sai định dạng
  return (
    <>
      <Breadcrumb items={[{ label: "Góc học tập", to: "/goc-hoc-tap" }, { label: "Kho tài liệu" }]} />
      <section className="mx-auto max-w-7xl px-4 py-12">
        <h1 className="reveal text-3xl font-semibold uppercase text-navy md:text-4xl">{t("Kho tài liệu và đề thi")}</h1>
        <p className="mt-2 text-lg font-light">{t("Chọn môn học, năm học và cấp học để tìm đúng tài liệu cần ôn tập.")}</p>

        <div className="mt-8 rounded-3xl bg-ice p-5 md:p-6">
          <div className="flex flex-wrap gap-2">
            {[["", "Tất cả"], ...Object.entries(docKindLabel)].map(([k, label]) => (
              <button key={k} type="button" onClick={() => change({ kind: k })}
                className={`btn-fx rounded-full px-6 py-2 font-medium ${f.kind === k ? "bg-navy text-white" : "bg-white text-navy"}`}>
                {t(label)}
              </button>
            ))}
          </div>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <select aria-label={t("Cấp học")} value={f.level} onChange={(e) => change({ level: e.target.value })} className={select}>
              <option value="">{t("Tất cả cấp học")}</option>
              {docLevels.map((l) => <option key={l} value={l}>{t(l)}</option>)}
            </select>
            <select aria-label={t("Môn học")} value={f.subject} onChange={(e) => change({ subject: e.target.value })} className={select}>
              <option value="">{t("Tất cả môn học")}</option>
              {options.subjects.map((s) => <option key={s} value={s}>{t(s)}</option>)}
            </select>
            <select aria-label={t("Năm học")} value={f.year} onChange={(e) => change({ year: e.target.value })} className={select}>
              <option value="">{t("Tất cả năm học")}</option>
              {options.years.map((y) => <option key={y} value={y}>{t("Năm học")} {y}</option>)}
            </select>
            <form onSubmit={(e) => { e.preventDefault(); change({ keyword: keyword.trim() }); }} className="relative">
              <input value={keyword} onChange={(e) => setKeyword(e.target.value)} placeholder={t("Tên tài liệu...")} aria-label={t("Từ khoá")} className={`${select} pr-12`} />
              <button aria-label={t("Tìm")} className="absolute top-1 right-1 flex h-10 w-10 items-center justify-center rounded-full bg-sun text-white"><FaSearch /></button>
            </form>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
          <p className="font-light">{result ? <>{t("Tìm thấy")} <b className="font-semibold text-navy">{result.total}</b> {t("tài liệu")}</> : t("Đang tải...")}</p>
          {hasFilter && (
            <button type="button" onClick={() => { setKeyword(""); setParams({}); }} className="text-sky hover:underline">{t("Xoá bộ lọc")}</button>
          )}
        </div>

        {result?.items.length === 0 ? (
          <p className="mt-10 rounded-2xl bg-ice p-10 text-center text-lg">{t("Chưa có tài liệu phù hợp. Thử chọn môn hoặc năm học khác nhé.")}</p>
        ) : (
          <div className="reveal-stagger mt-6 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {result?.items.map((d) => <DocCard key={d.id} doc={d} />)}
          </div>
        )}
        <Pagination page={page} totalPages={totalPages} onChange={(p) => setParams({ ...Object.fromEntries(params), page: String(p) })} />
      </section>
    </>
  );
}
