import mapSrc from "../../../utils/mapSrc";
import { API_URL } from "../../../api/client";

// 1234567 -> "1,2 MB"
export function formatSize(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / 1024 / 1024).toFixed(1).replace(".", ",")} MB`;
}

// Link đầy đủ để sao chép / mở
export const absoluteUrl = (url) => (url.startsWith("/uploads/") ? (API_URL || location.origin) + url : url);

// Nguồn mã nhúng được phép (khớp với HtmlCleaner.cs ở API)
const TRUSTED = [
  ["www.youtube.com", "/embed/"],
  ["youtube.com", "/embed/"],
  ["www.youtube-nocookie.com", "/embed/"],
  ["player.vimeo.com", "/video/"],
  ["www.google.com", "/maps/"],
  ["maps.google.com", ""],
  ["www.facebook.com", "/plugins/"],
  ["www.tiktok.com", "/embed/"],
  ["docs.google.com", ""],
];
export const TRUSTED_TEXT = "YouTube, Vimeo, Google Maps, Facebook, TikTok, Google Docs";

export function isTrustedEmbed(src) {
  try {
    const u = new URL(src);
    return u.protocol === "https:" && TRUSTED.some(([host, path]) => u.hostname === host && u.pathname.startsWith(path));
  } catch {
    return false;
  }
}

// Admin dán link bình thường (YouTube, Vimeo, Google Maps) hoặc mã <iframe> -> trả về HTML iframe an toàn, hoặc { error }
export function buildEmbed(input) {
  const text = input.trim();
  const yt = text.match(/^https?:\/\/(?:www\.)?(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/shorts\/)([\w-]{6,})/);
  if (yt) return { html: iframe(`https://www.youtube.com/embed/${yt[1]}`, 450) };

  const vimeo = text.match(/^https?:\/\/(?:www\.)?vimeo\.com\/(\d+)/);
  if (vimeo) return { html: iframe(`https://player.vimeo.com/video/${vimeo[1]}`, 450) };

  // Link Google Maps (trang địa điểm hoặc khung nhìn) -> bản đồ nhúng
  if (/^https:\/\/(www\.)?google\.[a-z.]+\/maps|^https:\/\/maps\.google\./.test(text)) {
    const src = mapSrc(text);
    if (!src) return { error: "Không đọc được link bản đồ này. Hãy mở địa điểm trên Google Maps rồi copy đường dẫn đầy đủ." };
    return { html: iframe(src, 400) };
  }

  // Link thường của nguồn được phép (Google Docs, Facebook plugin...) -> nhúng thẳng
  if (/^https:\/\//.test(text) && isTrustedEmbed(text)) return { html: iframe(text, 450) };

  const doc = new DOMParser().parseFromString(text, "text/html");
  const frame = doc.querySelector("iframe");
  if (!frame) return { error: `Không nhận ra link này. Hãy dán link Google Maps, YouTube, Vimeo... (${TRUSTED_TEXT}).` };
  const src = frame.getAttribute("src") ?? "";
  if (!isTrustedEmbed(src)) return { error: `Nguồn này chưa được phép nhúng. Chỉ nhận: ${TRUSTED_TEXT}.` };
  return { html: iframe(src, frame.getAttribute("height") || 450) };
}

const iframe = (src, height) =>
  `<iframe src="${src.replace(/"/g, "&quot;")}" width="100%" height="${parseInt(height, 10) || 450}" frameborder="0" allowfullscreen loading="lazy"></iframe>`;
