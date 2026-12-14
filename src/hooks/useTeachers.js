import { useEffect, useState } from "react";
import api, { fileUrl } from "../api/client";
import { teachers as staticTeachers } from "../data/home";
import { teacherProfiles } from "../data/details";

// Giáo viên: admin > Giáo viên. Đổi dữ liệu API sang dạng các trang web dùng:
// { slug, name, role, bio, image, profile: { experience, students, levels[], subjects[], intro, education[], specialties[], achievements[] } }
const lines = (text) => (text ?? "").split("\n").map((x) => x.trim()).filter(Boolean);
const list = (text) => (text ?? "").split(",").map((x) => x.trim()).filter(Boolean);
const orNull = (arr) => (arr.length ? arr : null);
// Bằng cấp & chứng chỉ: JSON [{ name, issuer, year, imageUrl }]
const certs = (json) => {
  try {
    return (json ? JSON.parse(json) : []).map((c) => ({ ...c, image: c.imageUrl ? fileUrl(c.imageUrl) : null }));
  } catch {
    return [];
  }
};

export function toTeacher(t) {
  return {
    slug: t.slug, name: t.name, role: t.role ?? "", bio: t.bio ?? "", image: fileUrl(t.imageUrl),
    profile: {
      experience: t.experience, students: t.students, levels: list(t.levels), subjects: list(t.subjects), intro: t.intro,
      education: orNull(lines(t.education)), specialties: orNull(lines(t.specialties)), achievements: orNull(lines(t.achievements)),
      certificates: certs(t.certificates),
    },
  };
}

// Dữ liệu dự phòng khi không gọi được API (giống dữ liệu mẫu trong database)
export const fallbackTeachers = staticTeachers.map((t) => ({ ...t, profile: { levels: [], subjects: [], certificates: [], ...teacherProfiles[t.slug] } }));

let cache = null; // tải 1 lần, dùng chung cho trang chủ / Giới thiệu / Khoá học / Bài viết
let pending = null;

// const teachers = useTeachers(); -> null khi đang tải, sau đó là mảng (API lỗi -> dữ liệu dự phòng)
export default function useTeachers() {
  const [items, setItems] = useState(cache);
  useEffect(() => {
    if (cache) return;
    pending ??= api.get("/api/teachers").then((res) => res.map(toTeacher)).catch(() => fallbackTeachers);
    let ignore = false;
    pending.then((res) => {
      cache = res;
      if (!ignore) setItems(res);
    });
    return () => {
      ignore = true;
    };
  }, []);
  return items;
}

// Admin sửa giáo viên xong gọi hàm này để web tải lại danh sách mới
export function clearTeacherCache() {
  cache = null;
  pending = null;
}
