import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { FaCloudUploadAlt } from "react-icons/fa";
import api from "../../api/client";
import useAdminList from "../../hooks/useAdminList";
import useFetch from "../../hooks/useFetch";
import PageHeader from "../../components/admin/PageHeader";
import SearchBar from "../../components/admin/SearchBar";
import ListFooter from "../../components/admin/ListFooter";
import { toast } from "../../utils/toast";
import { currentSchoolYear, docKindLabel as docKinds, docLevels } from "../../utils/docApi";
import { btnDanger, btnGhost, btnPrimary, cardCls, inputCls, labelCls } from "../../utils/adminStyles";

const statuses = { "": "Mọi trạng thái", active: "Đang hiện", hidden: "Đang ẩn", nofile: "Chưa có file PDF" };

// Tên file -> tên tài liệu: "de-thi-van-10_2026.pdf" -> "de thi van 10 2026"
const titleFromFile = (name) => name.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " ").trim();

// Tải lên nhanh: chọn nhiều PDF -> lưu vào Thư viện -> mỗi file thành 1 bản nháp ĐANG ẨN, sửa xong mới bật hiện
function QuickUpload({ onDone }) {
  const [meta, setMeta] = useState({ kind: "doc", level: "THCS", subject: "Ngữ văn", year: currentSchoolYear() });
  const [busy, setBusy] = useState("");
  const input = useRef(null);
  const set = (k) => (e) => setMeta({ ...meta, [k]: e.target.value });

  const upload = async (fileList) => {
    const files = [...fileList].filter((f) => /\.pdf$/i.test(f.name));
    if (files.length === 0) return toast("Chỉ nhận file PDF", "error");
    if (!meta.subject.trim()) return toast("Nhập môn học trước khi tải lên", "error");
    setBusy(`Đang tải ${files.length} file lên Thư viện...`);
    try {
      const body = new FormData();
      files.forEach((f) => body.append("files", f));
      body.append("folder", docKinds[meta.kind]);
      const res = await api.post("/api/media", body);
      let made = 0;
      for (const item of res.items) {
        setBusy(`Đang tạo tài liệu ${made + 1}/${res.items.length}...`);
        const doc = { ...meta, title: titleFromFile(item.fileName), fileUrl: item.url, isActive: false };
        // Trùng tên với tài liệu đã có -> thêm đuôi để đường dẫn không trùng
        await api.post("/api/documents", doc).catch(() => api.post("/api/documents", { ...doc, slug: `${doc.title} ${Date.now().toString(36)}` }));
        made++;
      }
      toast(`Đã tạo ${made} bản nháp (đang ẩn). Bấm Sửa để hoàn thiện rồi bật Hiện.`);
      if (res.errors?.length) toast(res.errors.join("; "), "error");
      onDone();
    } catch (err) {
      toast(err.message, "error");
    } finally {
      setBusy("");
    }
  };

  return (
    <div
      className={`${cardCls} mb-6`}
      onDragOver={(e) => e.preventDefault()}
      onDrop={(e) => { e.preventDefault(); upload(e.dataTransfer.files); }}
    >
      <div className="flex flex-wrap items-end gap-3">
        <div>
          <label className={labelCls}>Loại</label>
          <select value={meta.kind} onChange={set("kind")} className={inputCls}>
            {Object.entries(docKinds).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
          </select>
        </div>
        <div>
          <label className={labelCls}>Cấp học</label>
          <select value={meta.level} onChange={set("level")} className={inputCls}>
            {docLevels.map((l) => <option key={l}>{l}</option>)}
          </select>
        </div>
        <div>
          <label className={labelCls}>Môn</label>
          <input value={meta.subject} onChange={set("subject")} className={`${inputCls} w-36`} />
        </div>
        <div>
          <label className={labelCls}>Năm học</label>
          <input value={meta.year} onChange={set("year")} className={`${inputCls} w-36`} />
        </div>
        <button type="button" disabled={!!busy} onClick={() => input.current.click()} className={`${btnPrimary} flex items-center gap-2`}>
          <FaCloudUploadAlt /> {busy || "Tải lên nhanh PDF"}
        </button>
        <input ref={input} type="file" accept=".pdf" multiple className="hidden" onChange={(e) => { upload(e.target.files); e.target.value = ""; }} />
      </div>
      <p className="mt-2 text-xs text-gray-500">Chọn hoặc kéo thả nhiều file PDF vào khung này. Mỗi file thành 1 tài liệu <b>đang ẩn</b>, lấy tên theo tên file.</p>
    </div>
  );
}

// Danh sách tài liệu học tập + đề thi (bảng StudyDocs)
export default function AdminDocuments() {
  const list = useAdminList("/api/documents/admin", { keyword: "", kind: "", level: "", subject: "", year: "", status: "" });
  const { data: options, reload: reloadOptions } = useFetch("/api/documents/options");
  const select = inputCls.replace("w-full", "w-auto");

  const run = async (action, message) => {
    try {
      await action();
      toast(message);
      list.reload();
    } catch (err) {
      toast(err.message, "error");
    }
  };

  return (
    <div>
      <PageHeader title="Tài liệu & đề thi">
        <Link to="/tai-lieu" target="_blank" className={btnGhost}>Xem Kho tài liệu</Link>
        <Link to="/admin/documents/new" className={btnPrimary}>+ Thêm mới</Link>
      </PageHeader>

      <QuickUpload onDone={() => { list.reload(); reloadOptions(); }} />

      <div className="mb-4 flex flex-wrap gap-3">
        <select value={list.filters.kind} onChange={(e) => list.changeFilters({ kind: e.target.value })} className={select}>
          <option value="">Tất cả loại</option>
          {Object.entries(docKinds).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
        </select>
        <select value={list.filters.level} onChange={(e) => list.changeFilters({ level: e.target.value })} className={select}>
          <option value="">Tất cả cấp học</option>
          {docLevels.map((l) => <option key={l}>{l}</option>)}
        </select>
        <select value={list.filters.subject} onChange={(e) => list.changeFilters({ subject: e.target.value })} className={select}>
          <option value="">Tất cả môn</option>
          {options?.subjects.map((s) => <option key={s}>{s}</option>)}
        </select>
        <select value={list.filters.year} onChange={(e) => list.changeFilters({ year: e.target.value })} className={select}>
          <option value="">Tất cả năm học</option>
          {options?.years.map((y) => <option key={y}>{y}</option>)}
        </select>
        <select value={list.filters.status} onChange={(e) => list.changeFilters({ status: e.target.value })} className={select}>
          {Object.entries(statuses).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
        </select>
        <div className="min-w-64 flex-1">
          <SearchBar placeholder="Tìm theo tên, môn hoặc đường dẫn..." onSearch={(keyword) => list.changeFilters({ keyword })} />
        </div>
      </div>

      <div className="overflow-x-auto rounded-lg border bg-white">
        <table className="w-full min-w-[960px] text-sm">
          <thead className="bg-gray-50 text-left text-gray-600">
            <tr>
              <th className="p-2">Tên</th>
              <th className="p-2">Loại</th>
              <th className="p-2">Môn · Năm học</th>
              <th className="p-2">Cấp / lớp</th>
              <th className="p-2">File PDF</th>
              <th className="p-2 text-center">Lượt tải</th>
              <th className="p-2 text-center">Hiện</th>
              <th className="p-2" />
            </tr>
          </thead>
          <tbody>
            {list.data?.items.map((d) => (
              <tr key={d.id} className={`border-t align-top ${d.isActive ? "" : "bg-gray-50 text-gray-500"}`}>
                <td className="p-2">
                  <Link to={`/admin/documents/${d.id}`} className="font-medium text-navy hover:underline">{d.title}</Link>
                  {!d.isActive && <span className="ml-2 rounded bg-gray-200 px-1.5 text-xs">Đang ẩn</span>}
                  <div className="font-mono text-xs text-gray-400">{d.slug}</div>
                </td>
                <td className="p-2">
                  <span className={`whitespace-nowrap rounded-full px-2 py-0.5 text-xs font-medium text-white ${d.kind === "exam" ? "bg-rose" : "bg-leaf"}`}>{docKinds[d.kind]}</span>
                </td>
                <td className="p-2">{d.subject ?? "—"}<div className="text-xs text-gray-500">{d.year ?? "Chưa có năm"}</div></td>
                <td className="p-2">{d.level}{d.grade ? ` · ${d.grade}` : ""}</td>
                <td className="p-2">{d.fileUrl ? <a href={d.fileUrl} target="_blank" rel="noreferrer" className="text-green-700 hover:underline">✓ Mở PDF</a> : <span className="text-gray-400">Chưa có</span>}</td>
                <td className="p-2 text-center">{d.downloads}</td>
                <td className="p-2 text-center">
                  <input type="checkbox" checked={d.isActive} title={d.isActive ? "Bấm để ẩn khỏi web" : "Bấm để hiện trên web"}
                    onChange={() => run(() => api.put(`/api/documents/${d.id}/toggle`), d.isActive ? "Đã ẩn khỏi web" : "Đã hiện trên web")} className="h-4 w-4 accent-navy" />
                </td>
                <td className="whitespace-nowrap p-2 text-right">
                  <Link to={`/admin/documents/${d.id}`} className={btnGhost}>Sửa</Link>{" "}
                  <button className={btnDanger} onClick={() => window.confirm(`Xoá "${d.title}"? File trong Thư viện vẫn được giữ lại.`) && run(() => api.del(`/api/documents/${d.id}`), "Đã xoá")}>
                    Xoá
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {list.loading && !list.data && <p className="p-4 text-gray-500">Đang tải...</p>}
        {list.data?.items.length === 0 && <p className="p-4 text-gray-500">Không có tài liệu nào khớp bộ lọc.</p>}
      </div>
      <ListFooter list={list} />
    </div>
  );
}
