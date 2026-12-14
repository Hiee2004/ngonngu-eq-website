import { grades as allGrades, subjects as allSubjects } from "../data/home";
import { exams, programs } from "../data/home";
import { coursesOfLevel, programLevels } from "../data/pages";
import { staticPages } from "../data/staticPages";

const levelGrades = { "Tiểu học": [1, 2, 3, 4, 5], THCS: [6, 7, 8, 9], THPT: [10, 11, 12] };

import { normalize, slugify } from "./text";
export { normalize };

// Lớp học của khoá: ghi rõ `grades` thì dùng, không thì đọc "lớp 5 lên 6", "lớp 1 - 5", "lớp 10"... trong tên, cuối cùng theo cấp học
function gradesOf(c) {
  if (c.grades) return c.grades;
  const t = c.title.toLowerCase();
  const range = t.match(/lớp (\d+)\s*-\s*(\d+)/);
  if (range) return Array.from({ length: range[2] - range[1] + 1 }, (_, i) => +range[1] + i);
  const up = t.match(/lớp (\d+) lên (\d+)/);
  if (up) return [+up[1]];
  const one = t.match(/lớp (\d+)/);
  if (one) return [+one[1] - (t.includes("vào lớp") ? 1 : 0)]; // "thi vào lớp 10" là học sinh lớp 9
  return levelGrades[c.level] ?? [];
}

// Môn học: ghi rõ `subject` thì dùng, không thì đoán theo tên khoá
function subjectOf(c) {
  if (c.subject) return c.subject;
  const t = normalize(c.title + " " + (c.points || []).join(" "));
  if (t.includes("thuyet trinh")) return "Kỹ năng thuyết trình";
  if (t.includes("eq") || t.includes("cam xuc")) return "Kỹ năng EQ";
  if (t.includes("tieng anh")) return "Tiếng Anh";
  if (t.includes("tieng viet") || c.level === "Tiểu học") return "Tiếng Việt";
  return "Ngữ văn";
}

// Gộp mọi khoá học (trang chủ + chương trình học + luyện thi), bỏ trùng tên
export const allCourses = (() => {
  const list = [
    ...programs.map((c) => ({ ...c, kind: "Chương trình học" })),
    ...programLevels.flatMap((lv) => coursesOfLevel(lv).map((c) => ({ ...c, kind: "Chương trình học" }))),
    ...exams.map((c) => ({ ...c, kind: "Luyện thi" })),
  ];
  const seen = new Set();
  return list
    .filter((c) => !seen.has(c.title) && seen.add(c.title))
    .map((c) => ({ ...c, slug: slugify(c.title), grades: gradesOf(c), subject: subjectOf(c) }));
})();

// lop: "Lớp 6", mon: "Ngữ văn", q: từ khoá (không dấu cũng tìm được)
// courses: danh sách khoá học từ API (useCourses().all); chưa tải xong thì dùng dữ liệu tĩnh
export function searchAll({ q = "", lop = "", mon = "" }, courseList = allCourses) {
  const k = normalize(q.trim());
  const grade = Number(lop.replace(/\D/g, "")) || null;
  const courses = courseList.filter(
    (c) =>
      (!grade || c.grades.includes(grade)) &&
      (!mon || c.subject === mon) &&
      (!k || normalize(`${c.title} ${c.level} ${c.subject} ${c.points.join(" ")}`).includes(k)),
  );
  const pages = k && !grade && !mon
    ? Object.entries(staticPages).filter(([, p]) => normalize(p.title + " " + p.content.replace(/<[^>]+>/g, " ")).includes(k)).map(([slug, p]) => ({ slug, ...p }))
    : [];
  return { courses, pages }; // bài viết: trang tìm kiếm gọi usePosts({ keyword })
}

// Danh sách lựa chọn liên kết cho 2 ô Lớp học / Môn học:
// chọn lớp thì chỉ còn môn có khoá cho lớp đó, chọn môn thì chỉ còn lớp có khoá môn đó
export function linkedOptions(lop, mon, courseList = allCourses) {
  const g = Number((lop || "").replace(/\D/g, "")) || null;
  const subjects = allSubjects.filter((s) => courseList.some((c) => c.subject === s && (!g || c.grades.includes(g))));
  const grades = allGrades.filter((x) => {
    const n = Number(x.replace(/\D/g, ""));
    return courseList.some((c) => c.grades.includes(n) && (!mon || c.subject === mon));
  });
  return { grades, subjects };
}
