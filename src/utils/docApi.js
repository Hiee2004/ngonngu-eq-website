import { posts } from "../data/posts";
import { normalize } from "./text";

// Dữ liệu dự phòng khi API chưa chạy: lấy từ data/studyMaterials.js (qua posts.js), cùng dạng với /api/documents
const staticDocs = posts
  .filter((p) => p.material)
  .map((p, i) => ({
    id: -1 - i, slug: p.slug, title: p.title, summary: p.summary, content: p.content, createdAt: p.createdAt,
    kind: p.material.type, level: p.material.level, subject: p.material.subject, grade: p.material.grade, year: p.material.year,
    pages: p.material.pages ?? null, duration: p.material.time ?? null, questions: p.material.questions ?? null,
    fileUrl: null, thumbnail: null, downloads: 0, showAnswer: true,
  }));

// Giống GET /api/documents?kind&level&subject&year&keyword&page&pageSize
export function listStaticDocs({ kind, level, subject, year, keyword, page = 1, pageSize = 9 }) {
  const k = normalize(keyword || "");
  const items = staticDocs.filter(
    (d) => (!kind || d.kind === kind) && (!level || d.level === level) && (!subject || d.subject === subject) && (!year || d.year === year)
      && (!k || normalize(`${d.title} ${d.summary} ${d.subject}`).includes(k)),
  );
  return { items: items.slice((page - 1) * pageSize, page * pageSize), total: items.length, page, pageSize };
}

export function staticDocOptions() {
  const uniq = (arr) => [...new Set(arr.filter(Boolean))];
  return { subjects: uniq(staticDocs.map((d) => d.subject)).sort(), years: uniq(staticDocs.map((d) => d.year)).sort().reverse() };
}

export function getStaticDoc(slug) {
  const item = staticDocs.find((d) => d.slug === slug);
  if (!item) return null;
  const related = staticDocs.filter((d) => d.id !== item.id && d.kind === item.kind && d.level === item.level).slice(0, 4);
  return { item, related };
}

export const docKindLabel = { doc: "Tài liệu", exam: "Đề thi" };
export const docLevels = ["Tiểu học", "THCS", "THPT"];

// Năm học hiện tại: từ tháng 8 tính sang năm học mới (VD 12/2026 -> "2026 - 2027")
export function currentSchoolYear(d = new Date()) {
  const y = d.getMonth() >= 7 ? d.getFullYear() : d.getFullYear() - 1;
  return `${y} - ${y + 1}`;
}
