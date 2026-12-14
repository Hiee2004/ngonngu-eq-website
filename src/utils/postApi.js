import { useEffect, useState } from "react";
import api, { fileUrl, qs, withUploads } from "../api/client";
import { categories as staticCategories, posts as staticPosts } from "../data/posts";
import { fallbackTeachers } from "../hooks/useTeachers";
import { normalize } from "./text";

// Bài viết + chuyên mục: đọc từ API (admin > Bài viết, Danh mục).
// API lỗi / chưa chạy -> dùng dữ liệu tĩnh trong data/posts.js để web vẫn hiện được.

// Tài liệu / đề thi có trang riêng (Kho tài liệu) -> bài thuộc các chuyên mục này chuyển sang /tai-lieu/...
const MATERIAL_ROOTS = ["tai-lieu", "de-thi"];

export const formatDate = (iso) => (iso ?? "").slice(0, 10).split("-").reverse().join("/");

const toItem = (p) => ({ ...p, thumbnail: p.thumbnail ? fileUrl(p.thumbnail) : null });

// ===== Chuyên mục: tải 1 lần, dùng chung =====
let catCache = null;
let catPending = null;
const toCat = (c) => ({ id: c.id, name: c.name, slug: c.slug, parentId: c.parentId ?? null });

export function usePostCategories() {
  const [cats, setCats] = useState(catCache ?? staticCategories);
  useEffect(() => {
    if (catCache) return;
    catPending ??= api.get("/api/categories?module=post").then((res) => res.map(toCat)).catch(() => staticCategories);
    let alive = true;
    catPending.then((res) => {
      catCache = res;
      if (alive) setCats(res);
    });
    return () => { alive = false; };
  }, []);
  return cats;
}

// Chuyên mục gốc -> ... -> chuyên mục đang chọn (làm breadcrumb, mở nhánh con ở cột bên)
export function categoryPath(cats, slug) {
  const byId = Object.fromEntries(cats.map((c) => [c.id, c]));
  const out = [];
  let c = cats.find((x) => x.slug === slug);
  while (c && out.length < 10) {
    out.unshift(c);
    c = byId[c.parentId];
  }
  return out;
}

// ===== Dữ liệu tĩnh dự phòng (cùng dạng với API) =====
const staticById = Object.fromEntries(staticCategories.map((c) => [c.id, c]));
const withCategory = (p) => ({ ...p, categoryName: staticById[p.categoryId]?.name, categorySlug: staticById[p.categoryId]?.slug });

function familyIds(slug) {
  const root = staticCategories.find((c) => c.slug === slug);
  if (!root) return null;
  const ids = [root.id];
  for (let i = 0; i < ids.length; i++) staticCategories.filter((c) => c.parentId === ids[i]).forEach((c) => ids.push(c.id));
  return ids;
}

function localList({ category = "", keyword = "", page = 1, pageSize = 9 }) {
  let items = [...staticPosts].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  if (category) {
    const ids = familyIds(category);
    items = ids ? items.filter((p) => ids.includes(p.categoryId)) : [];
  }
  if (keyword) {
    const k = normalize(keyword);
    items = items.filter((p) => normalize(p.title + " " + p.summary).includes(k));
  }
  const total = items.length;
  return { items: items.slice((page - 1) * pageSize, page * pageSize).map(withCategory), total, totalPages: Math.ceil(total / pageSize) };
}

function localDetail(slug) {
  const post = staticPosts.find((p) => p.slug === slug);
  if (!post) return null;
  const same = staticPosts.filter((p) => p.categoryId === post.categoryId).sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  const i = same.findIndex((p) => p.id === post.id);
  const art = post.article;
  const t = fallbackTeachers.find((x) => x.slug === art?.author);
  return {
    ...withCategory(post),
    related: same.filter((p) => p.id !== post.id).slice(0, 4).map(withCategory),
    newer: same[i - 1] ?? null,
    older: same[i + 1] ?? null,
    author: t ? { slug: t.slug, name: t.name, role: t.role, image: t.image } : null,
    keyPoints: art?.keyPoints ?? [],
    event: art?.event ?? null,
    gallery: art?.gallery ?? [],
    isMaterial: !!post.material,
  };
}

// ===== Danh sách bài: GET /api/posts?category=&keyword=&page=&pageSize= =====
// Trả về null khi đang tải
export function usePosts({ category = "", keyword = "", page = 1, pageSize = 9, skip = false } = {}) {
  const key = qs({ category, keyword, page, pageSize });
  const [state, setState] = useState({ key: null, data: null });
  useEffect(() => {
    if (skip) return;
    let alive = true;
    api.get(`/api/posts${key}`)
      .then((res) => ({ ...res, items: res.items.map(toItem) }))
      .catch(() => localList({ category, keyword, page, pageSize }))
      .then((data) => alive && setState({ key, data }));
    return () => { alive = false; };
  }, [key, skip]); // eslint-disable-line react-hooks/exhaustive-deps
  return state.key === key ? state.data : null;
}

// ===== Chi tiết bài: GET /api/posts/{slug} =====
// undefined = đang tải, null = không có bài
export function usePost(slug) {
  const [state, setState] = useState({ slug: null, post: undefined });
  useEffect(() => {
    let alive = true;
    api.get(`/api/posts/${encodeURIComponent(slug)}`)
      .then((p) => ({
        ...toItem(p),
        content: withUploads(p.content ?? ""),
        related: (p.related ?? []).map(toItem),
        author: p.author ? { slug: p.author.slug, name: p.author.name, role: p.author.role ?? "", image: fileUrl(p.author.imageUrl) } : null,
        gallery: (p.gallery ?? []).map(fileUrl),
        isMaterial: false, // xét theo chuyên mục ở trang chi tiết
      }))
      .catch((err) => (err?.status === 404 ? null : localDetail(slug)))
      .then((post) => alive && setState({ slug, post }));
    return () => { alive = false; };
  }, [slug]);
  return state.slug === slug ? state.post : undefined;
}

export const isMaterialCategory = (cats, slug) => MATERIAL_ROOTS.includes(categoryPath(cats, slug)[0]?.slug);
