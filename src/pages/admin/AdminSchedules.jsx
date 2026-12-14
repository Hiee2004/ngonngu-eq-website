import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../api/client";
import useAdminList from "../../hooks/useAdminList";
import useFetch from "../../hooks/useFetch";
import PageHeader from "../../components/admin/PageHeader";
import SearchBar from "../../components/admin/SearchBar";
import ListFooter from "../../components/admin/ListFooter";
import MediaField from "../../components/admin/media/MediaField";
import { toast } from "../../utils/toast";
import { dayMatches, formatDay, weekdayOf } from "../../utils/scheduleApi";
import { btnDanger, btnGhost, btnPrimary, cardCls, inputCls, labelCls } from "../../utils/adminStyles";

const LEVELS = ["Tiểu học", "THCS", "THPT"];
const statuses = { upcoming: "Sắp khai giảng (đang hiện)", past: "Đã qua ngày khai giảng", hidden: "Đang ẩn", "": "Tất cả" };
const emptyClass = { level: "Tiểu học", courseName: "", startDate: "", studyTime: "", seats: 10, note: "", isActive: true };

// ===== 1. Đợt khai giảng của 1 cấp học: tiêu đề, mô tả, ảnh, ưu đãi =====
function LevelCard({ level, onSaved }) {
  const initial = { title: level.title, summary: level.summary, imageUrl: level.imageUrl ?? "", offers: level.offers ?? "", isActive: level.isActive };
  const [form, setForm] = useState(initial);
  const [saving, setSaving] = useState(false);
  const changed = JSON.stringify(form) !== JSON.stringify(initial);
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.type === "checkbox" ? e.target.checked : e.target.value });

  const save = async () => {
    setSaving(true);
    try {
      await api.put(`/api/schedules/levels/${level.id}`, form);
      toast(`Đã lưu lịch khai giảng ${level.level}`);
      onSaved();
    } catch (err) {
      toast(err.message, "error");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className={`${cardCls} space-y-3 ${form.isActive ? "" : "opacity-70"}`}>
      <div className="flex items-center justify-between gap-2">
        <h3 className="text-lg font-bold text-navy">{level.level}</h3>
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" checked={form.isActive} onChange={set("isActive")} className="h-4 w-4 accent-navy" /> Hiện trên web
        </label>
      </div>
      <div>
        <label className={labelCls}>Tiêu đề đợt *</label>
        <input value={form.title} onChange={set("title")} className={inputCls} placeholder="Lịch khai giảng T6 năm 2027" />
      </div>
      <div>
        <label className={labelCls}>Mô tả ngắn</label>
        <textarea value={form.summary} onChange={set("summary")} rows={3} className={inputCls} />
      </div>
      <div>
        <label className={labelCls}>Ảnh</label>
        <MediaField value={form.imageUrl} onChange={(imageUrl) => setForm({ ...form, imageUrl })} folder="Lịch khai giảng" className="h-28 w-full" />
      </div>
      <div>
        <label className={labelCls}>Ưu đãi khai giảng (mỗi dòng 1 ưu đãi)</label>
        <textarea value={form.offers} onChange={set("offers")} rows={4} className={inputCls} />
      </div>
      <div className="flex items-center justify-between gap-2">
        <a href={`/lich-khai-giang/${level.slug}`} target="_blank" rel="noreferrer" className="text-sm text-navy underline">Xem trên web</a>
        <div className="flex items-center gap-2">
          {changed && <span className="text-xs text-orange-600">Chưa lưu</span>}
          <button type="button" onClick={save} disabled={saving || !changed} className={btnPrimary}>{saving ? "Đang lưu..." : "Lưu"}</button>
        </div>
      </div>
    </div>
  );
}

