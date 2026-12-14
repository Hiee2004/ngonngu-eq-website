import { useEffect, useState } from "react";
import { FaArrowDown, FaArrowUp, FaPlus, FaTrash } from "react-icons/fa";
import api from "../../api/client";
import PageHeader from "../../components/admin/PageHeader";
import { toast } from "../../utils/toast";
import { btnGhost, btnPrimary, cardCls, inputCls } from "../../utils/adminStyles";
import { clearMenuCache } from "../../hooks/useMenus";

// Sửa menu đầu trang + 2 cột link ở chân trang. Sửa xong bấm "Lưu menu" để lưu cả menu 1 lần.
const tabs = [
  { key: "header", label: "Menu đầu trang", hint: "Menu chính trên cùng. Mỗi mục có thể có menu con (hiện khi rê chuột)." },
  { key: "quick", label: "Chân trang: Link nhanh", hint: "Cột \"Link nhanh\" ở chân trang." },
  { key: "policy", label: "Chân trang: Chính sách", hint: "Cột \"Chính sách\" ở chân trang." },
];

// Gợi ý đường dẫn có sẵn trong web (vẫn gõ được đường dẫn khác, hoặc https://... cho trang ngoài)
const suggestions = [
  ["/", "Trang chủ"], ["/gioi-thieu", "Giới thiệu"], ["/giao-vien", "Đội ngũ giáo viên"], ["/co-so-vat-chat", "Cơ sở vật chất"],
  ["/phuong-phap-hoc", "Phương pháp học"], ["/chuong-trinh-hoc", "Chương trình học"], ["/chuong-trinh-hoc/tieu-hoc", "Chương trình Tiểu học"],
  ["/chuong-trinh-hoc/thcs", "Chương trình THCS"], ["/chuong-trinh-hoc/thpt", "Chương trình THPT"], ["/luyen-thi", "Luyện thi"],
  ["/luyen-thi/lop-6", "Thi lớp 5 lên 6"], ["/luyen-thi/lop-10", "Thi vào lớp 10"], ["/luyen-thi/thpt", "Thi tốt nghiệp THPT"],
  ["/lich-khai-giang", "Lịch khai giảng"], ["/goc-hoc-tap", "Góc học tập"], ["/tai-lieu", "Kho tài liệu (tất cả)"],
  ["/tai-lieu/loai/tai-lieu", "Kho tài liệu"], ["/tai-lieu/loai/de-thi", "Đề thi và đáp án"], ["/bai-viet", "Tất cả bài viết"],
  ["/bai-viet/chuyen-muc/hoat-dong", "Bài viết: Hoạt động"], ["/bai-viet/chuyen-muc/bai-viet-huu-ich", "Bài viết hữu ích"],
  ["/bai-viet/chuyen-muc/goc-cha-me", "Góc cha mẹ"], ["/lien-he", "Liên hệ"], ["/chinh-sach-bao-mat", "Chính sách bảo mật"],
  ["/huong-dan-dang-ky", "Hướng dẫn đăng ký"], ["/chinh-sach-hoan-hoc-phi", "Chính sách hoàn học phí"], ["/dieu-khoan-su-dung", "Điều khoản sử dụng"],
];

let nextKey = 1;
const withKeys = (items) => items.map((x) => ({ ...x, key: nextKey++, children: withKeys(x.children ?? []) }));
const strip = (items) => items.map(({ label, url, isActive, children }) => ({ label, url, isActive, children: strip(children ?? []) }));
const blank = () => ({ key: nextKey++, label: "", url: "/", isActive: true, children: [] });

// Sửa 1 danh sách mục (dùng cho cả menu cấp 1 và menu con)
function ItemList({ items, onChange, allowChildren, depth = 0 }) {
  const update = (i, patch) => onChange(items.map((x, j) => (j === i ? { ...x, ...patch } : x)));
  const move = (i, d) => {
    const next = [...items];
    [next[i], next[i + d]] = [next[i + d], next[i]];
    onChange(next);
  };
  const remove = (i) => {
    const x = items[i];
    const msg = x.children?.length ? `Xoá "${x.label || "mục này"}" và ${x.children.length} menu con?` : `Xoá "${x.label || "mục này"}"?`;
    if (window.confirm(msg)) onChange(items.filter((_, j) => j !== i));
  };

  return (
    <div className={depth ? "mt-2 space-y-2 border-l-2 border-sky/40 pl-4" : "space-y-3"}>
      {items.map((x, i) => (
        <div key={x.key} className={depth ? "" : "rounded-lg border border-gray-200 bg-gray-50 p-3"}>
          <div className="flex flex-wrap items-center gap-2">
            <input
              className={`${inputCls} min-w-40 flex-1`} value={x.label} maxLength={60} placeholder="Tên hiển thị"
              aria-label="Tên hiển thị" onChange={(e) => update(i, { label: e.target.value })}
            />
            <input
              className={`${inputCls} min-w-52 flex-[1.4] font-mono text-xs`} value={x.url} maxLength={300} placeholder="/duong-dan hoặc https://..."
              aria-label="Đường dẫn" list="menu-paths" onChange={(e) => update(i, { url: e.target.value })}
            />
            <label className="flex items-center gap-1 text-sm text-gray-600">
              <input type="checkbox" checked={x.isActive} onChange={(e) => update(i, { isActive: e.target.checked })} /> Hiện
            </label>
            <button type="button" className={btnGhost} disabled={i === 0} onClick={() => move(i, -1)} aria-label="Lên"><FaArrowUp /></button>
            <button type="button" className={btnGhost} disabled={i === items.length - 1} onClick={() => move(i, 1)} aria-label="Xuống"><FaArrowDown /></button>
            <button type="button" className={`${btnGhost} text-red-600`} onClick={() => remove(i)} aria-label="Xoá"><FaTrash /></button>
          </div>
          {allowChildren && (
            <>
              {x.children.length > 0 && (
                <ItemList items={x.children} depth={1} allowChildren={false} onChange={(children) => update(i, { children })} />
              )}
              {x.children.length < 12 && (
                <button type="button" className="mt-2 ml-4 text-sm text-sky hover:underline" onClick={() => update(i, { children: [...x.children, blank()] })}>
                  + Thêm menu con
                </button>
              )}
            </>
          )}
        </div>
      ))}
    </div>
  );
}

