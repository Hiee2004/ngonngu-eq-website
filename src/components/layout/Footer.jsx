import { useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import { FaClock, FaEnvelope, FaPaperPlane, FaPhoneAlt } from "react-icons/fa";
import { company } from "../../data/home";
import { useLang } from "../../i18n/LangContext";
import useSite, { telLink } from "../../hooks/useSite";
import useMenus from "../../hooks/useMenus";
import MenuLink from "../ui/MenuLink";
import { SCENE_PAGES } from "../ui/FooterScene";
import { getSocialIcon } from "../../data/socialIcons";

// Theo thiết kế: chữ trắng, tiêu đề cột không gạch chân, link có đường kẻ trắng
const colTitle = "footer-title mb-3 text-lg font-semibold uppercase text-white";
const colLink = "footer-link border-b border-white/80 py-2 text-[17px] leading-[25px] font-light text-white";
const contactIcon = "mt-1.5 shrink-0 text-sm transition-transform duration-300 group-hover:scale-125 group-hover:text-sun";

export default function Footer() {
  const { t } = useLang();
  const menus = useMenus(); // cột Link nhanh / Chính sách: admin > Menu
  const { info, text } = useSite(); // logo, công ty, liên hệ, fanpage, mạng xã hội: admin > Cấu hình chung
  // Cuộn tới chân trang thì 4 cột lần lượt trượt lên (giống Camel, chạy lại mỗi lần đổi trang)
  const { pathname } = useLocation();
  const gridRef = useRef(null);
  useEffect(() => {
    const el = gridRef.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) return el.classList.add("is-visible");
    el.classList.remove("is-visible");
    let io;
    const timer = setTimeout(() => {
      io = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("is-visible");
          io.disconnect();
        }
      }, { threshold: 0.15 });
      io.observe(el);
    }, 300);
    return () => {
      clearTimeout(timer);
      io?.disconnect();
    };
  }, [pathname]);

  // Trang Đội ngũ giáo viên / Lịch khai giảng tự có tranh sách + đồi + sóng ngay phía trên (FooterScene): không vẽ sóng riêng
  const ownWave = !SCENE_PAGES.includes(pathname);

  return (
    <footer className={`relative bg-sky ${ownWave ? "mt-[120px]" : ""}`}> {/* chừa đủ chỗ cho dải sóng cao 120px, không đè lên nội dung */}
      {/* Đường sóng phía trên */}
      {ownWave && (
        <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className="absolute -top-[119px] left-0 h-[120px] w-full" aria-hidden="true">
          <path d="M0,70 C400,-10 900,20 1440,40 L1440,120 L0,120 Z" fill="#e1f4fd" />
          <path d="M0,95 C420,25 980,140 1440,55 L1440,120 L0,120 Z" fill="#00aeef" />
          <path d="M0,95 C420,25 980,140 1440,55" fill="none" stroke="#ffffff" strokeOpacity="0.6" strokeWidth="1.5" />
        </svg>
      )}

      {/* 4 cột rộng theo tỉ lệ thiết kế (416 / 188 / 393 / phần còn lại trên khung 1188px) */}
      <div ref={gridRef} className="footer-reveal mx-auto grid max-w-7xl gap-10 px-4 pt-10 pb-10 md:grid-cols-2 lg:grid-cols-[416fr_188fr_393fr_191fr] lg:gap-0">
        <div className="text-white lg:pr-10">
          {/* Logo giữ nguyên màu gốc: file có nền xanh đặc, thêm bộ lọc màu / vệt sáng sẽ lộ khung khác màu nền chân trang */}
          <Link to="/" className="inline-block">
            <img src={info.footerLogoUrl} alt={info.companyName || info.siteName} className="block h-14 w-auto transition-transform duration-500 hover:scale-105" />
          </Link>
          {/* max-w: xuống dòng như thiết kế "CÔNG TY CỔ PHẦN SÁCH / CÁNH CAM" */}
          {info.companyName && <h3 className="mt-5 max-w-[300px] text-[22px] leading-tight font-semibold uppercase">{t(info.companyName)}</h3>}
          {info.taxCode && <p className="mt-2 text-[17px] font-light">MST: {info.taxCode}</p>}
          <ul className="mt-4 space-y-1.5 text-[17px] font-light">
            <li className="group flex gap-2">
              <FaPaperPlane className={contactIcon} />
              <span><b className="font-semibold">{t("Địa chỉ:")}</b> {info.address}</span>
            </li>
            <li className="group flex gap-2">
              <FaPhoneAlt className={contactIcon} />
              <span><b className="font-semibold">Hotline:</b>{" "}
                {info.hotlines.map((p, i) => (
                  <span key={p}>{i > 0 && " - "}<a href={telLink(p)} className="hover:text-sun">{p}</a></span>
                ))}
              </span>
            </li>
            <li className="group flex gap-2">
              <FaEnvelope className={contactIcon} />
              <span><b className="font-semibold">Email:</b> <a href={`mailto:${info.email}`} className="hover:text-sun">{info.email}</a></span>
            </li>
            {info.workingHours && (
              <li className="group flex gap-2">
                <FaClock className={contactIcon} />
                <span><b className="font-semibold">{t("Giờ làm việc:")}</b> {info.workingHours}</span>
              </li>
            )}
          </ul>
        </div>

        {/* đường kẻ dưới link rộng như thiết kế: cột Link nhanh ~130px, cột Chính sách ~305px.
            lg:mt-[76px]: 3 cột bên phải bắt đầu ngang tên công ty (dưới logo) như thiết kế */}
        <div className="lg:mt-[76px] lg:w-fit lg:min-w-[130px] lg:whitespace-nowrap">
          <h4 className={colTitle}>{t("Link nhanh")}</h4>
          {menus.quick.map((l) => (
            <MenuLink key={l.label + l.url} url={l.url} className={`${colLink} last:border-0`}>{t(l.label)}</MenuLink>
          ))}
        </div>

        <div className="lg:mt-[76px] lg:max-w-[305px]">
          <h4 className={colTitle}>{t("Chính sách")}</h4>
          {menus.policy.map((l) => (
            <MenuLink key={l.label + l.url} url={l.url} className={`${colLink} last:border-0`}>{t(l.label)}</MenuLink>
          ))}
        </div>

        <div className="lg:mt-[76px]">
          <h4 className={colTitle}>Fanpage</h4>
          {info.fanpage ? (
            <iframe
              src={`https://www.facebook.com/plugins/page.php?href=${encodeURIComponent(info.fanpage)}&tabs=&width=194&height=100&small_header=true&adapt_container_width=true&hide_cover=false&show_facepile=false`}
              title="Fanpage Facebook"
              loading="lazy"
              className="h-[100px] w-full max-w-[194px] rounded border-0 bg-white"
            />
          ) : (
            <div className="h-[100px] w-full max-w-[194px] rounded bg-gray-300/80" />
          )}
          {info.socials.length > 0 && <h4 className={`${colTitle} mt-8`}>{t("Mạng xã hội")}</h4>}
          <div className="flex flex-wrap gap-3">
            {info.socials.map((s) => {
              const Icon = getSocialIcon(s.icon);
              return (
                <a key={s.id ?? s.url} href={s.url} target="_blank" rel="noreferrer" aria-label={s.name} className="btn-fx flex h-9 w-9 items-center justify-center rounded-full bg-navy text-white shadow hover:bg-white hover:text-navy">
                  <Icon />
                </a>
              );
            })}
          </div>
        </div>
      </div>

      <div className="border-t border-white/70 py-4 text-center text-[15px] font-light text-white">{text("footer.copyright", company.copyright)}</div>
    </footer>
  );
}
