import { Link } from "react-router-dom";
import { categoryPath, usePostCategories } from "../../utils/postApi";
import { useLang } from "../../i18n/LangContext";
import { postsUrl } from "../../utils/cleanUrl";

// Cột chuyên mục bên phải: chuyên mục gốc, chuyên mục con thụt vào
export default function CategorySidebar({ active }) {
  const { t } = useLang();
  const postCategories = usePostCategories();
  const activeRoot = categoryPath(postCategories, active)[0]?.id;
  const roots = postCategories.filter((c) => c.parentId == null);
  const item = (c, sub) => (
    <Link
      key={c.id}
      to={postsUrl({ category: c.slug })}
      className={`block rounded-lg py-2 transition ${sub ? "pr-3 pl-8 text-base" : "px-3 text-lg"} ${c.slug === active ? "bg-sky text-white" : "text-navy hover:bg-ice"}`}
    >
      {t(c.name)}
    </Link>
  );
  return (
    <aside className="h-fit rounded-2xl bg-ice/60 p-5 lg:sticky lg:top-6">
      <h2 className="mb-3 text-xl font-semibold uppercase text-navy">{t("Chuyên mục")}</h2>
      <nav className="space-y-1">
        {item({ id: 0, name: "Tất cả bài viết", slug: "" }, false)}
        {roots.map((r) => [item(r, false), ...(r.id === activeRoot ? postCategories.filter((c) => c.parentId === r.id).map((c) => item(c, true)) : [])])}
      </nav>
    </aside>
  );
}
