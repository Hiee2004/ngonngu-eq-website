import { Suspense, lazy, useEffect, useRef, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import api from "../../api/client";
import useFetch from "../../hooks/useFetch";
import useEditorGuard from "../../hooks/useEditorGuard";
import PageHeader from "../../components/admin/PageHeader";
import Notice from "../../components/admin/Notice";
import MediaField from "../../components/admin/media/MediaField";
import { clearCourseCache } from "../../hooks/useCourses";
// Trình soạn thảo khá nặng -> chỉ tải khi mở trang sửa, không làm chậm trang web của khách
const RichEditor = lazy(() => import("../../components/admin/RichEditor"));
import CategorySelect from "../../components/admin/CategorySelect";
import { catalogUrl } from "../../data/catalogModules";
import { btnGhost, btnPrimary, cardCls, inputCls, labelCls } from "../../utils/adminStyles";

// Thêm / sửa Khoá học hoặc Luyện thi. config lấy từ data/catalogModules.js
export default function AdminCatalogEdit({ config }) {
  const { id } = useParams(); // không có id = thêm mới
  const navigate = useNavigate();
  const isNew = !id;

  const empty = {
    title: "", slug: "", summary: "", content: "", categoryId: "", sortOrder: 0, isActive: true, isFeatured: false, thumbnail: null,
    ...Object.fromEntries(config.fields.map((f) => [f.name, f.default ?? ""])),
  };

  const { data: item, error: loadError } = useFetch(isNew ? null : `${config.api}/admin/${id}`);
  const { data: categories } = useFetch(`/api/categories/admin?module=${config.module}`);
  const [form, setForm] = useState(empty);
  const [notice, setNotice] = useState(null);
  const [saving, setSaving] = useState(false);
  const [savedForm, setSavedForm] = useState(isNew ? JSON.stringify(empty) : null);
  const formRef = useRef(null);
  const dirty = (savedForm !== null && JSON.stringify(form) !== savedForm);
  useEditorGuard(formRef, dirty);

  useEffect(() => {
    if (!item) return;
    // null từ API -> "" cho ô nhập
    const f = Object.fromEntries(Object.keys(empty).map((k) => [k, item[k] ?? (k === "thumbnail" ? null : "")]));
    f.categoryId = item.categoryId == null ? "" : String(item.categoryId);
    setForm(f);
    setSavedForm(JSON.stringify(f));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [item]);

  const set = (field) => (e) => setForm({ ...form, [field]: e.target.type === "checkbox" ? e.target.checked : e.target.value });

  const save = async (e) => {
    e.preventDefault();
    setSaving(true);
    setNotice(null);
    const body = new FormData();
    ["title", "slug", "summary", "content", "sortOrder", "isActive", "isFeatured"].forEach((k) => body.append(k, form[k] ?? ""));
    if (form.categoryId) body.append("categoryId", form.categoryId);
    config.fields.forEach((f) => form[f.name] !== "" && form[f.name] != null && body.append(f.name, form[f.name]));
    body.append("thumbnailUrl", form.thumbnail ?? ""); // ảnh chọn từ Thư viện, "" = không có ảnh

    try {
      if (isNew) {
        const created = await api.post(config.api, body);
        clearCourseCache(); // web tải lại danh sách khoá học mới
        setSavedForm(JSON.stringify(form)); // tránh hỏi "chưa lưu" khi chuyển trang
        setNotice({ type: "ok", text: `Đã thêm ${config.item}` });
        navigate(`${config.admin}/${created.id}`, { replace: true });
      } else {
        const updated = await api.put(`${config.api}/${id}`, body);
        clearCourseCache();
        const next = { ...form, slug: updated.slug, thumbnail: updated.thumbnail ?? form.thumbnail };
        setForm(next);
        setSavedForm(JSON.stringify(next));
        setNotice({ type: "ok", text: "Đã lưu" });
      }
    } catch (err) {
      setNotice({ type: "error", text: err.message });
    } finally {
      setSaving(false);
    }
  };

  if (loadError) return <p className="text-red-600">Không tải được dữ liệu: {loadError.message}</p>;
  if (!isNew && !item) return <p className="text-gray-500">Đang tải...</p>;

  return (
    <form ref={formRef} onSubmit={save}>
      <PageHeader sticky title={isNew ? `Thêm ${config.item}` : `Sửa ${config.item}`}>
        <Link to={config.admin} className={btnGhost}>← Danh sách</Link>
        {!isNew && form.isActive && (
          <a href={catalogUrl(config, form)} target="_blank" rel="noreferrer" className={btnGhost}>Xem trên web</a>
        )}
        {dirty && <span className="text-xs font-medium text-amber-600">● Chưa lưu</span>}
        <button disabled={saving} className={btnPrimary} title="Phím tắt: Ctrl + S">{saving ? "Đang lưu..." : "💾 Lưu"}</button>
      </PageHeader>
      <Notice notice={notice} onClose={() => setNotice(null)} />

      <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
        {/* Cột chính */}
        <div className={`${cardCls} space-y-5`}>
          <div>
            <label className={labelCls}>Tên {config.item} *</label>
            <input value={form.title} onChange={set("title")} maxLength={200} className={`${inputCls} text-base font-semibold`} required autoFocus={isNew} />
          </div>
          <div>
            <label className={labelCls}>Đường dẫn</label>
            <div className="flex items-center gap-1">
              <input value={form.slug} onChange={set("slug")} className={`${inputCls} font-mono`} />
            </div>
          </div>
          <div>
            <label className={labelCls}>Mô tả ngắn</label>
            <textarea rows="3" value={form.summary} onChange={set("summary")} className={inputCls} />
          </div>
          <Suspense fallback={<div className="h-[560px] animate-pulse rounded-md border bg-gray-50" />}>
            <RichEditor
            value={form.content}
            onChange={(content) => setForm((f) => ({ ...f, content }))}
            folder={config.label}
            label="Nội dung chi tiết"
          />
          </Suspense>
        </div>

        {/* Cột phụ */}
        <div className="space-y-6">
          <div className={`${cardCls} space-y-4`}>
            <div>
              <label className={labelCls}>Danh mục</label>
              <CategorySelect
                categories={categories ?? []}
                value={form.categoryId}
                onChange={(categoryId) => setForm({ ...form, categoryId })}
                emptyLabel="— Chưa phân loại —"
                className={inputCls}
              />
              <Link to={`/admin/categories?module=${config.module}`} className="mt-1 inline-block text-xs text-navy hover:underline">
                + Quản lý danh mục {config.item}
              </Link>
            </div>
            {config.fields.map((f) => (
              <div key={f.name}>
                <label className={labelCls}>{f.label}</label>
                {f.type === "select" ? (
                  <select value={form[f.name]} onChange={set(f.name)} className={inputCls}>
                    {f.options.map((o) => <option key={o} value={o}>{o || "— Không chọn —"}</option>)}
                  </select>
                ) : f.type === "textarea" ? (
                  <textarea rows="3" value={form[f.name]} onChange={set(f.name)} className={inputCls} />
                ) : (
                  <input type={f.type} placeholder={f.placeholder} min={f.type === "number" ? 0 : undefined} value={form[f.name]} onChange={set(f.name)} className={inputCls} />
                )}
              </div>
            ))}
            <div>
              <label className={labelCls}>Thứ tự</label>
              <input type="number" value={form.sortOrder} onChange={set("sortOrder")} className={inputCls} />
            </div>
            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" checked={form.isActive} onChange={set("isActive")} className="h-4 w-4 accent-navy" />
              Hiện trên web
            </label>
            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" checked={form.isFeatured} onChange={set("isFeatured")} className="h-4 w-4 accent-navy" />
              ★ Nổi bật
            </label>
          </div>

          <div className={cardCls}>
            <label className={labelCls}>Ảnh đại diện</label>
            <MediaField value={form.thumbnail ?? ""} onChange={(thumbnail) => setForm((f) => ({ ...f, thumbnail }))} folder={config.label} className="h-40 w-full" />
          </div>
        </div>
      </div>
    </form>
  );
}
