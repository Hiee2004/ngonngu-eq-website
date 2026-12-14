import { useState } from "react";
import api from "../../api/client";
import useAdminList from "../../hooks/useAdminList";
import PageHeader from "../../components/admin/PageHeader";
import Notice from "../../components/admin/Notice";
import SearchBar from "../../components/admin/SearchBar";
import ListFooter from "../../components/admin/ListFooter";
import MediaImageInput from "../../components/admin/media/MediaImageInput";
import MediaField from "../../components/admin/media/MediaField";
import { btnDanger, btnGhost, btnPrimary, cardCls, inputCls, labelCls } from "../../utils/adminStyles";
import { clearTeacherCache } from "../../hooks/useTeachers";

// Đội ngũ giáo viên: cùng cách làm với trang Đối tác bên Camel (sửa ngay trên từng dòng)
const PROFILE_KEYS = ["slug", "experience", "students", "levels", "subjects", "intro", "education", "specialties", "achievements", "certificates"];
const emptyTeacher = { name: "", role: "", bio: "", sortOrder: 0, isActive: true, ...Object.fromEntries(PROFILE_KEYS.map((k) => [k, ""])) };
const LEVELS = ["Tiểu học", "THCS", "THPT"];
const SUBJECTS = ["Ngữ văn", "Tiếng Việt", "Kỹ năng EQ", "Kỹ năng thuyết trình"];
// null -> "" để ô nhập không báo lỗi uncontrolled
const toValue = (t) => ({ ...emptyTeacher, ...Object.fromEntries(Object.entries(t).map(([k, v]) => [k, v ?? ""])) });

function toFormData(values, image) {
  const body = new FormData();
  ["name", "role", "bio", "sortOrder", "isActive", ...PROFILE_KEYS].forEach((k) => body.append(k, values[k] ?? ""));
  if (image) body.append("imageUrl", image); // ảnh chọn từ Thư viện
  return body;
}

// Ô nhập dùng chung cho form thêm mới và từng dòng
function TeacherFields({ value, onChange, compact }) {
  const set = (k) => (e) => onChange({ ...value, [k]: k === "sortOrder" ? Number(e.target.value) : e.target.value });
  return (
    <>
      <input value={value.name} onChange={set("name")} className={inputCls} placeholder="Họ tên *" />
      <input value={value.role} onChange={set("role")} className={inputCls} placeholder="Chức danh / môn dạy" />
      <textarea rows={compact ? 2 : 3} value={value.bio} onChange={set("bio")} className={inputCls} placeholder="Giới thiệu ngắn" />
    </>
  );
}

// Bằng cấp & chứng chỉ: mỗi mục có tên, nơi cấp, năm, ảnh chụp (từ Thư viện). Lưu dạng JSON trong ô "certificates"
const parseCerts = (json) => {
  try {
    return json ? JSON.parse(json) : [];
  } catch {
    return [];
  }
};

function CertificatesEditor({ value, onChange }) {
  const list = parseCerts(value);
  const save = (next) => onChange(next.length ? JSON.stringify(next) : "");
  const set = (i, k, v) => save(list.map((c, j) => (j === i ? { ...c, [k]: k === "year" ? (v === "" ? null : Number(v)) : v } : c)));
  const move = (i, d) => {
    const next = [...list];
    [next[i], next[i + d]] = [next[i + d], next[i]];
    save(next);
  };
  return (
    <div className="md:col-span-3">
      <label className={labelCls}>Bằng cấp & chứng chỉ <span className="font-normal text-gray-400">(có ảnh chụp, web hiện dạng thẻ, bấm vào xem ảnh to)</span></label>
      <div className="space-y-2">
        {list.map((c, i) => (
          <div key={i} className="flex flex-wrap items-start gap-3 rounded-md border bg-white p-2">
            <MediaField value={c.imageUrl ?? ""} onChange={(url) => set(i, "imageUrl", url)} folder="Giáo viên" className="h-20 w-28" />
            <div className="grid min-w-64 flex-1 gap-2 sm:grid-cols-[1fr_1fr_90px]">
              <input value={c.name ?? ""} onChange={(e) => set(i, "name", e.target.value)} className={inputCls} placeholder="Tên bằng / chứng chỉ *" />
              <input value={c.issuer ?? ""} onChange={(e) => set(i, "issuer", e.target.value)} className={inputCls} placeholder="Nơi cấp" />
              <input type="number" value={c.year ?? ""} onChange={(e) => set(i, "year", e.target.value)} className={inputCls} placeholder="Năm" />
            </div>
            <div className="flex gap-1">
              <button type="button" disabled={i === 0} onClick={() => move(i, -1)} className={btnGhost} title="Lên">↑</button>
              <button type="button" disabled={i === list.length - 1} onClick={() => move(i, 1)} className={btnGhost} title="Xuống">↓</button>
              <button type="button" onClick={() => save(list.filter((_, j) => j !== i))} className={btnDanger} title="Bỏ mục này">✕</button>
            </div>
          </div>
        ))}
        {list.length < 20 && (
          <button type="button" onClick={() => save([...list, { name: "", issuer: "", year: null, imageUrl: "" }])} className={btnGhost}>+ Thêm bằng / chứng chỉ</button>
        )}
      </div>
    </div>
  );
}

