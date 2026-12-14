import { useEffect, useRef, useState } from "react";
import { FaFileAlt, FaFileExcel, FaFilePdf, FaFilePowerpoint, FaFileWord, FaCloudUploadAlt, FaCopy, FaExternalLinkAlt, FaTrash } from "react-icons/fa";
import api, { fileUrl } from "../../../api/client";
import useAdminList from "../../../hooks/useAdminList";
import useFetch from "../../../hooks/useFetch";
import { toast } from "../../../utils/toast";
import { btnDanger, btnGhost, btnPrimary, inputCls, labelCls } from "../../../utils/adminStyles";
import ListFooter from "../ListFooter";
import { absoluteUrl, formatSize } from "./mediaUtils";

const fileIcons = { ".pdf": FaFilePdf, ".doc": FaFileWord, ".docx": FaFileWord, ".xls": FaFileExcel, ".xlsx": FaFileExcel, ".ppt": FaFilePowerpoint, ".pptx": FaFilePowerpoint };
const ACCEPT_IMAGES = ".png,.jpg,.jpeg,.webp,.gif";
const ACCEPT_ALL = ACCEPT_IMAGES + ",.pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx";

export function MediaThumb({ item, className = "" }) {
  if (item.kind === "image") return <img src={fileUrl(item.url)} alt={item.alt} loading="lazy" className={`h-full w-full object-cover ${className}`} />;
  const Icon = fileIcons[item.extension] ?? FaFileAlt;
  return (
    <div className={`flex h-full w-full flex-col items-center justify-center gap-1 bg-gray-50 text-gray-500 ${className}`}>
      <Icon className="text-4xl" />
      <span className="text-xs font-semibold uppercase">{item.extension.slice(1)}</span>
    </div>
  );
}

