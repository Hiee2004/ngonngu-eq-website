import { useEffect, useState } from "react";
import { FaSearch } from "react-icons/fa";
import CategorySidebar from "../components/posts/CategorySidebar";
import PostCard from "../components/posts/PostCard";
import Breadcrumb from "../components/ui/Breadcrumb";
import Pagination from "../components/ui/Pagination";
import { categoryPath, usePostCategories, usePosts } from "../utils/postApi";
import { useLang } from "../i18n/LangContext";
import NotFoundText from "../components/ui/NotFoundText";
import { postSpec, postsUrl, useCleanParams } from "../utils/cleanUrl";

// /bai-viet/chuyen-muc/hoat-dong/tim/eq/trang/2  (URL gọn, xem utils/cleanUrl.js)
export default function PostList() {
  const { t } = useLang();
  const [params, setParams, invalid] = useCleanParams("/bai-viet", postSpec);
  const category = params.get("category") || "";
  const keyword = params.get("keyword") || "";
  const page = Number(params.get("page")) || 1;
  const [search, setSearch] = useState(keyword);
  useEffect(() => setSearch(keyword), [keyword]);

  const data = usePosts({ category, keyword, page, pageSize: 6 }); // null = đang tải
  const path = categoryPath(usePostCategories(), category);
  const title = path.at(-1)?.name || "Bài viết";

  const update = (changes) => {
    const next = { category, keyword, page, ...changes };
    const clean = {};
    Object.entries(next).forEach(([k, v]) => {
      if (v && !(k === "page" && v === 1)) clean[k] = v;
    });
    setParams(clean);
    window.scrollTo({ top: 0, behavior: "instant" });
  };

  if (invalid === "wait") return <div className="min-h-[60vh]" aria-busy="true" />; // đang đọc ?s=mã
  if (invalid) return <NotFoundText back="/bai-viet" label="Quay lại danh sách bài viết" />; // URL bị sửa / sai định dạng
  return (
    <>
      <Breadcrumb
        items={[
          { label: "Góc học tập", to: "/goc-hoc-tap" },
          { label: "Bài viết", to: "/bai-viet" },
          ...path.map((c) => ({ label: c.name, to: postsUrl({ category: c.slug }) })),
        ]}
      />
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 lg:grid-cols-[1fr_300px]">
        <div>
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <h1 className="text-3xl font-semibold uppercase text-navy md:text-4xl">{t(title)}</h1>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                update({ keyword: search.trim(), page: 1 });
              }}
              className="flex h-12 w-full items-center rounded-full border border-sky/50 bg-white pr-1 pl-5 md:w-80"
            >
              <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder={t("Tìm bài viết...")} className="min-w-0 flex-1 font-light outline-none" />
              <button className="flex h-10 w-10 items-center justify-center rounded-full bg-sky text-white" aria-label={t("Tìm")}>
                <FaSearch />
              </button>
            </form>
          </div>

          {keyword && (
            <p className="mt-4 font-light">
              {t("Kết quả cho")} “<b>{keyword}</b>”: {data?.total ?? "..."} {t("bài")}.{" "}
              <button className="text-sky underline" onClick={() => update({ keyword: "", page: 1 })}>{t("Xoá tìm kiếm")}</button>
            </p>
          )}
          {data?.items.length === 0 && <p className="mt-8 font-light">{t("Chưa có bài viết nào.")}</p>}

          <div className="reveal-stagger mt-8 grid gap-8 sm:grid-cols-2 xl:grid-cols-3">
            {data ? data.items.map((p) => <PostCard key={p.id} post={p} />) : [1, 2, 3].map((i) => <div key={i} className="h-80 animate-pulse rounded-xl bg-ice" aria-busy="true" />)}
          </div>
          {data && <Pagination page={page} totalPages={data.totalPages} onChange={(p) => update({ page: p })} />}
        </div>
        <CategorySidebar active={category} />
      </div>
    </>
  );
}