// Hồ sơ chi tiết (trang /giao-vien/{slug}): để trống ô nào thì web ẩn khối đó
function ProfileFields({ value, onChange }) {
  const set = (k) => (e) => onChange({ ...value, [k]: e.target.value });
  const levels = value.levels ? value.levels.split(",") : [];
  const toggleLevel = (l) => onChange({ ...value, levels: LEVELS.filter((x) => (x === l ? !levels.includes(l) : levels.includes(x))).join(",") });
  const area = (k, label, hint, rows = 3) => (
    <div>
      <label className={labelCls}>{label} <span className="font-normal text-gray-400">{hint}</span></label>
      <textarea rows={rows} value={value[k]} onChange={set(k)} className={inputCls} />
    </div>
  );
  return (
    <div className="grid gap-4 text-sm md:grid-cols-3">
      <div>
        <label className={labelCls}>Đường dẫn trang hồ sơ</label>
        <div className="flex items-center gap-1"><span className="text-gray-400">/giao-vien/</span><input value={value.slug} onChange={set("slug")} className={inputCls} placeholder="tự tạo từ họ tên" /></div>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className={labelCls}>Năm kinh nghiệm</label>
          <input type="number" min="0" max="70" value={value.experience} onChange={set("experience")} className={inputCls} />
        </div>
        <div>
          <label className={labelCls}>Học sinh đã dạy</label>
          <input type="number" min="0" value={value.students} onChange={set("students")} className={inputCls} />
        </div>
      </div>
      <div>
        <label className={labelCls}>Cấp học dạy <span className="font-normal text-gray-400">(gợi ý khoá học phụ trách)</span></label>
        <div className="flex flex-wrap gap-3 pt-2">
          {LEVELS.map((l) => (
            <label key={l} className="flex items-center gap-1.5"><input type="checkbox" checked={levels.includes(l)} onChange={() => toggleLevel(l)} className="h-4 w-4 accent-navy" /> {l}</label>
          ))}
        </div>
      </div>
      <div className="md:col-span-3">
        <label className={labelCls}>Môn dạy <span className="font-normal text-gray-400">(cách nhau dấu phẩy, ví dụ: {SUBJECTS.slice(0, 2).join(", ")})</span></label>
        <input value={value.subjects} onChange={set("subjects")} className={inputCls} placeholder={SUBJECTS.join(", ")} />
      </div>
      <div className="md:col-span-3">{area("intro", "Giới thiệu chi tiết", "(đoạn văn trên trang hồ sơ)", 3)}</div>
      {area("education", "Học vấn", "(mỗi dòng 1 ý)")}
      {area("specialties", "Chuyên môn", "(mỗi dòng 1 ý)")}
      {area("achievements", "Thành tích", "(mỗi dòng 1 ý)")}
      <CertificatesEditor value={value.certificates} onChange={(certificates) => onChange({ ...value, certificates })} />
    </div>
  );
}

function TeacherRow({ teacher, onDone, onError }) {
  const [value, setValue] = useState(toValue(teacher));
  const [open, setOpen] = useState(false);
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
    <>
    <tr className={`border-t align-top ${open ? "bg-ice/40" : ""}`}>
      <td className="p-2">
        <MediaImageInput current={teacher.imageUrl} value={image} onChange={setImage} folder="Giáo viên" label="Đổi" className="h-24 w-20" />
      </td>
      <td className="space-y-2 p-2">
        <TeacherFields value={value} onChange={setValue} compact />
        <div className="flex items-center gap-3 text-xs">
          <button type="button" onClick={() => setOpen(!open)} className="font-medium text-navy hover:underline">{open ? "▲ Thu gọn hồ sơ" : "▼ Hồ sơ chi tiết"}</button>
          <a href={`/giao-vien/${teacher.slug}`} target="_blank" rel="noreferrer" className="text-gray-500 hover:underline">/giao-vien/{teacher.slug}</a>
        </div>
      </td>
      <td className="p-2">
        <input type="number" value={value.sortOrder} onChange={(e) => setValue({ ...value, sortOrder: Number(e.target.value) })} className={`${inputCls} w-20`} />
      </td>
      <td className="p-2 text-center">
        <input type="checkbox" checked={value.isActive} onChange={(e) => setValue({ ...value, isActive: e.target.checked })} className="mt-2 h-4 w-4 accent-navy" />
      </td>
      <td className="whitespace-nowrap p-2 text-right">
        <button disabled={busy} className={btnGhost} onClick={() => run(() => api.put(`/api/teachers/${teacher.id}`, toFormData(value, image)), "Đã lưu giáo viên")}>
          Lưu
        </button>{" "}
        <button
          disabled={busy}
          className={btnDanger}
          onClick={() => window.confirm(`Xoá giáo viên "${teacher.name}"?`) && run(() => api.del(`/api/teachers/${teacher.id}`), "Đã xoá giáo viên")}
        >
          Xoá
        </button>
      </td>
    </tr>
    {open && (
      <tr className="bg-ice/40">
        <td />
        <td colSpan={4} className="p-2 pb-4">
          <ProfileFields value={value} onChange={setValue} />
          <p className="mt-2 text-xs text-gray-500">Bấm <b>Lưu</b> ở dòng trên để lưu cả hồ sơ.</p>
        </td>
      </tr>
    )}
    </>
  );
}

