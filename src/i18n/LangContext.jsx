import { createContext, useContext, useEffect, useState } from "react";
import en from "./en";

// Ngôn ngữ giao diện: "vi" (mặc định) hoặc "en". Lưu lựa chọn vào trình duyệt.
// t("Chuỗi tiếng Việt") -> bản tiếng Anh nếu có trong en.js, chưa dịch thì giữ tiếng Việt.
const LangContext = createContext({ lang: "vi", setLang: () => {}, t: (s) => s });

// Chuỗi có số: "Lớp 5" -> "Grade 5", "32 buổi (4 tháng)" -> "32 sessions (4 months)"...
const patterns = [
  [/^Lớp (\d+)$/, "Grade $1"],
  [/^Lớp (\d+) - (\d+)$/, "Grades $1 - $2"],
  [/^(\d+) phút$/, "$1 minutes"],
];
function pattern(s) {
  for (const [re, out] of patterns) if (re.test(s)) return s.replace(re, out);
  // Máy dev: ghi lại câu chưa có bản dịch, xem bằng console: [...window.__missingEn]
  if (import.meta.env.DEV) (window.__missingEn ??= new Set()).add(s);
  return s;
}

export function LangProvider({ children }) {
  // Mỗi lần mở web luôn là tiếng Việt. Chọn English chỉ giữ trong phiên đang mở (đóng tab là về tiếng Việt).
  const [lang, setLang] = useState(() => sessionStorage.getItem("lang") || "vi");
  useEffect(() => {
    localStorage.removeItem("lang"); // bỏ lựa chọn cũ đã lưu lâu dài
    sessionStorage.setItem("lang", lang);
    document.documentElement.lang = lang;
  }, [lang]);
  const t = (s) => (lang === "en" && typeof s === "string" ? en[s] ?? pattern(s) : s);
  return <LangContext.Provider value={{ lang, setLang, t }}>{children}</LangContext.Provider>;
}

export const useLang = () => useContext(LangContext);
