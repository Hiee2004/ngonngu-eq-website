import { useMemo, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import api from "../../api/client";
import useFetch from "../../hooks/useFetch";
import PageHeader from "../../components/admin/PageHeader";
import Notice from "../../components/admin/Notice";
import SearchBar from "../../components/admin/SearchBar";
import CategorySelect from "../../components/admin/CategorySelect";
import ListFooter from "../../components/admin/ListFooter";
import { categoryModules } from "../../data/categoryModules";
import { flattenTree, pathOf } from "../../utils/categoryTree";
import { btnDanger, btnGhost, btnPrimary, cardCls, inputCls, labelCls } from "../../utils/adminStyles";

const emptyForm = { id: null, name: "", slug: "", parentId: "", sortOrder: 0, isActive: true };

export default function AdminCategories() {
  const [params, setParams] = useSearchParams();
  const module = categoryModules[params.get("module")] ? params.get("module") : "post";
  const info = categoryModules[module];

  const { data: categories, loading, reload } = useFetch(`/api/categories/admin?module=${module}`);
  const [form, setForm] = useState(emptyForm);
  const [notice, setNotice] = useState(null);
  const [saving, setSaving] = useState(false);
  const [filters, setFilters] = useState({ keyword: "", status: "" });
  const [collapsed, setCollapsed] = useState([]); // id các danh mục đang thu gọn
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const formRef = useRef(null);
  const nameRef = useRef(null);

  const rows = useMemo(() => flattenTree(categories ?? []), [categories]);
  const isFiltering = !!(filters.keyword || filters.status);

  // Khi lọc: hiện danh sách phẳng kèm đường dẫn cha › con. Không lọc: hiện cây, bỏ qua nhánh đang thu gọn
  const visible = useMemo(() => {
    if (isFiltering) {
      const kw = filters.keyword.toLowerCase();
      return rows.filter(
        (c) =>
          (!kw || c.name.toLowerCase().includes(kw) || c.slug.includes(kw)) &&
          (!filters.status || (filters.status === "active") === c.isActive)
      );
    }
    const hidden = new Set();
    return rows.filter((c) => {
      if (c.parentId != null && (hidden.has(c.parentId) || collapsed.includes(c.parentId))) {
        hidden.add(c.id);
        return false;
      }
      return true;
    });
  }, [rows, isFiltering, filters, collapsed]);

  const totalPages = Math.max(1, Math.ceil(visible.length / pageSize));
  const currentPage = Math.min(page, totalPages);
  const pageRows = visible.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  const changeModule = (m) => {
    setParams(m === "post" ? {} : { module: m });
    setForm(emptyForm);
    setCollapsed([]);
    setPage(1);
  };
  const changeFilters = (changes) => {
    setFilters((f) => ({ ...f, ...changes }));
    setPage(1);
  };

  const focusForm = (next) => {
    setForm(next);
    formRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    setTimeout(() => nameRef.current?.focus(), 300);
  };

  const toBody = (c) => ({
    name: c.name,
    slug: c.slug,
    module,
    parentId: c.parentId === "" || c.parentId == null ? null : Number(c.parentId),
    sortOrder: Number(c.sortOrder) || 0,
    isActive: c.isActive,
  });

  const save = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      if (form.id) await api.put(`/api/categories/${form.id}`, toBody(form));
      else await api.post("/api/categories", toBody(form));
      setNotice({ type: "ok", text: form.id ? `Đã lưu "${form.name}"` : `Đã thêm "${form.name}"` });
      // Thêm xong giữ nguyên danh mục cha để thêm tiếp các mục cùng cấp cho nhanh
      setForm(form.id ? emptyForm : { ...emptyForm, parentId: form.parentId });
      nameRef.current?.focus();
      reload();
    } catch (err) {
      setNotice({ type: "error", text: err.message });
    } finally {
      setSaving(false);
    }
  };

  const toggleActive = async (c) => {
    try {
      await api.put(`/api/categories/${c.id}`, toBody({ ...c, isActive: !c.isActive }));
      setNotice({ type: "ok", text: c.isActive ? `Đã ẩn "${c.name}" khỏi web` : `Đã hiện "${c.name}" trên web` });
      reload();
    } catch (err) {
      setNotice({ type: "error", text: err.message });
    }
  };

  const remove = async (c) => {
    if (!window.confirm(`Xoá danh mục "${c.name}"?`)) return;
    try {
      await api.del(`/api/categories/${c.id}`);
      if (form.id === c.id) setForm(emptyForm);
      setNotice({ type: "ok", text: `Đã xoá "${c.name}"` });
      reload();
    } catch (err) {
      setNotice({ type: "error", text: err.message });
    }
  };

  const hasChildren = (id) => rows.some((c) => c.parentId === id);
  const parentIds = rows.filter((c) => hasChildren(c.id)).map((c) => c.id);

  return (
    <div>
      <PageHeader
        title="Danh mục"
      />

      {/* Chọn loại nội dung */}
      <div className="mb-5 flex flex-wrap gap-2 border-b">
        {Object.entries(categoryModules).map(([key, m]) => (
          <button
            key={key}
            onClick={() => changeModule(key)}
            className={`-mb-px border-b-2 px-4 py-2 text-sm font-medium ${
              key === module ? "border-navy text-navy" : "border-transparent text-gray-500 hover:text-navy"
            }`}
          >
            {m.label}
          </button>
        ))}
      </div>

      <Notice notice={notice} onClose={() => setNotice(null)} />

      {/* Form thêm / sửa */}
      <form ref={formRef} onSubmit={save} className={`${cardCls} mb-6 ${form.id ? "ring-2 ring-rose" : ""}`}>
        <p className="mb-3 font-semibold">{form.id ? `Sửa danh mục: ${form.name}` : `Thêm danh mục ${info.itemLabel}`}</p>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-[1.3fr_1fr_1.3fr_90px]">
          <div>
            <label className={labelCls}>Tên danh mục *</label>
            <input ref={nameRef} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className={inputCls} required />
          </div>
          <div>
            <label className={labelCls}>Đường dẫn</label>
            <input value={form.slug} onChange={(e) => setForm({ ...form, slug: e.target.value })} className={`${inputCls} font-mono`} />
          </div>
          <div>
            <label className={labelCls}>Danh mục cha</label>
            <CategorySelect
              categories={categories ?? []}
              value={form.parentId}
              onChange={(parentId) => setForm({ ...form, parentId })}
              emptyLabel="— Không có (danh mục cấp 1) —"
              exclude={form.id}
              className={inputCls}
            />
          </div>
          <div>
            <label className={labelCls}>Thứ tự</label>
            <input type="number" value={form.sortOrder} onChange={(e) => setForm({ ...form, sortOrder: e.target.value })} className={inputCls} />
          </div>
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <label className="mr-auto flex items-center gap-2 text-sm">
            <input type="checkbox" checked={form.isActive} onChange={(e) => setForm({ ...form, isActive: e.target.checked })} className="h-4 w-4 accent-navy" />
            Hiện trên web
          </label>
          {(form.id || form.parentId !== "" || form.name) && (
            <button type="button" className={btnGhost} onClick={() => setForm(emptyForm)}>
              Huỷ
            </button>
          )}
          <button disabled={saving} className={btnPrimary}>
            {saving ? "Đang lưu..." : form.id ? "💾 Lưu" : "+ Thêm"}
          </button>
        </div>
      </form>

      {/* Bộ lọc */}
      <SearchBar placeholder="Tìm theo tên..." onSearch={(keyword) => changeFilters({ keyword })}>
        <select value={filters.status} onChange={(e) => changeFilters({ status: e.target.value })} className={`${inputCls} md:max-w-[160px]`}>
          <option value="">Mọi trạng thái</option>
          <option value="active">Đang hiện</option>
          <option value="hidden">Đang ẩn</option>
        </select>
      </SearchBar>
      {!isFiltering && parentIds.length > 0 && (
        <div className="mb-2 flex gap-3 text-sm">
          <button className="text-navy hover:underline" onClick={() => setCollapsed([])}>Mở hết</button>
          <button className="text-navy hover:underline" onClick={() => setCollapsed(parentIds)}>Thu gọn hết</button>
        </div>
      )}

      {/* Cây danh mục */}
      <div className="overflow-x-auto rounded-lg border bg-white">
        <table className="w-full min-w-[820px] text-sm">
          <thead className="bg-gray-50 text-left text-gray-600">
            <tr>
              <th className="p-2">Tên danh mục</th>
              <th className="p-2 text-center" title="Số mục của riêng danh mục (cộng cả danh mục con)">Số {info.itemLabel}</th>
              <th className="p-2 text-center">Thứ tự</th>
              <th className="p-2" />
            </tr>
          </thead>
          <tbody>
            {pageRows.map((c) => {
              const open = !collapsed.includes(c.id);
              // Danh mục con: ghi tên danh mục cha phía trên (thay cho thụt lề), các dòng thẳng hàng nhau
              const parentPath = pathOf(rows, c.id).slice(0, -1).map((p) => p.name).join(" › ");
              return (
                <tr key={c.id} className={`border-t hover:bg-gray-50 ${form.id === c.id ? "bg-amber-50" : ""}`}>
                  <td className="p-2">
                    <div className="flex items-center gap-1">
                      {!isFiltering && hasChildren(c.id) ? (
                        <button
                          className="flex h-6 w-6 items-center justify-center rounded text-gray-500 hover:bg-gray-200"
                          onClick={() => setCollapsed(open ? [...collapsed, c.id] : collapsed.filter((x) => x !== c.id))}
                          title={open ? "Thu gọn" : "Mở ra"}
                        >
                          {open ? "▾" : "▸"}
                        </button>
                      ) : (
                        <span className="w-6" />
                      )}
                      <div>
                        {parentPath && <p className="text-xs text-gray-400">{parentPath} ›</p>}
                        <span className="font-medium text-gray-900">{c.name}</span>
                        {!c.isActive && <span className="ml-2 rounded-full bg-gray-200 px-2 py-0.5 text-xs text-gray-600">Đang ẩn</span>}
                      </div>
                    </div>
                  </td>
                  <td className="p-2 text-center">
                    {c.postCount}
                    {c.total !== c.postCount && <span className="text-xs text-gray-400"> ({c.total})</span>}
                  </td>
                  <td className="p-2 text-center">{c.sortOrder}</td>
                  <td className="whitespace-nowrap p-2 text-right">
                    {info.url && c.isActive && (
                      <a href={info.url(c.slug)} target="_blank" rel="noreferrer" className="mr-2 text-navy underline">Xem</a>
                    )}
                    <button className={btnGhost} title="Thêm danh mục con" onClick={() => focusForm({ ...emptyForm, parentId: String(c.id) })}>+ Con</button>{" "}
                    <button
                      className={btnGhost}
                      onClick={() => focusForm({ id: c.id, name: c.name, slug: c.slug, parentId: c.parentId == null ? "" : String(c.parentId), sortOrder: c.sortOrder, isActive: c.isActive })}
                    >
                      Sửa
                    </button>{" "}
                    <button className={btnGhost} onClick={() => toggleActive(c)}>{c.isActive ? "Ẩn" : "Hiện"}</button>{" "}
                    <button className={btnDanger} onClick={() => remove(c)}>Xoá</button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        {loading && !categories && <p className="p-4 text-gray-500">Đang tải...</p>}
        {categories && visible.length === 0 && (
          <p className="p-4 text-gray-500">{isFiltering ? "Không có danh mục nào khớp bộ lọc." : `Chưa có danh mục ${info.itemLabel} nào. Thêm ở form phía trên.`}</p>
        )}
      </div>
      {categories && (
        <ListFooter
          total={visible.length}
          unit="danh mục"
          page={currentPage}
          pageSize={pageSize}
          setPage={setPage}
          setPageSize={(size) => {
            setPageSize(size);
            setPage(1);
          }}
        />
      )}
    </div>
  );
}