export default function AdminTeachers() {
  const list = useAdminList("/api/teachers/all", { keyword: "" });
  const [newTeacher, setNewTeacher] = useState(emptyTeacher);
  const [newImage, setNewImage] = useState(null);
  const [formKey, setFormKey] = useState(0);
  const [notice, setNotice] = useState(null);
  const [saving, setSaving] = useState(false);
  const [showProfile, setShowProfile] = useState(false);

  const done = (text) => {
    setNotice({ type: "ok", text });
    clearTeacherCache(); // web tải lại danh sách giáo viên mới
    list.reload();
  };
  const fail = (text) => setNotice({ type: "error", text });

  const create = async (e) => {
    e.preventDefault();
    if (!newTeacher.name.trim()) return fail("Vui lòng nhập tên giáo viên");
    if (!newImage) return fail("Vui lòng chọn ảnh giáo viên");
    setSaving(true);
    try {
      await api.post("/api/teachers", toFormData(newTeacher, newImage));
      setNewTeacher(emptyTeacher);
      setNewImage(null);
      setFormKey((k) => k + 1);
      done("Đã thêm giáo viên");
    } catch (err) {
      fail(err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div>
      <PageHeader title="Đội ngũ giáo viên" />
      <Notice notice={notice} onClose={() => setNotice(null)} />

      <form key={formKey} onSubmit={create} className={`${cardCls} mb-6 grid gap-4 md:grid-cols-[auto_1fr]`}>
        <div>
          <label className={labelCls}>Ảnh *</label>
          <MediaImageInput value={newImage} onChange={setNewImage} folder="Giáo viên" className="h-32 w-28" />
        </div>
        <div className="grid gap-3">
          <TeacherFields value={newTeacher} onChange={setNewTeacher} />
          <div className="flex flex-wrap items-center gap-4">
            <label className="flex items-center gap-2 text-sm">
              Thứ tự
              <input type="number" value={newTeacher.sortOrder} onChange={(e) => setNewTeacher({ ...newTeacher, sortOrder: Number(e.target.value) })} className={`${inputCls} w-20`} />
            </label>
            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" checked={newTeacher.isActive} onChange={(e) => setNewTeacher({ ...newTeacher, isActive: e.target.checked })} className="h-4 w-4 accent-navy" />
              Hiện trên web
            </label>
            <button type="button" onClick={() => setShowProfile(!showProfile)} className="text-sm font-medium text-navy hover:underline">{showProfile ? "▲ Ẩn hồ sơ chi tiết" : "▼ Nhập hồ sơ chi tiết (không bắt buộc)"}</button>
            <button disabled={saving} className={`${btnPrimary} ml-auto`}>{saving ? "Đang lưu..." : "+ Thêm giáo viên"}</button>
          </div>
          {showProfile && <ProfileFields value={newTeacher} onChange={setNewTeacher} />}
        </div>
      </form>

      <SearchBar placeholder="Tìm theo tên, chức danh hoặc đường dẫn..." onSearch={(keyword) => list.changeFilters({ keyword })} />

      <div className="overflow-x-auto rounded-lg border bg-white">
        <table className="w-full min-w-[800px] text-sm">
          <thead className="bg-gray-50 text-left text-gray-600">
            <tr>
              <th className="p-2">Ảnh</th>
              <th className="p-2">Họ tên / Chức danh / Giới thiệu</th>
              <th className="p-2">Thứ tự</th>
              <th className="p-2 text-center">Hiện</th>
              <th className="p-2" />
            </tr>
          </thead>
          <tbody>
            {list.data?.items.map((t) => (
              <TeacherRow key={`${t.id}-${t.imageUrl}-${t.name}-${t.slug}-${t.sortOrder}-${t.isActive}`} teacher={t} onDone={done} onError={fail} />
            ))}
          </tbody>
        </table>
        {list.loading && !list.data && <p className="p-4 text-gray-500">Đang tải...</p>}
        {list.data?.items.length === 0 && <p className="p-4 text-gray-500">Chưa có giáo viên nào.</p>}
      </div>
      <ListFooter list={list} />
    </div>
  );
}
