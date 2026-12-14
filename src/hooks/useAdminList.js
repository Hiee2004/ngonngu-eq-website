import { useEffect, useState } from "react";
import { qs } from "../api/client";
import useFetch from "./useFetch";

// Danh sách có bộ lọc + phân trang cho trang admin
// const list = useAdminList("/api/slides/all", { keyword: "", position: "" });
// list.data.items, list.page, list.setPage, list.pageSize, list.setPageSize(20), list.filters, list.changeFilters({ keyword: "abc" }), list.reload()
export default function useAdminList(basePath, initialFilters = {}, defaultPageSize = 10) {
  const [filters, setFilters] = useState(initialFilters);
  const [page, setPage] = useState(1);
  const [pageSize, setSize] = useState(defaultPageSize);
  const result = useFetch(basePath + qs({ ...filters, page, pageSize }));

  // Xoá hết dòng của trang cuối -> lùi về trang trước
  const { data } = result;
  useEffect(() => {
    if (data && data.items.length === 0 && page > 1) setPage(page - 1);
  }, [data, page]);

  const changeFilters = (changes) => {
    setFilters((f) => ({ ...f, ...changes }));
    setPage(1);
  };

  // Đổi số dòng mỗi trang -> về trang 1
  const setPageSize = (size) => {
    setSize(size);
    setPage(1);
  };

  return { ...result, filters, changeFilters, page, setPage, pageSize, setPageSize };
}
