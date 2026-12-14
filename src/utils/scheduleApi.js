// Dùng chung cho trang Lịch khai giảng (web) và trang quản trị.
import { schedules } from "../data/pages";
import { openings, scheduleOffers } from "../data/details";

const WEEKDAYS = ["Chủ nhật", "Thứ 2", "Thứ 3", "Thứ 4", "Thứ 5", "Thứ 6", "Thứ 7"];

// "2027-06-08" -> Date (giờ địa phương, không lệch ngày vì múi giờ)
const toDate = (iso) => {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d);
};

// "2027-06-08" -> "08/06/2027"
export const formatDay = (iso) => (iso ? iso.split("-").reverse().join("/") : "");
// "2027-06-08" -> "Thứ 3"
export const weekdayOf = (iso) => (iso ? WEEKDAYS[toDate(iso).getDay()] : "");

// Các thứ trong lịch học: "Thứ 3, 5 · 17:30" -> {2, 4}; "Thứ 7, CN" -> {6, 0}
export function studyDays(text) {
  const part = (text || "").split("·")[0];
  const days = new Set();
  if (/CN|Chủ nhật/i.test(part)) days.add(0);
  const m = part.match(/Thứ\s*([\d,\s]+)/i);
  if (m) m[1].split(",").map((x) => Number(x.trim())).filter((n) => n >= 2 && n <= 7).forEach((n) => days.add(n - 1));
  return days;
}

// Ngày khai giảng có rơi vào 1 buổi trong lịch học không (không đọc được lịch thì coi như đúng)
export function dayMatches(iso, text) {
  const days = studyDays(text);
  return !iso || days.size === 0 || days.has(toDate(iso).getDay());
}

// ===== Dữ liệu dự phòng khi không gọi được API (giống dữ liệu mẫu đã đưa vào database) =====
const toIso = (dmy) => dmy.split("/").reverse().join("-");
const levelBySlug = Object.fromEntries(schedules.map((s) => [s.slug, s.level]));

export const fallbackLevels = schedules.map((s, i) => ({
  id: i + 1, level: s.level, slug: s.slug, title: s.title, summary: s.text, imageUrl: s.image,
  classCount: (openings[s.slug] ?? []).length,
}));

export const fallbackClasses = Object.entries(openings).flatMap(([slug, list]) =>
  list.map((o, i) => ({ id: `${slug}-${i}`, level: levelBySlug[slug], courseName: o.course, startDate: toIso(o.date), studyTime: o.time, seats: o.seats, note: null })),
);

export function fallbackDetail(slug) {
  const item = fallbackLevels.find((l) => l.slug === slug);
  if (!item) return null;
  return {
    item: { ...item, offers: scheduleOffers },
    classes: fallbackClasses.filter((c) => c.level === item.level),
    others: fallbackLevels.filter((l) => l.slug !== slug).map(({ level, slug: s }) => ({ level, slug: s })),
  };
}
