import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { staticPages } from "../data/staticPages";
import Breadcrumb from "../components/ui/Breadcrumb";
import useSite from "../hooks/useSite";
import { withUploads } from "../api/client";
import { useLang } from "../i18n/LangContext";

// Trang nội dung tĩnh theo đường dẫn: /chinh-sach-bao-mat, /co-so-vat-chat...
// Nội dung: admin > Nội dung > "Trang nội dung" (khoá page.<đường dẫn>); admin để trống / API lỗi -> nội dung mặc định trong data/staticPages.js
export default function StaticPage() {
  const { t } = useLang();
  const slug = useLocation().pathname.slice(1);
  const page = staticPages[slug];
  const { text } = useSite();
  useEffect(() => {
    if (page) document.title = `${page.title} | Ngôn ngữ và EQ`;
  }, [page]);
  if (!page) return null;
  return (
    <>
      <Breadcrumb items={[{ label: page.title }]} />
      <article className="reveal mx-auto max-w-4xl px-4 py-12">
        <p className="font-medium uppercase text-rose">{t(page.group)}</p>
        <h1 className="mt-2 text-3xl font-semibold uppercase text-navy md:text-4xl">{t(page.title)}</h1>
        <div className="rich-content mt-8" dangerouslySetInnerHTML={{ __html: withUploads(text(`page.${slug}`, page.content)) }} />
      </article>
    </>
  );
}
