import { useContext, useMemo } from "react";
import SiteContext from "../context/SiteContext";
import { fileUrl } from "../api/client";
import { company, contact } from "../data/home";
import { contactPage } from "../data/pages";

// Giá trị mặc định khi API chưa trả lời / bị lỗi, hoặc admin để trống ô đó -> web không bị trống
const fallback = {
  siteName: "Ngôn ngữ và EQ",
  logoUrl: "/uploads/media/logo-59860055.png",
  footerLogoUrl: "/uploads/media/footer-logo-984b20fa.png",
  faviconUrl: "/uploads/media/logo-59860055.png",
  companyName: company.name,
  taxCode: company.taxCode,
  hotline: contact.hotlines.join(", "),
  email: contactPage.email,
  address: contactPage.address,
  workingHours: "",
  zalo: contact.zalo,
  messenger: contact.messenger,
  fanpage: company.fanpage,
  mapEmbed: contactPage.map,
};
const fallbackSocials = company.socials.map((s) => ({ icon: s.name, name: s.name, url: s.url }));

// "0123.456.789, 0123.987.000" -> ["0123.456.789", "0123.987.000"]
const splitPhones = (text) => (text || "").split(/[,;\n]|\s[-–]\s/).map((p) => p.trim()).filter(Boolean);
// Zalo: admin nhập số điện thoại hoặc dán link zalo.me
const zaloLink = (v) => (!v ? "" : /^https?:\/\//i.test(v) ? v : `https://zalo.me/${v.replace(/\D/g, "")}`);
export const telLink = (phone) => `tel:${phone.replace(/[^\d+]/g, "")}`;

// const { config, socialLinks, text, info } = useSite();
// - config / socialLinks: dữ liệu gốc từ API (trang admin dùng)
// - info: thông tin đã ghép mặc định, dùng ở web: info.hotlines, info.zaloUrl, info.logoUrl, info.socials...
// - text("about.title", "Chữ mặc định") -> lấy nội dung từ admin, chưa có thì dùng chữ mặc định
export default function useSite() {
  const site = useContext(SiteContext);
  const info = useMemo(() => {
    const merged = { ...fallback };
    for (const [k, v] of Object.entries(site.config ?? {})) if (v !== null && v !== "") merged[k] = v;
    const apiOk = site.loaded && site.config && Object.keys(site.config).length > 0;
    return {
      ...merged,
      logoUrl: fileUrl(merged.logoUrl),
      footerLogoUrl: fileUrl(merged.footerLogoUrl),
      faviconUrl: fileUrl(merged.faviconUrl),
      hotlines: splitPhones(merged.hotline),
      zaloUrl: zaloLink(merged.zalo),
      // API trả lời được thì dùng đúng danh sách admin (kể cả khi đã tắt hết); lỗi thì dùng mặc định
      socials: apiOk ? (site.socialLinks ?? []).filter((s) => s.isActive !== false && s.url) : fallbackSocials,
    };
  }, [site.config, site.socialLinks, site.loaded]);
  const text = (key, fallbackText = "") => site.contents[key] || fallbackText;
  return { ...site, text, info };
}
