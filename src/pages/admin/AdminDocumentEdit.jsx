import { Suspense, lazy, useEffect, useRef, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import api from "../../api/client";
import useFetch from "../../hooks/useFetch";
import useEditorGuard from "../../hooks/useEditorGuard";
import PageHeader from "../../components/admin/PageHeader";
import Notice from "../../components/admin/Notice";
import MediaField from "../../components/admin/media/MediaField";
import MediaFileField from "../../components/admin/media/MediaFileField";
import { currentSchoolYear, docKindLabel as docKinds, docLevels } from "../../utils/docApi";
import { btnGhost, btnPrimary, cardCls, inputCls, labelCls } from "../../utils/adminStyles";
const RichEditor = lazy(() => import("../../components/admin/RichEditor"));

const empty = {
  kind: "doc", title: "", slug: "", summary: "", content: "", level: "Tiểu học", subject: "", grade: "", year: currentSchoolYear(),
  pages: "", duration: "", questions: "", fileUrl: "", thumbnail: "", showAnswer: true, sortOrder: 0, isActive: true,
};

// Thêm / sửa 1 tài liệu hoặc đề thi. File demo + ảnh bìa chọn (hoặc tải lên) ngay từ Thư viện.
export default function AdminDocumentEdit() {
  const { id } = useParams();
  const isNew = !id;
  const navigate = useNavigate();
  const { data: item, error: loadError } = useFetch(isNew ? null : `/api/documents/admin/${id}`);
  const [form, setForm] = useState(empty);
  const [savedForm, setSavedForm] = useState(isNew ? JSON.stringify(empty) : null);
  const [notice, setNotice] = useState(null);
  const [saving, setSaving] = useState(false);
  const formRef = useRef(null);
  const dirty = savedForm !== null && JSON.stringify(form) !== savedForm;
  useEditorGuard(formRef, dirty);

  useEffect(() => {
    if (!item) return;
    const f = Object.fromEntries(Object.keys(empty).map((k) => [k, item[k] ?? ""]));
    setForm(f);
    setSavedForm(JSON.stringify(f));
  }, [item]);

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.type === "checkbox" ? e.target.checked : e.target.value });
  const isExam = form.kind === "exam";
  const num = (v) => (v === "" || v == null ? null : Number(v));

  const save = async (e) => {
    e.preventDefault();
    setSaving(true);
    setNotice(null);
    const body = { ...form, pages: num(form.pages), questions: num(form.questions), sortOrder: Number(form.sortOrder) || 0 };
    try {
      if (isNew) {
        const created = await api.post("/api/documents", body);
        setSavedForm(JSON.stringify(form));
        navigate(`/admin/documents/${created.id}`, { replace: true });
      } else {
        const updated = await api.put(`/api/documents/${id}`, body);
        const next = { ...form, slug: updated.slug };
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
  const folder = isExam ? "Đề thi" : "Tài liệu";

  return (
    <form ref={formRef} onSubmit={save}>
      <PageHeader sticky title={isNew ? "Thêm tài liệu / đề thi" : `Sửa ${docKinds[form.kind].toLowerCase()}`}>
        <Link to="/admin/documents" className={btnGhost}>← Danh sách</Link>
        {!isNew && form.isActive && <a href={`/tai-lieu/${form.slug}`} target="_blank" rel="noreferrer" className={btnGhost}>Xem trên web</a>}
        {dirty && <span className="text-xs font-medium text-amber-600">● Chưa lưu</span>}
        <button disabled={saving} className={btnPrimary} title="Phím tắt: Ctrl + S">{saving ? "Đang lưu..." : "💾 Lưu"}</button>
      </PageHeader>
      <Notice notice={notice} onClose={() => setNotice(null)} />

      <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
        <div className={`${cardCls} space-y-5`}>
          <div className="flex gap-2">
            {Object.entries(docKinds).map(([k, v]) => (
              <button key={k} type="button" onClick={() => setForm({ ...form, kind: k })}
                className={`rounded-full px-4 py-1.5 text-sm font-medium ${form.kind === k ? (k === "exam" ? "bg-rose text-white" : "bg-leaf text-white") : "bg-gray-100 text-gray-600"}`}>
                {v}
              </button>
            ))}
          </div>
          <div>
            <label className={labelCls}>Tên {folder.toLowerCase()} *</label>
            <input value={form.title} onChange={set("title")} maxLength={300} className={`${inputCls} text-base font-semibold`} required autoFocus={isNew} />
          </div>
          <div>
            <label className={labelCls}>Đường dẫn (để trống = tự tạo từ tên)</label>
            <input value={form.slug} onChange={set("slug")} className={`${inputCls} font-mono`} />
          </div>
          <div>
            <label className={labelCls}>Mô tả ngắn</label>
            <textarea rows="3" maxLength={1000} value={form.summary} onChange={set("summary")} className={inputCls} />
          </div>
          <Suspense fallback={<div className="h-[560px] animate-pulse rounded-md border bg-gray-50" />}>
            <RichEditor value={form.content} onChange={(content) => setForm((f) => ({ ...f, content }))} folder={folder}
              label={isExam ? "Nội dung đề (xem trên web, kèm đáp án)" : "Nội dung xem trước (mục lục, trích đoạn)"} />
          </Suspense>
        </div>

        <div className="space-y-6">
          <div className={cardCls}>
            <label className={labelCls}>File demo để tải về</label>
            <MediaFileField value={form.fileUrl} onChange={(fileUrl) => setForm((f) => ({ ...f, fileUrl }))} folder={folder} />
            <p className="mt-2 text-xs text-gray-500">Chỉ nhận file PDF. Chưa có file: nút "Tải về bản PDF" trên web sẽ lưu nội dung trang thành PDF.</p>
          </div>

          <div className={`${cardCls} space-y-4`}>
            <div>
              <label className={labelCls}>Cấp học</label>
              <select value={form.level} onChange={set("level")} className={inputCls}>
                {docLevels.map((l) => <option key={l}>{l}</option>)}
              </select>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className={labelCls}>Môn *</label>
                <input value={form.subject} onChange={set("subject")} placeholder="Ngữ văn" list="doc-subjects" required className={inputCls} />
                <datalist id="doc-subjects">{["Tiếng Việt", "Ngữ văn", "Kỹ năng EQ", "Tiếng Anh"].map((s) => <option key={s} value={s} />)}</datalist>
              </div>
              <div>
                <label className={labelCls}>Lớp</label>
                <input value={form.grade} onChange={set("grade")} placeholder="Lớp 9" className={inputCls} />
              </div>
            </div>
            <div>
              <label className={labelCls}>Năm học</label>
              <input value={form.year} onChange={set("year")} placeholder="2026 - 2027" className={inputCls} />
            </div>
            {isExam ? (
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className={labelCls}>Thời gian</label>
                  <input value={form.duration} onChange={set("duration")} placeholder="120 phút" className={inputCls} />
                </div>
                <div>
                  <label className={labelCls}>Số câu</label>
                  <input type="number" min="0" value={form.questions} onChange={set("questions")} className={inputCls} />
                </div>
              </div>
            ) : (
              <div>
                <label className={labelCls}>Số trang</label>
                <input type="number" min="0" value={form.pages} onChange={set("pages")} className={inputCls} />
              </div>
            )}
            {isExam && (
              <label className="flex items-center gap-2 text-sm">
                <input type="checkbox" checked={form.showAnswer} onChange={set("showAnswer")} className="h-4 w-4 accent-navy" />
                Hiện đáp án trên web
              </label>
            )}
            <div>
              <label className={labelCls}>Thứ tự</label>
              <input type="number" value={form.sortOrder} onChange={set("sortOrder")} className={inputCls} />
            </div>
            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" checked={form.isActive} onChange={set("isActive")} className="h-4 w-4 accent-navy" />
              Hiện trên web
            </label>
          </div>

          <div className={cardCls}>
            <label className={labelCls}>Ảnh bìa</label>
            <MediaField value={form.thumbnail} onChange={(thumbnail) => setForm((f) => ({ ...f, thumbnail }))} folder={folder} className="h-40 w-full" />
          </div>
        </div>
      </div>
    </form>
  );
}