export default function AdminMenus() {
  const [tab, setTab] = useState("header");
  const [menus, setMenus] = useState(null);
  const [saved, setSaved] = useState(null); // bản đang lưu trên máy chủ, để biết có thay đổi chưa lưu
  const [busy, setBusy] = useState(false);

  const load = () =>
    api.get("/api/menus/all").then((m) => {
      const keyed = Object.fromEntries(Object.entries(m).map(([k, v]) => [k, withKeys(v)]));
      setMenus(keyed);
      setSaved(JSON.stringify(Object.fromEntries(Object.entries(keyed).map(([k, v]) => [k, strip(v)]))));
    }).catch((e) => toast(e.message, "error"));
  useEffect(() => {
    load();
  }, []);

  if (!menus) return <p className="text-gray-500">Đang tải...</p>;

  const items = menus[tab] ?? [];
  const dirtyOf = (k) => JSON.stringify(strip(menus[k] ?? [])) !== JSON.stringify(JSON.parse(saved)[k] ?? []);
  const current = tabs.find((x) => x.key === tab);

  const save = async () => {
    setBusy(true);
    try {
      const m = await api.put(`/api/menus/${tab}`, strip(items));
      const keyed = withKeys(m[tab]);
      setMenus((old) => ({ ...old, [tab]: keyed }));
      setSaved((old) => JSON.stringify({ ...JSON.parse(old), [tab]: strip(keyed) }));
      clearMenuCache();
      toast("Đã lưu menu");
    } catch (e) {
      toast(e.message, "error");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div>
      <PageHeader title="Menu" description="Sửa menu đầu trang và các cột link ở chân trang. Bỏ chọn &quot;Hiện&quot; để tạm ẩn 1 mục." sticky>
        {dirtyOf(tab) && <span className="text-sm text-amber-600">Có thay đổi chưa lưu</span>}
        <button type="button" className={btnGhost} disabled={busy || !dirtyOf(tab)} onClick={() => window.confirm("Bỏ các thay đổi chưa lưu?") && load()}>Huỷ thay đổi</button>
        <button type="button" className={btnPrimary} disabled={busy || !dirtyOf(tab)} onClick={save}>{busy ? "Đang lưu..." : "Lưu menu"}</button>
      </PageHeader>

      <div className="mb-4 flex flex-wrap gap-2">
        {tabs.map((x) => (
          <button
            key={x.key} type="button" onClick={() => setTab(x.key)}
            className={`rounded-full px-4 py-1.5 text-sm ${tab === x.key ? "bg-navy text-white" : "border bg-white text-navy hover:bg-gray-50"}`}
          >
            {x.label}{dirtyOf(x.key) && " •"}
          </button>
        ))}
      </div>

      <div className={cardCls}>
        <p className="mb-4 text-sm text-gray-500">{current.hint} Đường dẫn: bắt đầu bằng <code>/</code> cho trang trong web (gõ để chọn gợi ý), hoặc <code>https://</code> cho trang ngoài.</p>
        {items.length === 0 && <p className="mb-3 text-sm text-gray-500">Chưa có mục nào.</p>}
        <ItemList items={items} allowChildren={tab === "header"} onChange={(next) => setMenus((old) => ({ ...old, [tab]: next }))} />
        {items.length < 12 && (
          <button type="button" className={`${btnGhost} mt-4 inline-flex items-center gap-1`} onClick={() => setMenus((old) => ({ ...old, [tab]: [...items, blank()] }))}>
            <FaPlus /> Thêm mục
          </button>
        )}
      </div>

      <datalist id="menu-paths">
        {suggestions.map(([path, name]) => <option key={path} value={path}>{name}</option>)}
      </datalist>
    </div>
  );
}
