import { Suspense, lazy, useEffect, useRef, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import api from "../../api/client";
import useFetch from "../../hooks/useFetch";
import PageHeader from "../../components/admin/PageHeader";
import Notice from "../../components/admin/Notice";
import MediaField from "../../components/admin/media/MediaField";
// Trình soạn thảo khá nặng -> chỉ tải khi mở trang sửa, không làm chậm trang web của khách
const RichEditor = lazy(() => import("../../components/admin/RichEditor"));
import CategorySelect from "../../components/admin/CategorySelect";
import useEditorGuard from "../../hooks/useEditorGuard";
import { btnGhost, btnPrimary, cardCls, inputCls, labelCls } from "../../utils/adminStyles";

// Phần thêm của trang chi tiết bài: tác giả, ý chính, thông tin sự kiện, ảnh hoạt động (để trống = web ẩn khối đó)
const EXTRA = ["authorId", "keyPoints", "eventTime", "eventPlace", "eventWho", "eventCount", "gallery"];
const emptyPost = { title: "", slug: "", summary: "", content: "", categoryId: "", isPublished: true, thumbnail: null, ...Object.fromEntries(EXTRA.map((k) => [k, ""])) };
const EVENT_FIELDS = [
  ["eventTime", "Thời gian", "Chủ nhật 16/08/2026, 8h30"],
  ["eventPlace", "Địa điểm", "Hội trường trung tâm"],
  ["eventWho", "Đối tượng", "Học sinh lớp 4 - 9"],
  ["eventCount", "Quy mô", "32 thí sinh"],
];

// Ảnh hoạt động: lưới ảnh chọn từ Thư viện (lưu dạng mỗi dòng 1 đường dẫn)
function GalleryField({ value, onChange }) {
  const list = value ? value.split("\n").filter(Boolean) : [];
  const save = (next) => onChange(next.filter(Boolean).join("\n"));
  return (
    <div>
      <div className="grid grid-cols-2 gap-2">
        {list.map((url, i) => (
          <div key={i} className="relative">
            <MediaField value={url} onChange={(u) => save(list.map((x, j) => (j === i ? u : x)))} folder="Hoạt động" className="h-20 w-full" />
            <button type="button" onClick={() => save(list.filter((_, j) => j !== i))} className="absolute top-1 right-1 rounded bg-white/90 px-1.5 text-xs text-red-600 shadow" title="Bỏ ảnh này">✕</button>
          </div>
        ))}
      </div>
      {list.length < 12 && (
        <AddGalleryImage onAdd={(u) => save([...list, u])} />
      )}
    </div>
  );
}

// Ô trống để chọn thêm 1 ảnh: chọn xong thì thêm vào lưới
function AddGalleryImage({ onAdd }) {
  const [key, setKey] = useState(0);
  return (
    <div className="mt-2">
      <MediaField key={key} value="" onChange={(u) => { if (u) { onAdd(u); setKey((k) => k + 1); } }} folder="Hoạt động" className="h-16 w-full" />
    </div>
  );
}

export default function AdminPostEdit() {
  const { id } = useParams(); // không có id = viết bài mới
  const navigate = useNavigate();
  const isNew = !id;
  const { data: post, error: loadError } = useFetch(isNew ? null : `/api/posts/admin/${id}`);
  const { data: categories } = useFetch("/api/categories/admin?module=post");
  const { data: teachers } = useFetch("/api/teachers/all?pageSize=100"); // chọn tác giả
  const [form, setForm] = useState(emptyPost);
  const [notice, setNotice] = useState(null);
  const [saving, setSaving] = useState(false);
  const [savedForm, setSavedForm] = useState(null); // bản đã lưu, để biết còn thay đổi chưa lưu không
  const formRef = useRef(null);
  const dirty = (savedForm !== null && JSON.stringify(form) !== savedForm);
  useEditorGuard(formRef, dirty);

  useEffect(() => {
    if (post) {
      const f = { ...post, categoryId: String(post.categoryId), summary: post.summary ?? "", content: post.content ?? "", ...Object.fromEntries(EXTRA.map((k) => [k, post[k] == null ? "" : String(post[k])])) };
      setForm(f);
      setSavedForm(JSON.stringify(f));
    }
  }, [post]);

  // Bài mới: chọn sẵn danh mục đầu tiên
  useEffect(() => {
    if (isNew && categories?.length) setForm((f) => (f.categoryId ? f : { ...f, categoryId: String((categories.find((c) => c.isActive) ?? categories[0]).id) }));
  }, [isNew, categories]);

  const set = (field) => (e) => setForm({ ...form, [field]: e.target.type === "checkbox" ? e.target.checked : e.target.value });

  const save = async (e) => {
    e.preventDefault();
    setSaving(true);
    setNotice(null);
    const body = new FormData();
    body.append("title", form.title);
    body.append("slug", form.slug || "");
    body.append("summary", form.summary);
    body.append("content", form.content);
    body.append("categoryId", form.categoryId);
    body.append("isPublished", form.isPublished);
    body.append("thumbnailUrl", form.thumbnail ?? ""); // ảnh chọn từ Thư viện, "" = không có ảnh
    EXTRA.forEach((k) => form[k] !== "" && body.append(k, form[k]));

    try {
      if (isNew) {
        const created = await api.post("/api/posts", body);
        navigate(`/admin/posts/${created.id}`, { replace: true });
      } else {
        const updated = await api.put(`/api/posts/${id}`, body);
        const next = { ...form, slug: updated.slug, thumbnail: updated.thumbnail ?? form.thumbnail };
        setForm(next);
        setSavedForm(JSON.stringify(next));
      }
      setNotice({ type: "ok", text: "Đã lưu bài viết" });
    } catch (err) {
      setNotice({ type: "error", text: err.message });
    } finally {
      setSaving(false);
    }
  };

  if (loadError) return <p className="text-red-600">Không tải được bài viết: {loadError.message}</p>;
  if (!isNew && !post) return <p className="text-gray-500">Đang tải...</p>;

  return (
    <form ref={formRef} onSubmit={save}>
      <PageHeader sticky title={isNew ? "Viết bài mới" : "Sửa bài viết"}>
        <Link to="/admin/posts" className={btnGhost}>← Danh sách</Link>
        {!isNew && form.isPublished && (
          <a href={`/bai-viet/${form.slug}`} target="_blank" rel="noreferrer" className={btnGhost}>Xem trên web</a>
        )}
        {dirty && <span className="text-xs font-medium text-amber-600">● Chưa lưu</span>}
        <button disabled={saving} className={btnPrimary} title="Phím tắt: Ctrl + S">{saving ? "Đang lưu..." : "💾 Lưu bài"}</button>
      </PageHeader>
      <Notice notice={notice} onClose={() => setNotice(null)} />

      <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
        {/* Cột chính */}
        <div className={`${cardCls} space-y-5`}>
          <div>
            <label className={labelCls}>Tiêu đề *</label>
            <input value={form.title} onChange={set("title")} className={`${inputCls} text-base font-semibold`} required />
          </div>
          <div>
            <label className={labelCls}>Đường dẫn</label>
            <input value={form.slug} onChange={set("slug")} className={`${inputCls} font-mono`} />
          </div>
          <div>
            <label className={labelCls}>Tóm tắt</label>
            <textarea rows="3" value={form.summary} onChange={set("summary")} className={inputCls} />
          </div>

          <div>
            <label className={labelCls}>Ý chính <span className="font-normal text-gray-400">(hiện thành khung "Ý chính" đầu bài, mỗi dòng 1 ý, tối đa 8)</span></label>
            <textarea rows="3" value={form.keyPoints} onChange={set("keyPoints")} className={inputCls} />
          </div>

          <Suspense fallback={<div className="h-[560px] animate-pulse rounded-md border bg-gray-50" />}>
            <RichEditor
            value={form.content}
            onChange={(content) => setForm((f) => ({ ...f, content }))}
            folder="Bài viết"
            label="Nội dung"
          />
          </Suspense>
        </div>

        {/* Cột phụ */}
        <div className="space-y-6">
          <div className={`${cardCls} space-y-4`}>
            <div>
              <label className={labelCls}>Danh mục *</label>
              <CategorySelect
                categories={categories ?? []}
                value={form.categoryId}
                onChange={(categoryId) => setForm({ ...form, categoryId })}
                emptyLabel="-- Chọn --"
                className={inputCls}
                required
              />
              <Link to="/admin/categories" className="mt-1 inline-block text-xs text-navy hover:underline">+ Quản lý danh mục</Link>
            </div>
            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" checked={form.isPublished} onChange={set("isPublished")} className="h-4 w-4 accent-navy" />
              Đăng lên web (bỏ tick = lưu nháp)
            </label>
          </div>

          <div className={cardCls}>
            <label className={labelCls}>Tác giả</label>
            <select value={form.authorId} onChange={set("authorId")} className={inputCls}>
              <option value="">-- Không ghi tác giả --</option>
              {teachers?.items.map((t) => <option key={t.id} value={t.id}>{t.name}{t.isActive ? "" : " (đang ẩn)"}</option>)}
            </select>
            <p className="mt-1 text-xs text-gray-500">Chọn từ danh sách Giáo viên. Web hiện ảnh, tên và link tới hồ sơ.</p>
          </div>

          <div className={`${cardCls} space-y-3`}>
            <p className={labelCls}>Thông tin sự kiện <span className="font-normal text-gray-400">(bài hoạt động; để trống = ẩn)</span></p>
            {EVENT_FIELDS.map(([k, label, ph]) => (
              <div key={k}>
                <label className="text-xs text-gray-500">{label}</label>
                <input value={form[k]} onChange={set(k)} className={inputCls} placeholder={ph} />
              </div>
            ))}
          </div>

          <div className={cardCls}>
            <label className={labelCls}>Ảnh hoạt động <span className="font-normal text-gray-400">(tối đa 12)</span></label>
            <GalleryField value={form.gallery} onChange={(gallery) => setForm((f) => ({ ...f, gallery }))} />
          </div>

          <div className={cardCls}>
            <label className={labelCls}>Ảnh đại diện</label>
            <MediaField value={form.thumbnail ?? ""} onChange={(thumbnail) => setForm((f) => ({ ...f, thumbnail }))} folder="Bài viết" className="h-32 w-full" />
          </div>
        </div>
      </div>
    </form>
  );
}
