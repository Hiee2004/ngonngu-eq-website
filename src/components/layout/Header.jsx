import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { FaBars, FaCaretDown, FaSearch, FaTimes } from "react-icons/fa";
import useMenus from "../../hooks/useMenus";
import MenuLink from "../ui/MenuLink";
import ConsultModal from "../ui/ConsultModal";
import { useLang } from "../../i18n/LangContext";
import useSite from "../../hooks/useSite";
import { searchUrl } from "../../utils/cleanUrl";

export default function Header() {
  const { t } = useLang();
  const { info } = useSite(); // logo: admin > Cấu hình chung > Logo
  const menu = useMenus().header; // admin sửa ở /admin/menus
  const [open, setOpen] = useState(false); // menu điện thoại
  const [keyword, setKeyword] = useState("");
  const [consult, setConsult] = useState(false); // popup đăng ký tư vấn
  const navigate = useNavigate();
  const { pathname } = useLocation();

  useEffect(() => setOpen(false), [pathname]);

  const search = (e) => {
    e.preventDefault();
    if (keyword.trim()) navigate(searchUrl({ q: keyword.trim() }));
  };

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      {/* Thanh trên cùng: ô tìm kiếm (đã bỏ nút chọn ngôn ngữ) */}
      <div className="bg-sky">
        <div className="mx-auto flex h-[37px] max-w-7xl items-center justify-end gap-5 px-4">
          <form onSubmit={search} className="flex h-[29px] w-full max-w-[275px] items-center rounded-full bg-white pr-3 pl-4">
            <input
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              placeholder={t("Từ khóa")}
              className="w-full bg-transparent text-sm font-light outline-none placeholder:text-gray-400"
            />
            <button aria-label={t("Tìm kiếm")} className="icon-fx text-sky">
              <FaSearch />
            </button>
          </form>
        </div>
      </div>

      {/* Logo + menu */}
      <div className="mx-auto flex h-[75px] max-w-7xl items-center justify-between gap-6 px-4">
        <Link to="/" className="shrink-0">
          <span className="logo-shine" style={{ "--logo": `url("${info.logoUrl}")` }}><img src={info.logoUrl} alt={info.siteName} className="block h-[62px] w-auto" /></span>
        </Link>

        <nav className="hidden items-center gap-10 whitespace-nowrap xl:flex 2xl:gap-12">
          {menu.map((item) =>
            item.children?.length ? (
              <div key={item.label + item.url} className="group relative">
                <MenuLink url={item.url} className="nav-link flex items-center gap-1 py-[26px] font-light text-navy hover:text-sky">
                  {t(item.label)} <FaCaretDown className="text-sm" />
                </MenuLink>
                <div className="invisible absolute top-full left-0 min-w-56 translate-y-2 rounded-xl bg-white py-2 opacity-0 shadow-lg ring-1 ring-black/5 transition group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                  {item.children.map((c) => (
                    <MenuLink key={c.label + c.url} url={c.url} className="block px-5 py-2.5 font-light text-navy hover:bg-ice hover:text-sky">
                      {t(c.label)}
                    </MenuLink>
                  ))}
                </div>
              </div>
            ) : (
              <MenuLink key={item.label + item.url} url={item.url} className="nav-link py-[26px] font-light text-navy hover:text-sky">
                {t(item.label)}
              </MenuLink>
            ),
          )}
        </nav>

        <button type="button" onClick={() => setConsult(true)} className="hidden shrink-0 whitespace-nowrap btn-fx rounded-full bg-sky px-6 py-2 font-light text-white xl:inline-block">
          {t("Đăng ký tư vấn")}
        </button>

        <button type="button" onClick={() => setOpen(!open)} className="text-2xl text-navy xl:hidden" aria-label={t(open ? "Đóng menu" : "Mở menu")}>
          {open ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {/* Menu điện thoại */}
      {open && (
        <nav className="max-h-[70vh] overflow-y-auto border-t px-4 pb-4 xl:hidden">
          {menu.map((item) =>
            item.children?.length ? (
              <details key={item.label + item.url} className="border-b">
                <summary className="flex cursor-pointer list-none items-center justify-between py-3 text-navy">
                  {t(item.label)} <FaCaretDown />
                </summary>
                {item.children.map((c) => (
                  <MenuLink key={c.label + c.url} url={c.url} className="block py-2 pl-4 font-light text-navy">
                    {t(c.label)}
                  </MenuLink>
                ))}
              </details>
            ) : (
              <MenuLink key={item.label + item.url} url={item.url} className="block border-b py-3 text-navy">
                {t(item.label)}
              </MenuLink>
            ),
          )}
          <button type="button" onClick={() => { setOpen(false); setConsult(true); }} className="mt-4 block w-full rounded-full bg-sky py-3 text-center text-white">
            {t("Đăng ký tư vấn")}
          </button>
        </nav>
      )}
      <ConsultModal open={consult} onClose={() => setConsult(false)} />
    </header>
  );
}
