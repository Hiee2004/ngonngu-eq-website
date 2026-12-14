import { useState } from "react";
import api from "../../api/client";
import useAdminList from "../../hooks/useAdminList";
import PageHeader from "../../components/admin/PageHeader";
import Notice from "../../components/admin/Notice";
import SearchBar from "../../components/admin/SearchBar";
import ListFooter from "../../components/admin/ListFooter";
import MediaImageInput from "../../components/admin/media/MediaImageInput";
import { slidePositions } from "../../data/slidePositions";
import { btnDanger, btnGhost, btnPrimary, cardCls, inputCls, labelCls } from "../../utils/adminStyles";

const emptySlide = { title: "", subtitle: "", buttonText: "", linkUrl: "", position: "hero", sortOrder: 0, isActive: true };

// Gộp dữ liệu thành FormData để gửi kèm ảnh
function toFormData(values, image) {
  const body = new FormData();
  body.append("title", values.title || "");
  body.append("linkUrl", values.linkUrl || "");
  body.append("subtitle", values.subtitle || "");
  body.append("buttonText", values.buttonText || "");
  body.append("position", values.position);
  body.append("sortOrder", values.sortOrder);
  body.append("isActive", values.isActive);
  if (image) body.append("imageUrl", image); // ảnh chọn từ Thư viện
  return body;
}

