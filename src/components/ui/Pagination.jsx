import { useLang } from "../../i18n/LangContext";
// <Pagination page={2} totalPages={10} onChange={setPage} />  (giống Camel)
export default function Pagination({ page, totalPages, onChange }) {
  const { t } = useLang();
  if (!totalPages || totalPages <= 1) return null;
  const pages = [];
  for (let p = 1; p <= totalPages; p++) {
    if (p === 1 || p === totalPages || Math.abs(p - page) <= 2) pages.push(p);
    else if (pages[pages.length - 1] !== "…") pages.push("…");
  }
  const btn = "flex h-10 min-w-10 items-center justify-center rounded-full border px-3 transition";
  return (
    <nav className="mt-10 flex flex-wrap items-center justify-center gap-2" aria-label={t("Phân trang")}>
      <button type="button" className={`${btn} border-sky/40 bg-white disabled:opacity-40`} disabled={page <= 1} onClick={() => onChange(page - 1)} aria-label={t("Trang trước")}>‹</button>
      {pages.map((p, i) =>
        p === "…" ? (
          <span key={`dot-${i}`} className="px-1 text-navy/50">…</span>
        ) : (
          <button key={p} type="button" onClick={() => onChange(p)} className={`${btn} ${p === page ? "border-sky bg-sky text-white" : "border-sky/40 bg-white hover:border-sky"}`}>
            {p}
          </button>
        ),
      )}
      <button type="button" className={`${btn} border-sky/40 bg-white disabled:opacity-40`} disabled={page >= totalPages} onClick={() => onChange(page + 1)} aria-label={t("Trang sau")}>›</button>
    </nav>
  );
}
