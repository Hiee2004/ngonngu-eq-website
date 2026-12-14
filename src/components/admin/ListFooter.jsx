// Thanh phân trang dưới mọi danh sách admin (luôn hiện, kể cả khi chỉ có 1 trang):
// "Hiển thị 1–10 / 23 mục" + chọn số dòng mỗi trang + nút trang ‹ 1 2 3 ›
//
// Danh sách dùng useAdminList:  <ListFooter list={list} />
// Danh sách tự phân trang:       <ListFooter total={23} page={page} pageSize={20} setPage={...} setPageSize={...} />
export default function ListFooter({ list, unit = "mục", sizes = [10, 20, 50, 100], ...props }) {
  const total = list ? list.data?.total : props.total;
  const page = list ? list.page : props.page;
  const pageSize = list ? list.pageSize : props.pageSize;
  const setPage = list ? list.setPage : props.setPage;
  const setPageSize = list ? list.setPageSize : props.setPageSize;
  if (total == null) return null;

  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const from = total === 0 ? 0 : (page - 1) * pageSize + 1;
  const to = Math.min(page * pageSize, total);
  const sizeOptions = [...new Set([...sizes, pageSize])].sort((a, b) => a - b);

  // 1 … 4 5 [6] 7 8 … 20
  const pages = [];
  for (let p = 1; p <= totalPages; p++) {
    if (p === 1 || p === totalPages || Math.abs(p - page) <= 1) pages.push(p);
    else if (pages[pages.length - 1] !== "…") pages.push("…");
  }

  const btn = "flex h-8 min-w-8 items-center justify-center rounded-md border px-2 text-sm disabled:cursor-not-allowed disabled:opacity-40";

  return (
    <div className="mt-3 flex flex-wrap items-center justify-between gap-3 text-sm text-gray-600">
      <div className="flex flex-wrap items-center gap-3">
        <span>
          Hiển thị <b>{from}–{to}</b> / <b>{total}</b> {unit}
        </span>
        {setPageSize && (
          <select
            value={pageSize}
            onChange={(e) => setPageSize(Number(e.target.value))}
            className="rounded-md border border-gray-300 bg-white px-2 py-1 text-sm"
            aria-label="Số dòng mỗi trang"
          >
            {sizeOptions.map((n) => (
              <option key={n} value={n}>{n} / trang</option>
            ))}
          </select>
        )}
      </div>

      <nav className="flex items-center gap-1" aria-label="Phân trang">
        <button type="button" className={`${btn} border-gray-300 bg-white hover:border-navy`} disabled={page <= 1} onClick={() => setPage(page - 1)} aria-label="Trang trước">‹</button>
        {pages.map((p, i) =>
          p === "…" ? (
            <span key={`dot-${i}`} className="px-1 text-gray-400">…</span>
          ) : (
            <button
              key={p}
              type="button"
              onClick={() => setPage(p)}
              aria-current={p === page ? "page" : undefined}
              className={`${btn} ${p === page ? "border-navy bg-navy font-semibold text-white" : "border-gray-300 bg-white hover:border-navy"}`}
            >
              {p}
            </button>
          ),
        )}
        <button type="button" className={`${btn} border-gray-300 bg-white hover:border-navy`} disabled={page >= totalPages} onClick={() => setPage(page + 1)} aria-label="Trang sau">›</button>
      </nav>
    </div>
  );
}
