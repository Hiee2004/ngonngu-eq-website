import { useState } from "react";
import api from "../../api/client";
import useAdminList from "../../hooks/useAdminList";
import useSite from "../../hooks/useSite";
import { getSocialIcon, socialIcons, socialNames } from "../../data/socialIcons";
import { btnDanger, btnGhost, btnPrimary, inputCls } from "../../utils/adminStyles";
import Notice from "./Notice";
import SearchBar from "./SearchBar";
import ListFooter from "./ListFooter";

const emptyLink = { name: "", url: "", icon: "facebook", sortOrder: 0, isActive: true };
const iconKeys = Object.keys(socialIcons);

function LinkFields({ value, onChange }) {
  const Icon = getSocialIcon(value.icon);
  return (
    <>
      <td className="p-2">
        <div className="flex items-center gap-2">
          <Icon className="shrink-0 text-xl text-navy" />
          <select value={value.icon || ""} onChange={(e) => onChange({ ...value, icon: e.target.value })} className={inputCls}>
            {iconKeys.map((k) => (
              <option key={k} value={k}>
                {socialNames[k] || k}
              </option>
            ))}
          </select>
        </div>
      </td>
      <td className="p-2">
        <input value={value.name} onChange={(e) => onChange({ ...value, name: e.target.value })} className={inputCls} placeholder="Facebook" />
      </td>
      <td className="p-2">
        <input value={value.url} onChange={(e) => onChange({ ...value, url: e.target.value })} className={inputCls} placeholder="https://..." />
      </td>
      <td className="p-2">
        <input type="number" value={value.sortOrder} onChange={(e) => onChange({ ...value, sortOrder: Number(e.target.value) })} className={`${inputCls} w-20`} />
      </td>
      <td className="p-2 text-center">
        <input type="checkbox" checked={value.isActive} onChange={(e) => onChange({ ...value, isActive: e.target.checked })} className="h-4 w-4 accent-navy" />
      </td>
    </>
  );
}

function LinkRow({ link, onSaved, onError }) {
  const [value, setValue] = useState(link);
  const [busy, setBusy] = useState(false);

  const run = async (action, message) => {
    setBusy(true);
    try {
      await action();
      onSaved(message);
    } catch (err) {
      onError(err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <tr className="border-t">
      <LinkFields value={value} onChange={setValue} />
      <td className="whitespace-nowrap p-2 text-right">
        <button disabled={busy} className={btnGhost} onClick={() => run(() => api.put(`/api/sociallinks/${link.id}`, value), "Đã lưu")}>
          Lưu
        </button>{" "}
        <button
          disabled={busy}
          className={btnDanger}
          onClick={() => window.confirm(`Xoá link "${link.name}"?`) && run(() => api.del(`/api/sociallinks/${link.id}`), "Đã xoá")}
        >
          Xoá
        </button>
      </td>
    </tr>
  );
}

// Quản lý link MXH (dùng ở trang Link MXH và tab "Mạng xã hội" của Cấu hình chung)
export default function SocialLinksManager() {
  const list = useAdminList("/api/sociallinks", { keyword: "" });
  const site = useSite();
  const [newLink, setNewLink] = useState(emptyLink);
  const [notice, setNotice] = useState(null);

  const done = (text) => {
    setNotice({ type: "ok", text });
    list.reload();
    site.reload(); // cập nhật Header / Footer
  };
  const fail = (text) => setNotice({ type: "error", text });

  const create = async () => {
    try {
      await api.post("/api/sociallinks", newLink);
      setNewLink(emptyLink);
      done("Đã thêm link");
    } catch (err) {
      fail(err.message);
    }
  };

  return (
    <div>
      <Notice notice={notice} onClose={() => setNotice(null)} />
      <SearchBar placeholder="Tìm theo tên hoặc đường dẫn..." onSearch={(keyword) => list.changeFilters({ keyword })} />

      <div className="overflow-x-auto rounded-lg border bg-white">
        <table className="w-full min-w-[800px] text-sm">
          <thead className="bg-gray-50 text-left text-gray-600">
            <tr>
              <th className="p-2">Icon</th>
              <th className="p-2">Tên</th>
              <th className="p-2">Đường dẫn</th>
              <th className="p-2">Thứ tự</th>
              <th className="p-2 text-center">Hiện</th>
              <th className="p-2" />
            </tr>
          </thead>
          <tbody>
            <tr className="bg-ice/50">
              <LinkFields value={newLink} onChange={setNewLink} />
              <td className="p-2 text-right">
                <button className={btnPrimary} onClick={create}>
                  + Thêm
                </button>
              </td>
            </tr>
            {list.data?.items.map((link) => (
              <LinkRow key={`${link.id}-${link.url}-${link.sortOrder}-${link.isActive}`} link={link} onSaved={done} onError={fail} />
            ))}
          </tbody>
        </table>
        {list.loading && !list.data && <p className="p-4 text-gray-500">Đang tải...</p>}
        {list.data?.items.length === 0 && <p className="p-4 text-gray-500">Không có link nào.</p>}
      </div>
      <ListFooter list={list} />
    </div>
  );
}
