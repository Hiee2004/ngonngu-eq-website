import { useEffect, useState } from "react";
import { fileUrl } from "../../api/client";

// Chọn ảnh + xem trước. current = ảnh đang có, onChange(file) khi chọn ảnh mới
export default function ImagePicker({ current, onChange, label = "Chọn ảnh", className = "h-24 w-40" }) {
  const [preview, setPreview] = useState("");

  // Giải phóng bộ nhớ của ảnh xem trước cũ
  useEffect(() => () => preview && URL.revokeObjectURL(preview), [preview]);

  const src = preview || fileUrl(current);

  return (
    <div className="flex flex-wrap items-center gap-3">
      <div className={`flex shrink-0 items-center justify-center overflow-hidden rounded-md border border-dashed border-gray-300 bg-gray-50 ${className}`}>
        {src ? <img src={src} alt="" className="max-h-full max-w-full object-contain" /> : <span className="text-xs text-gray-400">Chưa có ảnh</span>}
      </div>
      <label className="cursor-pointer rounded-md border border-gray-300 bg-white px-3 py-2 text-sm hover:bg-gray-50">
        {label}
        <input
          type="file"
          accept="image/png,image/jpeg,image/webp,image/gif,image/x-icon"
          className="hidden"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (!file) return;
            setPreview(URL.createObjectURL(file));
            onChange(file);
            e.target.value = ""; // cho phép chọn lại cùng 1 file
          }}
        />
      </label>
    </div>
  );
}
