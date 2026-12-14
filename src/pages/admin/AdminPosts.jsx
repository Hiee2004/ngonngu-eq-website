import { useState } from "react";
import { Link } from "react-router-dom";
import api, { fileUrl } from "../../api/client";
import useAdminList from "../../hooks/useAdminList";
import useFetch from "../../hooks/useFetch";
import PageHeader from "../../components/admin/PageHeader";
import Notice from "../../components/admin/Notice";
import SearchBar from "../../components/admin/SearchBar";
import CategorySelect from "../../components/admin/CategorySelect";
import { pathOf } from "../../utils/categoryTree";
import ListFooter from "../../components/admin/ListFooter";
import { formatDate } from "../../utils/format";
import { btnDanger, btnGhost, btnPrimary, inputCls } from "../../utils/adminStyles";

export default function AdminPosts() {
  const list = useAdminList("/api/posts/admin", { keyword: "", categoryId: "", status: "" });
  const { data: categories } = useFetch("/api/categories/admin?module=post");
  const [notice, setNotice] = useState(null);

  const remove = async (post) => {
    if (!window.confirm(`Xoá bài "${post.title}"? Không thể khôi phục.`)) return;
    try {
      await api.del(`/api/posts/${post.id}`);
      setNotice({ type: "ok", text: "Đã xoá bài viết" });
      list.reload();
    } catch (err) {
      setNotice({ type: "error", text: err.message });
    }
  };

  return (
    <div>
      <PageHeader title="Bài viết">
        <Link to="/admin/posts/new" className={btnPrimary}>
          + Viết bài mới
        </Link>
      </PageHeader>
      <Notice notice={notice} onClose={() => setNotice(null)} />

      <SearchBar placeholder="Tìm theo tiêu đề..." onSearch={(keyword) => list.changeFilters({ keyword })}>
        <CategorySelect
          categories={categories ?? []}
          value={list.filters.categoryId}
          onChange={(categoryId) => list.changeFilters({ categoryId })}
          emptyLabel="Tất cả danh mục"
          className={`${inputCls} md:max-w-[240px]`}
        />
        <select value={list.filters.status} onChange={(e) => list.changeFilters({ status: e.target.value })} className={`${inputCls} md:max-w-[160px]`}>
          <option value="">Mọi trạng thái</option>
          <option value="published">Đã đăng</option>
          <option value="draft">Bản nháp</option>
        </select>
      </SearchBar>

      <div className="overflow-x-auto rounded-lg border bg-white">
        <table className="w-full min-w-[850px] text-sm">
          <thead className="bg-gray-50 text-left text-gray-600">
            <tr>
              <th className="p-2">Ảnh</th>
              <th className="p-2">Tiêu đề</th>
              <th className="p-2">Danh mục</th>
              <th className="p-2">Trạng thái</th>
              <th className="p-2">Ngày tạo</th>
              <th className="p-2" />
            </tr>
          </thead>
          <tbody>
            {list.data?.items.map((p) => (
              <tr key={p.id} className="border-t">
                <td className="p-2">
                  {p.thumbnail ? <img src={fileUrl(p.thumbnail)} alt="" className="h-12 w-20 rounded object-cover" /> : <div className="h-12 w-20 rounded bg-gray-100" />}
                </td>
                <td className="p-2">
                  <Link to={`/admin/posts/${p.id}`} className="font-semibold hover:text-navy">{p.title}</Link>
                </td>
                <td className="p-2" title="Chọn danh mục cha thì ra cả bài của danh mục con">
                  {pathOf(categories ?? [], p.categoryId).map((c) => c.name).join(" › ") || p.categoryName}
                </td>
                <td className="p-2">
                  {p.isPublished ? (
                    <span className="rounded-full bg-green-100 px-2 py-0.5 text-xs text-green-700">Đã đăng</span>
                  ) : (
                    <span className="rounded-full bg-gray-200 px-2 py-0.5 text-xs text-gray-600">Bản nháp</span>
                  )}
                </td>
                <td className="p-2">{formatDate(p.createdAt)}</td>
                <td className="whitespace-nowrap p-2 text-right">
                  {p.isPublished && (
                    <a href={`/bai-viet/${p.slug}`} target="_blank" rel="noreferrer" className="mr-2 text-sm text-navy underline">Xem</a>
                  )}
                  <Link to={`/admin/posts/${p.id}`} className={btnGhost}>Sửa</Link>{" "}
                  <button className={btnDanger} onClick={() => remove(p)}>Xoá</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {list.loading && !list.data && <p className="p-4 text-gray-500">Đang tải...</p>}
        {list.data?.items.length === 0 && <p className="p-4 text-gray-500">Không có bài viết nào.</p>}
      </div>
      <ListFooter list={list} />
    </div>
  );
}