// ===== 2. Form thêm / sửa 1 lớp =====
function ClassForm({ value, courseNames, onCancel, onSaved }) {
  const [form, setForm] = useState(value);
  const [saving, setSaving] = useState(false);
  useEffect(() => setForm(value), [value]);
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.type === "checkbox" ? e.target.checked : e.target.value });
  const isEdit = Boolean(form.id);
  const suggestions = (courseNames ?? []).filter((c) => c.level === form.level);
  const mismatch = form.startDate && form.studyTime && !dayMatches(form.startDate, form.studyTime);

  const save = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const body = { ...form, seats: Number(form.seats) || 0, startDate: form.startDate || null };
      if (isEdit) await api.put(`/api/schedules/classes/${form.id}`, body);
      else await api.post("/api/schedules/classes", body);
      toast(isEdit ? "Đã lưu lớp" : "Đã thêm lớp");
      onSaved();
    } catch (err) {
      toast(err.message, "error");
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={save} className={`${cardCls} mb-4 border-navy/40`}>
      <h3 className="mb-4 font-bold text-navy">{isEdit ? "Sửa lớp" : "Thêm lớp khai giảng"}</h3>
      <div className="grid gap-4 md:grid-cols-6">
        <div className="md:col-span-1">
          <label className={labelCls}>Cấp học *</label>
          <select value={form.level} onChange={set("level")} className={inputCls}>
            {LEVELS.map((l) => <option key={l}>{l}</option>)}
          </select>
        </div>
        <div className="md:col-span-3">
          <label className={labelCls}>Khoá học *</label>
          <input value={form.courseName} onChange={set("courseName")} list="course-names" required className={inputCls} placeholder="Gõ hoặc chọn tên khoá học" />
          <datalist id="course-names">
            {suggestions.map((c) => <option key={c.title} value={c.title} />)}
          </datalist>
          <p className="mt-1 text-xs text-gray-500">Trùng tên khoá học có sẵn thì web tự gắn link tới trang khoá học.</p>
        </div>
        <div className="md:col-span-2">
          <label className={labelCls}>Ngày khai giảng *</label>
          <input type="date" value={form.startDate} onChange={set("startDate")} required className={inputCls} />
          {form.startDate && <p className={`mt-1 text-xs ${mismatch ? "text-orange-600" : "text-gray-500"}`}>
            {weekdayOf(form.startDate)}{mismatch && " - không trùng buổi nào trong lịch học"}
          </p>}
        </div>
        <div className="md:col-span-3">
          <label className={labelCls}>Lịch học *</label>
          <input value={form.studyTime} onChange={set("studyTime")} required className={inputCls} placeholder="Thứ 3, 5 · 17:30 - 19:00" />
        </div>
        <div className="md:col-span-1">
          <label className={labelCls}>Chỗ còn lại</label>
          <input type="number" min="0" max="500" value={form.seats} onChange={set("seats")} className={inputCls} />
        </div>
        <div className="md:col-span-2">
          <label className={labelCls}>Ghi chú (không bắt buộc)</label>
          <input value={form.note ?? ""} onChange={set("note")} className={inputCls} placeholder="Học thử miễn phí buổi đầu" />
        </div>
      </div>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" checked={form.isActive} onChange={set("isActive")} className="h-4 w-4 accent-navy" /> Hiện trên web
        </label>
        <div className="flex gap-2">
          <button type="button" onClick={onCancel} className={btnGhost}>Huỷ</button>
          <button disabled={saving} className={btnPrimary}>{saving ? "Đang lưu..." : isEdit ? "Lưu lớp" : "Thêm lớp"}</button>
        </div>
      </div>
    </form>
  );
}

