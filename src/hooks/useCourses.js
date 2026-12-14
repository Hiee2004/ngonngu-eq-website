import { useEffect, useState } from "react";
import api, { fileUrl } from "../api/client";
import { exams as staticExams, programs } from "../data/home";
import { allCourses as staticAll } from "../utils/search";
import { slugify } from "../utils/text";

// Khoá học (admin > Khoá học) + Luyện thi (admin > Luyện thi), đổi sang dạng các trang web dùng:
// { id, kind, slug, title, level, subject, grades[], points[], image, summary, featured, category }
// Trả về { courses, exams, all }: all = gộp 2 loại, trùng đường dẫn thì giữ khoá học (trang /khoa-hoc/:slug)
const PROGRAM = "Chương trình học";
const EXAM = "Luyện thi";

const toCourse = (kind) => (c) => ({
  id: c.id, kind, slug: c.slug, title: c.title, level: c.level, subject: c.subject ?? "",
  grades: (c.grades ?? "").split(",").map(Number).filter(Boolean),
  points: (c.points ?? "").split("\n").map((x) => x.trim()).filter(Boolean),
  image: fileUrl(c.thumbnail), summary: c.summary, featured: c.isFeatured, category: c.categorySlug,
});

function merge(courses, exams) {
  const seen = new Set();
  return { courses, exams, all: [...courses, ...exams].filter((c) => !seen.has(c.slug) && seen.add(c.slug)) };
}

// Dữ liệu dự phòng khi không gọi được API (giống dữ liệu mẫu trong database)
const featured = new Set(programs.map((p) => p.title));
const examCategory = { "Tiểu học": "lop-6", THCS: "lop-10", THPT: "thpt" };
const bySlug = Object.fromEntries(staticAll.map((c) => [c.slug, c]));
export const fallbackCatalog = merge(
  // Khoá học trùng tên khoá Luyện thi -> đường dẫn có tiền tố "chuong-trinh-" (giống database)
  staticAll.filter((c) => c.kind === PROGRAM).map((c) => ({
    ...c, featured: featured.has(c.title),
    slug: staticExams.some((e) => slugify(e.title) === c.slug) ? `chuong-trinh-${c.slug}` : c.slug,
  })),
  staticExams.map((c) => {
    const slug = slugify(c.title);
    return { ...bySlug[slug], ...c, kind: EXAM, slug, featured: true, category: examCategory[c.level] };
  }),
);

let cache = null;
let pending = null;

// const catalog = useCourses(); -> null khi đang tải, sau đó { courses, exams, all }
export default function useCourses() {
  const [data, setData] = useState(cache);
  useEffect(() => {
    if (cache) return;
    pending ??= Promise.all([api.get("/api/courses?pageSize=100"), api.get("/api/exams?pageSize=100")])
      .then(([c, e]) => merge(c.items.map(toCourse(PROGRAM)), e.items.map(toCourse(EXAM))))
      .catch(() => fallbackCatalog);
    let ignore = false;
    pending.then((res) => {
      cache = res;
      if (!ignore) setData(res);
    });
    return () => {
      ignore = true;
    };
  }, []);
  return data;
}

// Admin sửa khoá học / luyện thi xong gọi hàm này để web tải lại
export function clearCourseCache() {
  cache = null;
  pending = null;
}
