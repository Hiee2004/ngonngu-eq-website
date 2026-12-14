import { useState } from "react";
import { useOutletContext } from "react-router-dom";
import api from "../../api/client";
import useAdminList from "../../hooks/useAdminList";
import PageHeader from "../../components/admin/PageHeader";
import Notice from "../../components/admin/Notice";
import SearchBar from "../../components/admin/SearchBar";
import ListFooter from "../../components/admin/ListFooter";
import { formatDateTime } from "../../utils/format";
import { btnDanger, btnGhost, inputCls } from "../../utils/adminStyles";

export default function AdminContacts() {
  const list = useAdminList("/api/contacts", { keyword: "", status: "" });
  const { refreshUnread } = useOutletContext();
  const [notice, setNotice] = useState(null);

  const run = async (action, message) => {
    try {
      await action();
      if (message) setNotice({ type: "ok", text: message });
      list.reload();
      refreshUnread();
    } catch (err) {
      setNotice({ type: "error", text: err.message });
    }
  };

  return (
    <div>
      <PageHeader title="Đăng ký tư vấn" />
      <Notice notice={notice} onClose={() => setNotice(null)} />

      <SearchBar placeholder="Tìm theo tên, SĐT, email, lời nhắn..." onSearch={(keyword) => list.changeFilters({ keyword })}>
        <select value={list.filters.status} onChange={(e) => list.changeFilters({ status: e.target.value })} className={`${inputCls} md:max-w-[160px]`}>
          <option value="">Tất cả</option>
          <option value="unread">Chưa đọc</option>
          <option value="read">Đã đọc</option>
        </select>
      </SearchBar>

      <div className="space-y-3">
        {list.data?.items.map((c) => (
          <div key={c.id} className={`rounded-lg border bg-white p-4 ${c.isRead ? "" : "border-l-4 border-l-rose"}`}>
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="font-semibold">
                  {c.fullName} {!c.isRead && <span className="ml-1 rounded-full bg-rose px-2 py-0.5 text-xs text-white">Mới</span>}
                </p>
                <p className="text-sm text-gray-600">
                  <a href={`tel:${c.phone}`} className="text-navy">{c.phone}</a>
                  {c.email && (
                    <>
                      {" · "}
                      <a href={`mailto:${c.email}`} className="text-navy">{c.email}</a>
                    </>
                  )}
                  {c.grade && ` · ${c.grade}`}
                  {c.subject && ` · Môn: ${c.subject}`}
                </p>
                <p className="text-xs text-gray-400">{formatDateTime(c.createdAt + "Z")}</p>
              </div>
              <div className="flex gap-2">
                <button className={btnGhost} onClick={() => run(() => api.put(`/api/contacts/${c.id}/read?value=${!c.isRead}`))}>
                  {c.isRead ? "Đánh dấu chưa đọc" : "Đánh dấu đã đọc"}
                </button>
                <button className={btnDanger} onClick={() => window.confirm("Xoá đăng ký tư vấn này?") && run(() => api.del(`/api/contacts/${c.id}`), "Đã xoá")}>
                  Xoá
                </button>
              </div>
            </div>
            {c.message && <p className="mt-3 whitespace-pre-line rounded bg-gray-50 p-3 text-sm">{c.message}</p>}
          </div>
        ))}
        {list.loading && !list.data && <p className="text-gray-500">Đang tải...</p>}
        {list.data?.items.length === 0 && <p className="rounded-lg border bg-white p-4 text-gray-500">Chưa có đăng ký tư vấn nào.</p>}
      </div>
      <ListFooter list={list} />
    </div>
  );
}
