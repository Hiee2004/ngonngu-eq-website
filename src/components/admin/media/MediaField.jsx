import { useState } from "react";
import { fileUrl } from "../../../api/client";
import { btnGhost } from "../../../utils/adminStyles";
import MediaPickerModal from "./MediaPickerModal";

// Ô chọn ảnh đại diện từ Thư viện. value = đường dẫn ảnh, onChange(url | "")
export default function MediaField({ value, onChange, folder, className = "h-32 w-full" }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="space-y-2">
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={`flex items-center justify-center overflow-hidden rounded-md border border-dashed border-gray-300 bg-gray-50 hover:border-navy ${className}`}
        title="Bấm để chọn ảnh"
      >
        {value ? <img src={fileUrl(value)} alt="" className="max-h-full max-w-full object-contain" /> : <span className="text-sm text-gray-400">+ Chọn ảnh</span>}
      </button>
      {value && (
        <div className="flex gap-2">
          <button type="button" onClick={() => setOpen(true)} className={`${btnGhost} flex-1 text-xs`}>
            Đổi ảnh
          </button>
          <button type="button" onClick={() => onChange("")} className={`${btnGhost} text-xs text-red-600`}>
            Bỏ ảnh
          </button>
        </div>
      )}
      <MediaPickerModal open={open} onClose={() => setOpen(false)} kind="image" folder={folder} title="Chọn ảnh đại diện" pickLabel="Dùng ảnh này" onPick={(item) => onChange(item.url)} />
    </div>
  );
}
