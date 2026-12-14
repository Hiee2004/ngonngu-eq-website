import { FaFacebookF, FaYoutube, FaTiktok, FaInstagram, FaTwitter, FaLinkedinIn, FaLink } from "react-icons/fa";
import { SiZalo } from "react-icons/si";

// Admin nhập "Icon" = một trong các khoá dưới đây
export const socialIcons = {
  facebook: FaFacebookF,
  youtube: FaYoutube,
  tiktok: FaTiktok,
  zalo: SiZalo,
  instagram: FaInstagram,
  twitter: FaTwitter,
  linkedin: FaLinkedinIn,
};

// Tên hiển thị trong ô chọn của admin
export const socialNames = {
  facebook: "Facebook",
  youtube: "YouTube",
  tiktok: "TikTok",
  zalo: "Zalo",
  instagram: "Instagram",
  twitter: "X (Twitter)",
  linkedin: "LinkedIn",
};

export function getSocialIcon(key) {
  return socialIcons[key?.toLowerCase()] || FaLink;
}