// /admin/schedules
export default function AdminSchedules() {
  const levels = useFetch("/api/schedules/admin/levels");
  const { data: courseNames } = useFetch("/api/schedules/admin/course-names");
  const list = useAdminList("/api/schedules/admin/classes", { level: "", status: "upcoming", keyword: "" }, 20);
  const [editing, setEditing] = useState(null); // null = đóng form
  const select = inputCls.replace("w-full", "w-auto");
  const today = list.data?.today;

  const run = async (action, message) => {
    try {
      await action();
      toast(message);
      list.reload();
    } catch (err) {
      toast(err.message, "error");
    }
  };

  // Sửa: mở form với dữ liệu lớp. Nhân bản: copy sang lớp mới (bỏ id, chưa có ngày) -> nhanh khi mở đợt mới
  const edit = (c) => setEditing({ ...c, note: c.note ?? "" });
  const duplicate = (c) => setEditing({ ...c, id: undefined, startDate: "", note: c.note ?? "" });

  return (
    <div>
      <PageHeader title="Lịch khai giảng" description="Web chỉ hiện lớp đang bật và chưa qua ngày khai giảng. Lớp đã qua tự ẩn, không cần xoá.">
        <Link to="/lich-khai-giang" target="_blank" className={btnGhost}>Xem trên web</Link>
      </PageHeader>

      <h2 className="mb-3 text-lg font-bold text-navy">1. Đợt khai giảng theo cấp học</h2>
      <div className="mb-8 grid gap-4 lg:grid-cols-3">
        {levels.data?.map((l) => <LevelCard key={`${l.id}-${l.title}-${l.offers}-${l.imageUrl}-${l.isActive}`} level={l} onSaved={levels.reload} />)}
        {levels.loading && !levels.data && <p className="text-gray-500">Đang tải...</p>}
      </div>

      <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-lg font-bold text-navy">2. Các lớp khai giảng</h2>
        {!editing && <button type="button" onClick={() => setEditing({ ...emptyClass, level: list.filters.level || "Tiểu học" })} className={btnPrimary}>+ Thêm lớp</button>}
      </div>

      {editing && (
        <ClassForm value={editing} courseNames={courseNames} onCancel={() => setEditing(null)} onSaved={() => { setEditing(null); list.reload(); }} />
      )}

      <div className="mb-4 flex flex-wrap gap-3">
        <select value={list.filters.level} onChange={(e) => list.changeFilters({ level: e.target.value })} className={select}>
          <option value="">Tất cả cấp học</option>
          {LEVELS.map((l) => <option key={l}>{l}</option>)}
        </select>
        <select value={list.filters.status} onChange={(e) => list.changeFilters({ status: e.target.value })} className={select}>
          {Object.entries(statuses).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
        </select>
        <div className="min-w-64 flex-1">
          <SearchBar placeholder="Tìm theo tên khoá học hoặc lịch học..." onSearch={(keyword) => list.changeFilters({ keyword })} />
        </div>
      </div>

      <div className="overflow-x-auto rounded-lg border bg-white">
        <table className="w-full min-w-[900px] text-sm">
          <thead className="bg-gray-50 text-left text-gray-600">
            <tr>
              <th className="p-2">Khoá học</th>
              <th className="p-2">Cấp</th>
              <th className="p-2">Ngày khai giảng</th>
              <th className="p-2">Lịch học</th>
              <th className="p-2 text-center">Chỗ còn</th>
              <th className="p-2 text-center">Hiện</th>
              <th className="p-2" />
            </tr>
          </thead>
          <tbody>
            {list.data?.items.map((c) => {
              const past = today && c.startDate < today;
              return (
                <tr key={c.id} className={`border-t align-top ${c.isActive && !past ? "" : "bg-gray-50 text-gray-500"} ${editing?.id === c.id ? "outline outline-2 outline-navy" : ""}`}>
                  <td className="p-2">
                    <button type="button" onClick={() => edit(c)} className="text-left font-medium text-navy hover:underline">{c.courseName}</button>
                    {!c.isActive && <span className="ml-2 rounded bg-gray-200 px-1.5 text-xs">Đang ẩn</span>}
                    {c.note && <div className="text-xs text-gray-500">{c.note}</div>}
                  </td>
                  <td className="whitespace-nowrap p-2">{c.level}</td>
                  <td className="whitespace-nowrap p-2">
                    <span className="font-medium">{formatDay(c.startDate)}</span> <span className="text-xs text-gray-500">{weekdayOf(c.startDate)}</span>
                    {past && <span className="ml-2 rounded bg-gray-200 px-1.5 text-xs">Đã qua</span>}
                    {!dayMatches(c.startDate, c.studyTime) && <div className="text-xs text-orange-600">Không trùng lịch học</div>}
                  </td>
                  <td className="p-2">{c.studyTime}</td>
                  <td className="p-2 text-center">{c.seats === 0 ? <span className="text-rose">Hết chỗ</span> : c.seats}</td>
                  <td className="p-2 text-center">
                    <input type="checkbox" checked={c.isActive} title={c.isActive ? "Bấm để ẩn khỏi web" : "Bấm để hiện trên web"}
                      onChange={() => run(() => api.put(`/api/schedules/classes/${c.id}/toggle`), c.isActive ? "Đã ẩn khỏi web" : "Đã hiện trên web")} className="h-4 w-4 accent-navy" />
                  </td>
                  <td className="whitespace-nowrap p-2 text-right">
                    <button type="button" onClick={() => edit(c)} className={btnGhost}>Sửa</button>{" "}
                    <button type="button" onClick={() => duplicate(c)} className={btnGhost} title="Tạo lớp mới giống lớp này">Nhân bản</button>{" "}
                    <button type="button" className={btnDanger} onClick={() => window.confirm(`Xoá lớp "${c.courseName}" (${formatDay(c.startDate)})?`) && run(() => api.del(`/api/schedules/classes/${c.id}`), "Đã xoá lớp")}>
                      Xoá
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        {list.loading && !list.data && <p className="p-4 text-gray-500">Đang tải...</p>}
        {list.data?.items.length === 0 && <p className="p-4 text-gray-500">Không có lớp nào khớp bộ lọc.</p>}
      </div>
      <ListFooter list={list} unit="lớp" />
    </div>
  );
}
