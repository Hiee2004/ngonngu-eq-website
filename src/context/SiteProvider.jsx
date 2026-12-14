import { useCallback, useEffect, useState } from "react";
import api, { fileUrl } from "../api/client";
import SiteContext from "./SiteContext";

// Gọi API 1 lần khi mở web, rồi chia sẻ cho Header, Footer, các section...
export default function SiteProvider({ children }) {
  const [site, setSite] = useState({ config: {}, socialLinks: [], contents: {}, loaded: false });

  const load = useCallback(async () => {
    const [configRes, contents] = await Promise.all([
      api.get("/api/siteconfig").catch(() => null),
      api.get("/api/sitecontents").catch(() => ({})),
    ]);
    setSite({
      config: configRes?.config ?? {},
      socialLinks: configRes?.socialLinks ?? [],
      contents: contents ?? {},
      loaded: true,
    });
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  // Biểu tượng trên tab + mô tả trang chủ cho Google, lấy theo Cấu hình chung
  const { faviconUrl, metaDescription } = site.config;
  useEffect(() => {
    if (faviconUrl) headTag("link[rel~='icon']", "link", { rel: "icon" }).href = fileUrl(faviconUrl);
    if (metaDescription) headTag("meta[name='description']", "meta", { name: "description" }).content = metaDescription;
  }, [faviconUrl, metaDescription]);

  return <SiteContext.Provider value={{ ...site, reload: load }}>{children}</SiteContext.Provider>;
}

// Lấy thẻ trong <head>, chưa có thì tạo
function headTag(selector, tag, attrs) {
  let el = document.head.querySelector(selector);
  if (!el) {
    el = Object.assign(document.createElement(tag), attrs);
    document.head.appendChild(el);
  }
  return el;
}
