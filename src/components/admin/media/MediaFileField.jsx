import { useState } from "react";
import { FaFileAlt } from "react-icons/fa";
import { fileUrl } from "../../../api/client";
import { btnGhost } from "../../../utils/adminStyles";
import { toast } from "../../../utils/toast";
import MediaPickerModal from "./MediaPickerModal";

// Ô chọn file PDF từ Thư viện. Trong khung chọn có nút Tải lên / kéo thả để thêm file mới ngay.
// value = đường dẫn file, onChange(url | "")
export default function MediaFileField({ value, onChange, folder }) {
  const [open, setOpen] = useState(false);
  const name = value ? decodeURIComponent(value.split("/").pop()) : "";
  return (
    <div className="space-y-2">
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="flex w-full items-center gap-3 rounded-md border border-dashed border-gray-300 bg-gray-50 px-3 py-4 text-left hover:border-navy"
        title="Bấm để chọn hoặc tải file lên Thư viện"
      >
        <FaFileAlt className={`shrink-0 text-2xl ${value ? "text-rose" : "text-gray-300"}`} />
        <span className={`min-w-0 break-all text-sm ${value ? "font-medium text-navy" : "text-gray-400"}`}>{name || "+ Chọn / tải lên file PDF"}</span>
      </button>
      {value && (
        <div className="flex gap-2">
          <a href={fileUrl(value)} target="_blank" rel="noreferrer" className={`${btnGhost} flex-1 text-center text-xs`}>Mở file</a>
          <button type="button" onClick={() => setOpen(true)} className={`${btnGhost} text-xs`}>Đổi</button>
          <button type="button" onClick={() => onChange("")} className={`${btnGhost} text-xs text-red-600`}>Bỏ</button>
        </div>
      )}
      <MediaPickerModal open={open} onClose={() => setOpen(false)} kind="file" folder={folder} title="Chọn file tài liệu" pickLabel="Dùng file này" onPick={(item) => (/\.pdf$/i.test(item.url) ? onChange(item.url) : toast("Chỉ chọn file PDF", "error"))} />
    </div>
  );
}