// Thư viện ảnh/file dùng chung: trang "Thư viện" (pick = undefined) và khung chọn ảnh (pick = hàm nhận file được chọn).
// kind = "image" | "file" -> chỉ hiện 1 loại. folder = thư mục mặc định khi tải lên (VD "Bài viết").
export default function MediaLibrary({ onPick, kind = "", folder: defaultFolder = "", pickLabel = "Chọn" }) {
  const list = useAdminList("/api/media", { keyword: "", kind, folder: "" }, onPick ? 18 : 24);
  const folders = useFetch("/api/media/folders");
  const [keyword, setKeyword] = useState("");
  const [selected, setSelected] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [dragging, setDragging] = useState(false);
  const inputRef = useRef(null);
  const items = list.data?.items ?? [];

  // Thư mục để tải lên: đang lọc thư mục nào thì tải vào thư mục đó
  const uploadFolder = list.filters.folder && list.filters.folder !== "_" ? list.filters.folder : defaultFolder;

  const upload = async (fileList) => {
    const files = [...fileList];
    if (!files.length) return;
    const body = new FormData();
    files.forEach((f) => body.append("files", f));
    body.append("folder", uploadFolder);
    setUploading(true);
    try {
      const res = await api.post("/api/media", body);
      toast(`Đã tải lên ${res.items.length} file${uploadFolder ? ` vào “${uploadFolder}”` : ""}`);
      res.errors.forEach((e) => toast(e, "error"));
      setSelected(res.items[0]);
      list.page === 1 ? list.reload() : list.setPage(1);
      folders.reload();
    } catch (err) {
      toast(err.message, "error");
    } finally {
      setUploading(false);
    }
  };

  // Dán ảnh (Ctrl+V) khi đang mở thư viện -> tải lên luôn
  useEffect(() => {
    const onPaste = (e) => {
      if (e.target.closest?.("input, textarea")) return;
      const files = [...(e.clipboardData?.files ?? [])];
      if (files.length) upload(files);
    };
    document.addEventListener("paste", onPaste);
    return () => document.removeEventListener("paste", onPaste);
  });

  return (
    <div
      className="relative flex flex-col gap-3 lg:h-full lg:min-h-0"
      onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
      onDragLeave={(e) => e.currentTarget.contains(e.relatedTarget) || setDragging(false)}
      onDrop={(e) => { e.preventDefault(); setDragging(false); upload(e.dataTransfer.files); }}
    >
      {/* Bộ lọc + nút tải lên */}
      <div className="flex flex-wrap items-center gap-2">
        <form onSubmit={(e) => { e.preventDefault(); list.changeFilters({ keyword }); }} className="flex min-w-48 flex-1 gap-2">
          <input value={keyword} onChange={(e) => setKeyword(e.target.value)} placeholder="Tìm theo tên file, chữ thay thế..." className={inputCls} />
          <button className={btnGhost}>Tìm</button>
        </form>
        {!kind && (
          <select value={list.filters.kind} onChange={(e) => list.changeFilters({ kind: e.target.value })} className={inputCls.replace("w-full", "w-auto")}>
            <option value="">Ảnh và tài liệu</option>
            <option value="image">Chỉ ảnh</option>
            <option value="file">Chỉ tài liệu</option>
          </select>
        )}
        <select value={list.filters.folder} onChange={(e) => list.changeFilters({ folder: e.target.value })} className={inputCls.replace("w-full", "w-auto")}>
          <option value="">Mọi thư mục</option>
          {(folders.data ?? []).map((f) => (
            <option key={f.name || "_"} value={f.name || "_"}>
              {f.name || "— Chưa xếp thư mục —"} ({f.count})
            </option>
          ))}
        </select>
        <button type="button" onClick={() => inputRef.current.click()} disabled={uploading} className={`${btnPrimary} flex items-center gap-2`}>
          <FaCloudUploadAlt /> {uploading ? "Đang tải lên..." : "Tải lên"}
        </button>
        <input ref={inputRef} type="file" multiple accept={kind === "image" ? ACCEPT_IMAGES : ACCEPT_ALL} className="hidden"
          onChange={(e) => { upload(e.target.files); e.target.value = ""; }} />
      </div>

      <div className="flex flex-col gap-4 lg:min-h-0 lg:flex-1 lg:flex-row">
        {/* Lưới file */}
        <div className="flex-1 lg:min-h-0 lg:overflow-y-auto">
          {list.loading && !list.data && <p className="text-sm text-gray-500">Đang tải...</p>}
          {list.error && <p className="text-sm text-red-600">{list.error.message}</p>}
          {list.data && items.length === 0 && (
            <div className="rounded-lg border-2 border-dashed p-10 text-center text-sm text-gray-500">
              Chưa có file nào. Bấm “Tải lên” hoặc kéo thả file vào đây.
            </div>
          )}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-6">
            {items.map((item) => (
              <button
                type="button"
                key={item.id}
                onClick={() => setSelected(item)}
                onDoubleClick={() => onPick?.(item)}
                title={onPick ? "Bấm đúp để chọn" : item.fileName}
                className={`overflow-hidden rounded-lg border-2 bg-white text-left transition hover:shadow ${selected?.id === item.id ? "border-navy ring-2 ring-navy/30" : "border-gray-200"}`}
              >
                <div className="aspect-square overflow-hidden bg-gray-100"><MediaThumb item={item} /></div>
                <div className="px-2 py-1.5">
                  <p className="truncate text-xs font-medium">{item.fileName}</p>
                  <p className="text-[11px] text-gray-400">{formatSize(item.size)}</p>
                </div>
              </button>
            ))}
          </div>
          <ListFooter list={list} unit="file" sizes={onPick ? [18, 36, 72] : [24, 48, 96]} />
        </div>

        {/* Chi tiết file đang chọn */}
        {selected && (
          <MediaDetail
            key={selected.id}
            item={selected}
            folders={folders.data ?? []}
            onPick={onPick}
            pickLabel={pickLabel}
            onSaved={(item) => { setSelected(item); list.reload(); folders.reload(); }}
            onDeleted={() => { setSelected(null); list.reload(); folders.reload(); }}
          />
        )}
      </div>

      {dragging && (
        <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center rounded-lg border-4 border-dashed border-navy bg-ice/80 text-lg font-semibold text-navy">
          Thả file để tải lên
        </div>
      )}
    </div>
  );
}

