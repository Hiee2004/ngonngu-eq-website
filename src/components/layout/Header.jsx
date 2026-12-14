import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { FaBars, FaCaretDown, FaSearch, FaTimes } from "react-icons/fa";
import useMenus from "../../hooks/useMenus";
import MenuLink from "../ui/MenuLink";
import ConsultModal from "../ui/ConsultModal";
import { useLang } from "../../i18n/LangContext";
import useSite from "../../hooks/useSite";
import { searchUrl } from "../../utils/cleanUrl";

function FlagVN() {
  return (
    <svg viewBox="0 0 30 20" className="h-4 w-6" aria-label="Tiếng Việt">
      <rect width="30" height="20" fill="#DA251D" />
      <polygon points="15,4 16.76,9.43 22.47,9.43 17.85,12.79 19.61,18.21 15,14.86 10.39,18.21 12.15,12.79 7.53,9.43 13.24,9.43" fill="#FFFF00" />
    </svg>
  );
}

// Chọn ngôn ngữ: lá cờ + mũi tên, bấm ra danh sách Tiếng Việt / English
function LangSwitch({ lang, setLang }) {
  const [open, setOpen] = useState(false);
  const langs = [
    { code: "vi", label: "Tiếng Việt", Flag: FlagVN },
    { code: "en", label: "English", Flag: FlagEN },
  ];
  const Current = langs.find((l) => l.code === lang)?.Flag ?? FlagVN;
  return (
    <div className="relative" onMouseLeave={() => setOpen(false)}>
      {/* Viên trắng nổi trên thanh xanh: cờ + VI/EN + mũi tên */}
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="my-1 flex items-center gap-1.5 rounded-full bg-white py-1 pr-2 pl-1.5 text-sm font-bold text-navy shadow-[0_2px_8px_rgba(11,63,140,0.35)] ring-2 ring-white/60 transition hover:scale-105 hover:shadow-[0_0_14px_rgba(253,201,15,0.9)]"
        aria-label={lang === "en" ? "Choose language" : "Chọn ngôn ngữ"}
        aria-expanded={open}
      >
        <span className="overflow-hidden rounded-[3px] shadow-sm ring-1 ring-black/10"><Current /></span>
        {lang === "en" ? "EN" : "VI"}
        <FaCaretDown className={`text-sky transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      {open && (
        <div className="absolute top-full right-0 z-50 w-40 rounded-xl bg-white py-1 shadow-lg ring-1 ring-black/5">
          {langs.map(({ code, label, Flag }) => (
            <button
              key={code}
              type="button"
              onClick={() => {
                setLang(code);
                setOpen(false);
              }}
              className={`flex w-full items-center gap-3 px-4 py-2 text-left hover:bg-ice ${code === lang ? "font-semibold text-sky" : "font-light text-navy"}`}
            >
              <Flag /> {label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function FlagEN() {
  return (
    <svg viewBox="0 0 60 30" className="h-4 w-6" aria-label="English">
      <clipPath id="uk"><path d="M0,0 v30 h60 v-30 z" /></clipPath>
      <path d="M0,0 v30 h60 v-30 z" fill="#012169" />
      <path d="M0,0 L60,30 M60,0 L0,30" stroke="#fff" strokeWidth="6" clipPath="url(#uk)" />
      <path d="M0,0 L60,30 M60,0 L0,30" stroke="#C8102E" strokeWidth="3" clipPath="url(#uk)" />
      <path d="M30,0 v30 M0,15 h60" stroke="#fff" strokeWidth="10" />
      <path d="M30,0 v30 M0,15 h60" stroke="#C8102E" strokeWidth="6" />
    </svg>
  );
}

export default function Header() {
  const { lang, setLang, t } = useLang();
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
      {/* Thanh trên cùng: tìm kiếm + ngôn ngữ */}
      <div className="bg-sky">
        <div className="mx-auto flex h-11 max-w-7xl items-center justify-end gap-6 px-4">
          <form onSubmit={search} className="flex h-8 w-full max-w-sm items-center rounded-full bg-white pr-3 pl-5">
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
          <LangSwitch lang={lang} setLang={setLang} />
        </div>
      </div>

      {/* Logo + menu */}
      <div className="mx-auto flex h-24 max-w-7xl items-center justify-between gap-6 px-4">
        <Link to="/" className="shrink-0">
          <span className="logo-shine" style={{ "--logo": `url("${info.logoUrl}")` }}><img src={info.logoUrl} alt={info.siteName} className="block h-20 w-auto" /></span>
        </Link>

        <nav className="hidden items-center gap-5 whitespace-nowrap xl:flex 2xl:gap-9">
          {menu.map((item) =>
            item.children?.length ? (
              <div key={item.label + item.url} className="group relative">
                <MenuLink url={item.url} className="nav-link flex items-center gap-1 py-8 font-light text-navy hover:text-sky 2xl:text-lg">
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
              <MenuLink key={item.label + item.url} url={item.url} className="nav-link py-8 font-light text-navy hover:text-sky 2xl:text-lg">
                {t(item.label)}
              </MenuLink>
            ),
          )}
        </nav>

        <button type="button" onClick={() => setConsult(true)} className="hidden shrink-0 whitespace-nowrap btn-fx rounded-full bg-sky px-6 py-3 font-light text-white xl:inline-block 2xl:px-8 2xl:text-lg">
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
