import { useState } from "react";
import { Link } from "react-router-dom";
import api, { fileUrl } from "../../api/client";
import useAdminList from "../../hooks/useAdminList";
import useFetch from "../../hooks/useFetch";
import PageHeader from "../../components/admin/PageHeader";
import Notice from "../../components/admin/Notice";
import SearchBar from "../../components/admin/SearchBar";
import ListFooter from "../../components/admin/ListFooter";
import { CategoryOptions } from "../../components/admin/CategorySelect";
import { pathOf } from "../../utils/categoryTree";
import { catalogUrl } from "../../data/catalogModules";
import { btnDanger, btnGhost, btnPrimary, inputCls } from "../../utils/adminStyles";
import { clearCourseCache } from "../../hooks/useCourses";

// Danh sách Sản phẩm / Dự án trong admin. config lấy từ data/catalogModules.js
export default function AdminCatalog({ config }) {
  const list = useAdminList(`${config.api}/admin`, { keyword: "", categoryId: "", status: "" });
  const { data: categories } = useFetch(`/api/categories/admin?module=${config.module}`);
  const [notice, setNotice] = useState(null);

  const run = async (action, text) => {
    try {
      await action();
      clearCourseCache(); // web tải lại danh sách khoá học mới
      setNotice({ type: "ok", text });
      list.reload();
    } catch (err) {
      setNotice({ type: "error", text: err.message });
    }
  };

  const remove = (x) =>
    window.confirm(`Xoá ${config.item} "${x.title}"? Không thể khôi phục.`) &&
    run(() => api.del(`${config.api}/${x.id}`), `Đã xoá "${x.title}"`);

  const toggle = (x, field) =>
    run(
      () => api.put(`${config.api}/${x.id}/toggle?field=${field}`),
      field === "active" ? (x.isActive ? `Đã ẩn "${x.title}"` : `Đã hiện "${x.title}"`) : x.isFeatured ? "Đã bỏ nổi bật" : "Đã đánh dấu nổi bật"
    );

  return (
    <div>
      <PageHeader title={config.label}>
        <Link to={`/admin/categories?module=${config.module}`} className={btnGhost}>Danh mục {config.item}</Link>
        <Link to={`${config.admin}/new`} className={btnPrimary}>+ Thêm {config.item}</Link>
      </PageHeader>
      <Notice notice={notice} onClose={() => setNotice(null)} />

      <SearchBar placeholder="Tìm theo tên..." onSearch={(keyword) => list.changeFilters({ keyword })}>
        <select
          value={list.filters.categoryId}
          onChange={(e) => list.changeFilters({ categoryId: e.target.value })}
          className={`${inputCls} md:max-w-[240px]`}
        >
          <option value="">Tất cả danh mục</option>
          <option value="0">— Chưa phân loại —</option>
          <CategoryOptions categories={categories} />
        </select>
        <select value={list.filters.status} onChange={(e) => list.changeFilters({ status: e.target.value })} className={`${inputCls} md:max-w-[160px]`}>
          <option value="">Mọi trạng thái</option>
          <option value="active">Đang hiện</option>
          <option value="hidden">Đang ẩn</option>
          <option value="featured">Nổi bật</option>
        </select>
      </SearchBar>

      <div className="overflow-x-auto rounded-lg border bg-white">
        <table className="w-full min-w-[860px] text-sm">
          <thead className="bg-gray-50 text-left text-gray-600">
            <tr>
              <th className="w-10 p-2" />
              <th className="p-2">Ảnh</th>
              <th className="p-2">Tên</th>
              <th className="p-2">Danh mục</th>
              <th className="p-2">Thông tin</th>
              <th className="p-2">Trạng thái</th>
              <th className="p-2" />
            </tr>
          </thead>
          <tbody>
            {list.data?.items.map((x) => (
              <tr key={x.id} className="border-t hover:bg-gray-50">
                <td className="p-2 text-center">
                  <button
                    onClick={() => toggle(x, "featured")}
                    title={x.isFeatured ? "Bỏ nổi bật" : "Đánh dấu nổi bật"}
                    className={`text-xl transition hover:scale-125 ${x.isFeatured ? "text-rose" : "text-gray-300 hover:text-rose"}`}
                  >
                    {x.isFeatured ? "★" : "☆"}
                  </button>
                </td>
                <td className="p-2">
                  {x.thumbnail ? <img src={fileUrl(x.thumbnail)} alt="" className="h-12 w-20 rounded object-cover" /> : <div className="h-12 w-20 rounded bg-gray-100" />}
                </td>
                <td className="p-2">
                  <Link to={`${config.admin}/${x.id}`} className="font-semibold hover:text-navy">{x.title}</Link>
                </td>
                <td className="p-2">
                  {x.categoryId ? (
                    pathOf(categories ?? [], x.categoryId).map((c) => c.name).join(" › ") || x.categoryName
                  ) : (
                    <span className="text-gray-400">Chưa phân loại</span>
                  )}
                </td>
                <td className="p-2 text-gray-600">
                  {config.meta(x).map((m) => (
                    <p key={m.label}><span className="text-gray-400">{m.label}:</span> {m.value}</p>
                  ))}
                </td>
                <td className="p-2">
                  <button
                    onClick={() => toggle(x, "active")}
                    title="Bấm để đổi"
                    className={`rounded-full px-2 py-0.5 text-xs ${x.isActive ? "bg-green-100 text-green-700 hover:bg-green-200" : "bg-gray-200 text-gray-600 hover:bg-gray-300"}`}
                  >
                    {x.isActive ? "Đang hiện" : "Đang ẩn"}
                  </button>
                </td>
                <td className="whitespace-nowrap p-2 text-right">
                  {x.isActive && (
                    <a href={catalogUrl(config, x)} target="_blank" rel="noreferrer" className="mr-2 text-navy underline">Xem</a>
                  )}
                  <Link to={`${config.admin}/${x.id}`} className={btnGhost}>Sửa</Link>{" "}
                  <button className={btnDanger} onClick={() => remove(x)}>Xoá</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {list.loading && !list.data && <p className="p-4 text-gray-500">Đang tải...</p>}
        {list.data?.items.length === 0 && (
          <p className="p-4 text-gray-500">
            Không có {config.item} nào. <Link to={`${config.admin}/new`} className="text-navy underline">Thêm {config.item} đầu tiên</Link>
          </p>
        )}
      </div>
      <ListFooter list={list} />
    </div>
  );
}

