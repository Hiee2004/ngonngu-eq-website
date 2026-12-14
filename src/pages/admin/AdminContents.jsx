import { Suspense, lazy, useState } from "react";
import api from "../../api/client";
import useAdminList from "../../hooks/useAdminList";
import useFetch from "../../hooks/useFetch";
import useSite from "../../hooks/useSite";
import PageHeader from "../../components/admin/PageHeader";
import Notice from "../../components/admin/Notice";
import SearchBar from "../../components/admin/SearchBar";
import ListFooter from "../../components/admin/ListFooter";
import ImagePicker from "../../components/admin/ImagePicker";
// Trình soạn thảo khá nặng -> chỉ tải khi cần
const RichEditor = lazy(() => import("../../components/admin/RichEditor"));
import { btnDanger, btnGhost, btnPrimary, cardCls, inputCls, labelCls } from "../../utils/adminStyles";

const types = [
  { value: "text", label: "Chữ" },
  { value: "html", label: "Văn bản có định dạng" },
  { value: "image", label: "Ảnh" },
];
const emptyItem = { key: "", label: "", group: "", type: "text", value: "" };

function ContentRow({ item, onDone, onError }) {
  const [value, setValue] = useState({ ...item, label: item.label ?? "", group: item.group ?? "" });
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

  const uploadImage = (file) => {
    const body = new FormData();
    body.append("file", file);
    run(() => api.post(`/api/sitecontents/${item.id}/image`, body), "Đã đổi ảnh");
  };

  return (
    <div className="border-t p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="font-semibold">{item.label || item.key}</p>
        </div>
        <div className="flex gap-2">
          {item.type !== "image" && (
            <button disabled={busy} className={btnGhost} onClick={() => run(() => api.put(`/api/sitecontents/${item.id}`, value), "Đã lưu nội dung")}>
              Lưu
            </button>
          )}
          <button
            disabled={busy}
            className={btnDanger}
            onClick={() => window.confirm(`Xoá "${item.label || item.key}"? Web sẽ dùng chữ mặc định trong code.`) && run(() => api.del(`/api/sitecontents/${item.id}`), "Đã xoá")}
          >
            Xoá
          </button>
        </div>
      </div>

      <div className="mt-3">
        {item.type === "image" && <ImagePicker current={item.value} onChange={uploadImage} label="Đổi ảnh" className="h-28 w-48" />}
        {item.type === "text" && (
          <textarea rows={value.value.length > 80 ? 3 : 1} value={value.value} onChange={(e) => setValue({ ...value, value: e.target.value })} className={inputCls} />
        )}
        {item.type === "html" && (
          <Suspense fallback={<div className="h-64 animate-pulse rounded-md border bg-gray-50" />}>
            <RichEditor value={value.value} onChange={(html) => setValue((v) => ({ ...v, value: html }))} folder="Nội dung giao diện" label="" height={280} />
          </Suspense>
        )}
      </div>
    </div>
  );
}

export default function AdminContents() {
  const list = useAdminList("/api/sitecontents/all", { keyword: "", group: "" }, 20);
  const { data: groups, reload: reloadGroups } = useFetch("/api/sitecontents/groups");
  const site = useSite();
  const [newItem, setNewItem] = useState(emptyItem);
  const [showAdd, setShowAdd] = useState(false);
  const [notice, setNotice] = useState(null);

  const done = (text) => {
    setNotice({ type: "ok", text });
    list.reload();
    reloadGroups();
    site.reload();
  };
  const fail = (text) => setNotice({ type: "error", text });

  const create = async (e) => {
    e.preventDefault();
    try {
      await api.post("/api/sitecontents", newItem);
      setNewItem(emptyItem);
      setShowAdd(false);
      done("Đã thêm nội dung");
    } catch (err) {
      fail(err.message);
    }
  };

  return (
    <div>
      <PageHeader title="Nội dung giao diện">
        <button className={btnPrimary} onClick={() => setShowAdd((v) => !v)}>
          {showAdd ? "Đóng" : "+ Thêm nội dung"}
        </button>
      </PageHeader>
      <Notice notice={notice} onClose={() => setNotice(null)} />

      {showAdd && (
        <form onSubmit={create} className={`${cardCls} mb-6 grid gap-4 md:grid-cols-2`}>
          <div>
            <label className={labelCls}>Key *</label>
            <input value={newItem.key} onChange={(e) => setNewItem({ ...newItem, key: e.target.value })} className={`${inputCls} font-mono`} placeholder="about.title" />
          </div>
          <div>
            <label className={labelCls}>Tên hiển thị</label>
            <input value={newItem.label} onChange={(e) => setNewItem({ ...newItem, label: e.target.value })} className={inputCls} placeholder="Tiêu đề khối giới thiệu" />
          </div>
          <div>
            <label className={labelCls}>Nhóm</label>
            <input list="content-groups" value={newItem.group} onChange={(e) => setNewItem({ ...newItem, group: e.target.value })} className={inputCls} />
            <datalist id="content-groups">
              {groups?.map((g) => <option key={g} value={g} />)}
            </datalist>
          </div>
          <div>
            <label className={labelCls}>Kiểu</label>
            <select value={newItem.type} onChange={(e) => setNewItem({ ...newItem, type: e.target.value })} className={inputCls}>
              {types.map((t) => <option key={t.value} value={t.value}>{t.label}</option>)}
            </select>
          </div>
          {newItem.type !== "image" && (
            <div className="md:col-span-2">
              <label className={labelCls}>Nội dung</label>
              {newItem.type === "html" ? (
                <Suspense fallback={<div className="h-64 animate-pulse rounded-md border bg-gray-50" />}>
                  <RichEditor value={newItem.value} onChange={(html) => setNewItem((n) => ({ ...n, value: html }))} folder="Nội dung giao diện" label="" height={280} />
                </Suspense>
              ) : (
                <textarea rows="3" value={newItem.value} onChange={(e) => setNewItem({ ...newItem, value: e.target.value })} className={inputCls} />
              )}
            </div>
          )}
          <div>
            <button className={btnPrimary}>Lưu</button>
          </div>
        </form>
      )}

      <SearchBar placeholder="Tìm theo tên hoặc nội dung..." onSearch={(keyword) => list.changeFilters({ keyword })}>
        <select value={list.filters.group} onChange={(e) => list.changeFilters({ group: e.target.value })} className={`${inputCls} md:max-w-xs`}>
          <option value="">Tất cả nhóm</option>
          {groups?.map((g) => <option key={g} value={g}>{g}</option>)}
        </select>
      </SearchBar>

      <div className="rounded-lg border bg-white">
        {list.data?.items.map((item) => (
          <ContentRow key={`${item.id}-${item.value}`} item={item} onDone={done} onError={fail} />
        ))}
        {list.loading && !list.data && <p className="p-4 text-gray-500">Đang tải...</p>}
        {list.data?.items.length === 0 && <p className="p-4 text-gray-500">Không có nội dung nào.</p>}
      </div>
      <ListFooter list={list} />
    </div>
  );
}
