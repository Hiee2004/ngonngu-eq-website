import { programLevels } from "../data/pages";
import useCourses from "../hooks/useCourses";
import { CourseCard } from "../components/sections/CourseSection";
import ProgramGoals from "../components/sections/programs/ProgramGoals";
import Breadcrumb from "../components/ui/Breadcrumb";
import Carousel from "../components/ui/Carousel";
import { CourseSkeleton } from "../components/sections/CourseSection";
import SectionTitle from "../components/ui/SectionTitle";


// Trang "Chương trình học" (/chuong-trinh-hoc): mỗi cấp học một băng trượt khoá học
export default function Programs() {
  const catalog = useCourses(); // admin > Khoá học, chia theo cấp học
  return (
    <>
      <Breadcrumb items={[{ label: "Chương trình học" }]} />
      <div className="mx-auto max-w-7xl px-4 pt-10 pb-6">
        <ProgramGoals />
      </div>
      {programLevels.map((lv) => (
        <section key={lv.slug} id={lv.slug} className="mx-auto max-w-7xl scroll-mt-4 px-4 py-8">
          <SectionTitle title={lv.level} subtitle={lv.text} to={`/chuong-trinh-hoc/${lv.slug}`} plain />
          {catalog ? (
            <Carousel items={catalog.courses.filter((c) => c.level === lv.level)} render={(c) => <CourseCard {...c} showBadge={false} />} />
          ) : (
            <CourseSkeleton />
          )}
        </section>
      ))}
    </>
  );
}
