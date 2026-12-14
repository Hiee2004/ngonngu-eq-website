import { useEffect, useState } from "react";
import api, { fileUrl } from "../../api/client";
import PageHeader from "../../components/admin/PageHeader";
import MediaField from "../../components/admin/media/MediaField";
import VideoPlayer from "../../components/ui/VideoPlayer";
import { toast } from "../../utils/toast";
import { btnDanger, btnGhost, btnPrimary, cardCls, inputCls, labelCls } from "../../utils/adminStyles";
import { clearVideoCache } from "../../hooks/useVideos";

// Video bài giảng: hiện ở trang Góc học tập (carousel "Chia sẻ kiến thức").
// Video "nổi bật" hiện thêm ở khối Góc học tập trên trang chủ (chỉ 1 video).
const empty = { title: "Video bài giảng", summary: "", description: "", posterUrl: "", videoUrl: "", linkUrl: "", sortOrder: 0, isActive: true, isFeatured: false };
const toForm = (v) => ({ ...empty, ...Object.fromEntries(Object.entries(v).map(([k, x]) => [k, x ?? ""])) });

function VideoForm({ initial, onSaved, onCancel }) {
  const [form, setForm] = useState(initial);
  const [busy, setBusy] = useState(false);
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.type === "checkbox" ? e.target.checked : k === "sortOrder" ? Number(e.target.value) : e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    try {
      const body = { ...form, description: form.description || null, linkUrl: form.linkUrl || null };
      if (form.id) await api.put(`/api/videos/${form.id}`, body);
      else await api.post("/api/videos", body);
      toast(form.id ? "Đã lưu video" : "Đã thêm video");
      onSaved();
    } catch (err) {
      toast(err.message, "error");
    } finally {
      setBusy(false);
    }
  };

  return (
    <form onSubmit={submit} className={`${cardCls} mb-6 grid gap-5 lg:grid-cols-[1fr_320px]`}>
      <div className="space-y-4">
        <h2 className="font-semibold text-navy">{form.id ? "Sửa video" : "Thêm video"}</h2>
        <div>
          <label className={labelCls}>Tên video *</label>
          <input className={inputCls} value={form.title} onChange={set("title")} maxLength={150} required />
        </div>
        <div>
          <label className={labelCls}>Mô tả ngắn * <span className="font-normal text-gray-400">(1 dòng dưới tên)</span></label>
          <input className={inputCls} value={form.summary} onChange={set("summary")} maxLength={200} required placeholder="Tự tin giao tiếp - Thấu hiểu bản thân - ..." />
        </div>
        <div>
          <label className={labelCls}>Link video *</label>
          <input className={`${inputCls} font-mono text-xs`} value={form.videoUrl} onChange={set("videoUrl")} maxLength={500} required placeholder="https://www.youtube.com/watch?v=... hoặc https://.../video.mp4" />
          <p className="mt-1 text-xs text-gray-500">Nên đăng video lên YouTube rồi dán link vào đây (web không lưu file video nặng).</p>
        </div>
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" checked={form.isFeatured} onChange={set("isFeatured")} /> Video nổi bật ở trang chủ (chỉ 1 video, chọn video này sẽ bỏ chọn video cũ)
        </label>
        {form.isFeatured && (
          <div className="space-y-4 rounded-md bg-ice/60 p-3">
            <div>
              <label className={labelCls}>Đoạn giới thiệu <span className="font-normal text-gray-400">(hiện dưới video ở trang chủ)</span></label>
              <textarea rows={3} className={inputCls} value={form.description} onChange={set("description")} maxLength={600} />
            </div>
            <div>
              <label className={labelCls}>Trang "Xem chi tiết"</label>
              <input className={`${inputCls} font-mono text-xs`} value={form.linkUrl} onChange={set("linkUrl")} maxLength={300} placeholder="/bai-viet/ten-bai-viet" />
            </div>
          </div>
        )}
        <div className="flex flex-wrap items-center gap-4">
          <label className="flex items-center gap-2 text-sm">
            Thứ tự <input type="number" className={`${inputCls} w-20`} value={form.sortOrder} onChange={set("sortOrder")} />
          </label>
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked={form.isActive} onChange={set("isActive")} /> Hiện trên web
          </label>
        </div>
        <div className="flex gap-2">
          <button className={btnPrimary} disabled={busy}>{busy ? "Đang lưu..." : "Lưu"}</button>
          <button type="button" className={btnGhost} onClick={onCancel}>Huỷ</button>
        </div>
      </div>
      <div className="space-y-3">
        <label className={labelCls}>Ảnh bìa * <span className="font-normal text-gray-400">(tỉ lệ 16:9)</span></label>
        <MediaField value={form.posterUrl} onChange={(posterUrl) => setForm((f) => ({ ...f, posterUrl }))} folder="Video" className="aspect-video w-full" />
        {form.posterUrl && form.videoUrl && (
          <>
            <p className="text-sm font-medium text-gray-700">Xem thử</p>
            <VideoPlayer key={form.videoUrl} videoUrl={form.videoUrl} poster={fileUrl(form.posterUrl)} title={form.title} />
          </>
        )}
      </div>
    </form>
  );
}