function MediaDetail({ item, folders, onPick, pickLabel, onSaved, onDeleted }) {
  const [form, setForm] = useState({ fileName: item.fileName, alt: item.alt, folder: item.folder });
  const [saving, setSaving] = useState(false);
  const changed = form.fileName !== item.fileName || form.alt !== item.alt || form.folder !== item.folder;
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const save = async () => {
    setSaving(true);
    try {
      onSaved(await api.put(`/api/media/${item.id}`, form));
      toast("Đã lưu thông tin file");
    } catch (err) {
      toast(err.message, "error");
    } finally {
      setSaving(false);
    }
  };

  const copy = async () => {
    await navigator.clipboard.writeText(absoluteUrl(item.url));
    toast("Đã sao chép link");
  };

  // Xoá: hỏi API file đang dùng ở đâu trước, để admin biết bài nào sẽ bị mất ảnh
  const remove = async () => {
    try {
      const usages = await api.get(`/api/media/${item.id}/usages`);
      const message = usages.length
        ? `File đang được dùng ở ${usages.length} chỗ:\n${usages.slice(0, 8).map((u) => `• ${u.type}: ${u.title}`).join("\n")}${usages.length > 8 ? "\n..." : ""}\n\nXoá thì những chỗ này sẽ mất ảnh/link. Vẫn xoá?`
        : `Xoá “${item.fileName}”? Không thể khôi phục.`;
      if (!window.confirm(message)) return;
      await api.del(`/api/media/${item.id}?force=true`);
      toast(`Đã xoá “${item.fileName}”`);
      onDeleted();
    } catch (err) {
      toast(err.message, "error");
    }
  };

  return (
    <aside ref={(el) => el && window.innerWidth < 1024 && el.scrollIntoView({ behavior: "smooth", block: "nearest" })}
      className="w-full shrink-0 space-y-3 rounded-lg border bg-gray-50 p-4 lg:w-72 lg:overflow-y-auto">
      <div className="aspect-video overflow-hidden rounded-md border bg-white">
        <MediaThumb item={item} className={item.kind === "image" ? "object-contain" : ""} />
      </div>
      <p className="text-xs text-gray-500">
        {item.extension.slice(1).toUpperCase()} · {formatSize(item.size)} · {new Date(item.createdAt).toLocaleDateString("vi-VN")}
      </p>
      {onPick && (
        <button type="button" onClick={() => onPick({ ...item, ...form })} className={`${btnPrimary} w-full`}>
          {pickLabel}
        </button>
      )}
      <div>
        <label className={labelCls}>Tên file</label>
        <input value={form.fileName} onChange={set("fileName")} className={inputCls} />
      </div>
      {item.kind === "image" && (
        <div>
          <label className={labelCls}>Chữ thay thế</label>
          <input value={form.alt} onChange={set("alt")} className={inputCls} />
        </div>
      )}
      <div>
        <label className={labelCls}>Thư mục</label>
        <input value={form.folder} onChange={set("folder")} list="media-folders" className={inputCls} />
        <datalist id="media-folders">
          {folders.filter((f) => f.name).map((f) => <option key={f.name} value={f.name} />)}
        </datalist>
      </div>
      {changed && (
        <button type="button" onClick={save} disabled={saving} className={`${btnPrimary} w-full`}>
          {saving ? "Đang lưu..." : "Lưu thông tin"}
        </button>
      )}
      <div className="flex flex-wrap gap-2">
        <button type="button" onClick={copy} className={`${btnGhost} flex items-center gap-1.5 text-xs`}><FaCopy /> Sao chép link</button>
        <a href={absoluteUrl(item.url)} target="_blank" rel="noreferrer" className={`${btnGhost} flex items-center gap-1.5 text-xs`}><FaExternalLinkAlt /> Mở</a>
        <button type="button" onClick={remove} className={`${btnDanger} flex items-center gap-1.5 text-xs`}><FaTrash /> Xoá</button>
      </div>
    </aside>
  );
}