function SlideRow({ slide, onDone, onError }) {
  const [value, setValue] = useState({ ...slide, title: slide.title ?? "", subtitle: slide.subtitle ?? "", buttonText: slide.buttonText ?? "", linkUrl: slide.linkUrl ?? "" });
  const [image, setImage] = useState(null);
  const [busy, setBusy] = useState(false);

  const run = async (action, message) => {
    setBusy(true);
    try {
      await action();
      onDone(message);
    } catch (err) {
      onError(err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <tr className="border-t align-top">
      <td className="p-2">
        <MediaImageInput current={slide.imageUrl} value={image} onChange={setImage} folder="Slide & banner" label="Đổi" className="h-16 w-28" />
      </td>
      <td className="space-y-1 p-2">
        <input value={value.title} onChange={(e) => setValue({ ...value, title: e.target.value })} className={inputCls} placeholder="Tiêu đề" />
        <input value={value.linkUrl} onChange={(e) => setValue({ ...value, linkUrl: e.target.value })} className={inputCls} placeholder="Link khi bấm vào ảnh" />
        <input value={value.subtitle} onChange={(e) => setValue({ ...value, subtitle: e.target.value })} className={inputCls} placeholder="Mô tả" maxLength={300} />
        <input value={value.buttonText} onChange={(e) => setValue({ ...value, buttonText: e.target.value })} className={inputCls} placeholder="Chữ trên nút" maxLength={50} />
      </td>
      <td className="p-2">
        <select value={value.position} onChange={(e) => setValue({ ...value, position: e.target.value })} className={inputCls}>
          {slidePositions.map((p) => (
            <option key={p.value} value={p.value}>{p.label}</option>
          ))}
        </select>
      </td>
      <td className="p-2">
        <input type="number" value={value.sortOrder} onChange={(e) => setValue({ ...value, sortOrder: Number(e.target.value) })} className={`${inputCls} w-20`} />
      </td>
      <td className="p-2 text-center">
        <input type="checkbox" checked={value.isActive} onChange={(e) => setValue({ ...value, isActive: e.target.checked })} className="mt-2 h-4 w-4 accent-navy" />
      </td>
      <td className="whitespace-nowrap p-2 text-right">
        <button disabled={busy} className={btnGhost} onClick={() => run(() => api.put(`/api/slides/${slide.id}`, toFormData(value, image)), "Đã lưu slide")}>
          Lưu
        </button>{" "}
        <button
          disabled={busy}
          className={btnDanger}
          onClick={() => window.confirm("Xoá slide này? Ảnh sẽ bị xoá khỏi máy chủ.") && run(() => api.del(`/api/slides/${slide.id}`), "Đã xoá slide")}
        >
          Xoá
        </button>
      </td>
    </tr>
  );
}

export default function AdminSlides() {
  const list = useAdminList("/api/slides/all", { keyword: "", position: "" });
  const [newSlide, setNewSlide] = useState(emptySlide);
  const [newImage, setNewImage] = useState(null);
  const [formKey, setFormKey] = useState(0); // đổi key để xoá ảnh xem trước sau khi thêm
  const [notice, setNotice] = useState(null);
  const [saving, setSaving] = useState(false);

  const done = (text) => {
    setNotice({ type: "ok", text });
    list.reload();
  };
  const fail = (text) => setNotice({ type: "error", text });

  const create = async (e) => {
    e.preventDefault();
    if (!newImage) return fail("Vui lòng chọn ảnh");
    setSaving(true);
    try {
      await api.post("/api/slides", toFormData(newSlide, newImage));
      setNewSlide(emptySlide);
      setNewImage(null);
      setFormKey((k) => k + 1);
      done("Đã thêm slide");
    } catch (err) {
      fail(err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div>
      <PageHeader title="Slide & banner" />
      <Notice notice={notice} onClose={() => setNotice(null)} />

      {/* Thêm mới */}
      <form key={formKey} onSubmit={create} className={`${cardCls} mb-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3`}>
        <div className="md:col-span-2 lg:col-span-3">
          <label className={labelCls}>Ảnh *</label>
          <MediaImageInput value={newImage} onChange={setNewImage} folder="Slide & banner" className="h-24 w-48" />
        </div>
        <div>
          <label className={labelCls}>Tiêu đề</label>
          <input value={newSlide.title} onChange={(e) => setNewSlide({ ...newSlide, title: e.target.value })} className={inputCls} />
        </div>
        <div>
          <label className={labelCls}>Link khi bấm</label>
          <input value={newSlide.linkUrl} onChange={(e) => setNewSlide({ ...newSlide, linkUrl: e.target.value })} className={inputCls} placeholder="https://..." />
        </div>
        <div>
          <label className={labelCls}>Mô tả</label>
          <input value={newSlide.subtitle} onChange={(e) => setNewSlide({ ...newSlide, subtitle: e.target.value })} className={inputCls} maxLength={300} />
        </div>
        <div>
          <label className={labelCls}>Chữ trên nút</label>
          <input value={newSlide.buttonText} onChange={(e) => setNewSlide({ ...newSlide, buttonText: e.target.value })} className={inputCls} maxLength={50} />
        </div>
        <div>
          <label className={labelCls}>Vị trí</label>
          <select value={newSlide.position} onChange={(e) => setNewSlide({ ...newSlide, position: e.target.value })} className={inputCls}>
            {slidePositions.map((p) => (
              <option key={p.value} value={p.value}>{p.label}</option>
            ))}
          </select>
        </div>
        <div>
          <label className={labelCls}>Thứ tự</label>
          <input type="number" value={newSlide.sortOrder} onChange={(e) => setNewSlide({ ...newSlide, sortOrder: Number(e.target.value) })} className={inputCls} />
        </div>
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" checked={newSlide.isActive} onChange={(e) => setNewSlide({ ...newSlide, isActive: e.target.checked })} className="h-4 w-4 accent-navy" />
          Hiện trên web
        </label>
        <div className="flex items-end">
          <button disabled={saving} className={btnPrimary}>{saving ? "Đang tải lên..." : "+ Thêm slide"}</button>
        </div>
      </form>

      {/* Danh sách */}
      <SearchBar placeholder="Tìm theo tiêu đề hoặc link..." onSearch={(keyword) => list.changeFilters({ keyword })}>
        <select value={list.filters.position} onChange={(e) => list.changeFilters({ position: e.target.value })} className={`${inputCls} md:max-w-xs`}>
          <option value="">Tất cả vị trí</option>
          {slidePositions.map((p) => (
            <option key={p.value} value={p.value}>{p.label}</option>
          ))}
        </select>
      </SearchBar>

      <div className="overflow-x-auto rounded-lg border bg-white">
        <table className="w-full min-w-[900px] text-sm">
          <thead className="bg-gray-50 text-left text-gray-600">
            <tr>
              <th className="p-2">Ảnh</th>
              <th className="p-2">Tiêu đề / Link</th>
              <th className="p-2">Vị trí</th>
              <th className="p-2">Thứ tự</th>
              <th className="p-2 text-center">Hiện</th>
              <th className="p-2" />
            </tr>
          </thead>
          <tbody>
            {list.data?.items.map((s) => (
              <SlideRow key={`${s.id}-${s.imageUrl}-${s.sortOrder}-${s.position}-${s.isActive}-${s.subtitle}-${s.buttonText}`} slide={s} onDone={done} onError={fail} />
            ))}
          </tbody>
        </table>
        {list.loading && !list.data && <p className="p-4 text-gray-500">Đang tải...</p>}
        {list.data?.items.length === 0 && <p className="p-4 text-gray-500">Chưa có slide nào.</p>}
      </div>
      <ListFooter list={list} />
    </div>
  );
}
