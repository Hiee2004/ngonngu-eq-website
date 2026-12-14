import { useParams } from "react-router-dom";
import { programLevels } from "../data/pages";
import { CourseCard, CourseSkeleton } from "../components/sections/CourseSection";
import useCourses from "../hooks/useCourses";
import Breadcrumb from "../components/ui/Breadcrumb";
import { useLang } from "../i18n/LangContext";

// Nhóm luyện thi theo danh mục bên admin > Luyện thi (đường dẫn danh mục: lop-6 / lop-10 / thpt)
const examGroups = {
  "tat-ca": { title: "Tất cả khoá luyện thi", filter: () => true },
  "lop-6": { title: "Thi chuyển cấp lớp 5 lên 6", filter: (c) => c.category === "lop-6" },
  "lop-10": { title: "Thi vào lớp 10", filter: (c) => c.category === "lop-10" },
  thpt: { title: "Thi tốt nghiệp THPT", filter: (c) => c.category === "thpt" },
};

// Danh sách đầy đủ (lưới, không trượt): /chuong-trinh-hoc/tieu-hoc, /luyen-thi/lop-10, /luyen-thi/tat-ca
export default function CourseList({ type }) {
  const { t } = useLang();
  const { slug } = useParams();
  const catalog = useCourses();
  let title, items, parent;
  if (type === "program") {
    const lv = programLevels.find((l) => l.slug === slug);
    parent = { label: "Chương trình học", to: "/chuong-trinh-hoc" };
    title = lv ? `Chương trình ${lv.level}` : null; // dịch ở h1 bằng t(title)
    items = lv ? catalog?.courses.filter((c) => c.level === lv.level) : [];
  } else {
    const g = examGroups[slug];
    parent = { label: "Luyện thi", to: "/luyen-thi" };
    title = g?.title;
    items = g ? catalog?.exams.filter(g.filter) : [];
  }
  if (!title) return <p className="mx-auto max-w-7xl px-4 py-24 text-center text-xl font-light">{t("Không tìm thấy trang.")}</p>;
  return (
    <>
      <Breadcrumb items={[parent, { label: title }]} />
      <section className="mx-auto max-w-7xl px-4 py-12">
        <h1 className="reveal mb-10 text-3xl font-semibold uppercase text-navy md:text-4xl">{t(title)}</h1>
        <div className="reveal-stagger grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {items?.map((c) => (
            <CourseCard key={c.slug} {...c} showBadge={type !== "program"} />
          ))}
        </div>
        {!items && <CourseSkeleton />}
        {items?.length === 0 && <p className="text-lg font-light text-navy">{t("Chưa có khoá học nào.")}</p>}
      </section>
    </>
  );
}