export default function AdminVideos() {
  const [list, setList] = useState(null);
  const [editing, setEditing] = useState(null); // null = đóng form, {} = thêm mới, video = sửa

  const load = () => api.get("/api/videos/all").then(setList).catch((e) => toast(e.message, "error"));
  useEffect(() => {
    load();
  }, []);

  const saved = () => {
    setEditing(null);
    clearVideoCache();
    load();
  };
  const remove = async (v) => {
    if (!window.confirm(`Xoá video "${v.title}: ${v.summary}"?`)) return;
    try {
      await api.del(`/api/videos/${v.id}`);
      toast("Đã xoá video");
      saved();
    } catch (e) {
      toast(e.message, "error");
    }
  };

  return (
    <div>
      <PageHeader title="Video bài giảng" description="Hiện ở trang Góc học tập. Video nổi bật hiện thêm ở trang chủ.">
        {!editing && <button type="button" className={btnPrimary} onClick={() => setEditing(empty)}>+ Thêm video</button>}
      </PageHeader>

      {editing && <VideoForm key={editing.id ?? "new"} initial={toForm(editing)} onSaved={saved} onCancel={() => setEditing(null)} />}

      {!list ? (
        <p className="text-gray-500">Đang tải...</p>
      ) : list.length === 0 ? (
        <p className="text-gray-500">Chưa có video nào.</p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {list.map((v) => (
            <div key={v.id} className={`${cardCls} flex flex-col gap-3 !p-3 ${v.isActive ? "" : "opacity-60"}`}>
              <img src={fileUrl(v.posterUrl)} alt="" className="aspect-video w-full rounded object-cover" />
              <div className="flex flex-wrap gap-1 text-xs">
                {v.isFeatured && <span className="rounded bg-sun/30 px-2 py-0.5 text-navy">Nổi bật trang chủ</span>}
                {!v.isActive && <span className="rounded bg-gray-200 px-2 py-0.5">Đang ẩn</span>}
                <span className="rounded bg-gray-100 px-2 py-0.5 text-gray-500">Thứ tự {v.sortOrder}</span>
              </div>
              <div>
                <p className="font-semibold text-navy">{v.title}</p>
                <p className="text-sm text-gray-600">{v.summary}</p>
                <p className="mt-1 truncate font-mono text-xs text-gray-400" title={v.videoUrl}>{v.videoUrl}</p>
              </div>
              <div className="mt-auto flex gap-2">
                <button type="button" className={`${btnGhost} flex-1`} onClick={() => { setEditing(v); window.scrollTo({ top: 0, behavior: "smooth" }); }}>Sửa</button>
                <button type="button" className={btnDanger} onClick={() => remove(v)}>Xoá</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
