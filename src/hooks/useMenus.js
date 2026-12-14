import { useEffect, useState } from "react";
import api from "../api/client";
import { company, menu } from "../data/home";

// Menu đầu trang + 2 cột link chân trang, admin sửa ở /admin/menus.
// Tải 1 lần cho cả web; API lỗi -> dùng menu mặc định trong data/home.js.
const toLocal = (items) => items.map((x) => ({ label: x.label, url: x.to, children: toLocal(x.children ?? []) }));
const fallback = { header: toLocal(menu), quick: toLocal(company.quickLinks), policy: toLocal(company.policies) };

let cache = null;
let pending = null;
const listeners = new Set();

export function clearMenuCache() {
  cache = null;
  pending = null;
}

function load() {
  pending ??= api.get("/api/menus")
    .then((m) => ({ header: m.header ?? [], quick: m.quick ?? [], policy: m.policy ?? [] }))
    .catch(() => fallback)
    .then((m) => {
      cache = m;
      listeners.forEach((fn) => fn(m));
      return m;
    });
  return pending;
}

export default function useMenus() {
  const [menus, setMenus] = useState(cache ?? fallback);
  useEffect(() => {
    listeners.add(setMenus);
    if (cache) setMenus(cache);
    else load();
    return () => listeners.delete(setMenus);
  }, []);
  return menus;
}

// Link ngoài (https://...) mở tab mới
export const isExternal = (url) => /^https?:\/\//i.test(url);
