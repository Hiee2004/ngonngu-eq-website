import { useState } from "react";
import { fileUrl } from "../../../api/client";
import MediaPickerModal from "./MediaPickerModal";

// Ô ảnh nhỏ gọn (dùng trong bảng Slide, Đối tác...): bấm để chọn ảnh từ Thư viện.
// current = ảnh đang lưu, value = ảnh vừa chọn (chưa lưu), onChange(url)
export default function MediaImageInput({ current, value, onChange, label = "Chọn ảnh", folder, className = "h-24 w-40" }) {
  const [open, setOpen] = useState(false);
  const src = fileUrl(value || current);
  return (
    <div className="flex flex-wrap items-center gap-3">
      <button
        type="button"
        onClick={() => setOpen(true)}
        title="Bấm để chọn ảnh từ Thư viện"
        className={`relative flex shrink-0 items-center justify-center overflow-hidden rounded-md border border-dashed bg-gray-50 hover:border-navy ${value ? "border-navy ring-2 ring-navy/30" : "border-gray-300"} ${className}`}
      >
        {src ? <img src={src} alt="" className="max-h-full max-w-full object-contain" /> : <span className="text-xs text-gray-400">Chưa có ảnh</span>}
      </button>
      <button type="button" onClick={() => setOpen(true)} className="rounded-md border border-gray-300 bg-white px-3 py-2 text-sm hover:bg-gray-50">
        {label}
      </button>
      {value && <span className="text-xs font-medium text-navy">● Ảnh mới, bấm Lưu</span>}
      <MediaPickerModal open={open} onClose={() => setOpen(false)} kind="image" folder={folder} title="Chọn ảnh từ Thư viện" pickLabel="Dùng ảnh này" onPick={(item) => onChange(item.url)} />
    </div>
  );
}
