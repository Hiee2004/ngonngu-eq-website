import useCourses from "../hooks/useCourses";
import CourseSection from "../components/sections/CourseSection";
import ExamWhy from "../components/sections/exams/ExamWhy";
import ProgramGoals from "../components/sections/programs/ProgramGoals";
import Breadcrumb from "../components/ui/Breadcrumb";

const subtitle = "Chương trình học đa dạng, giúp bạn dễ dàng tiếp cận và nâng cao khả năng ngôn ngữ theo từng độ tuổi và phong cách học tập cá nhân.";

// Trang "Luyện thi" (/luyen-thi)
export default function Exams() {
  const catalog = useCourses(); // admin > Luyện thi
  return (
    <>
      <Breadcrumb items={[{ label: "Luyện thi" }]} />
      <div className="mx-auto max-w-7xl px-4 pt-10">
        <ProgramGoals />
      </div>
      <CourseSection title="Chinh phục mọi kỳ thi" subtitle={subtitle} to="/luyen-thi/tat-ca" items={catalog?.exams} />
      <ExamWhy />
      <div className="h-16" />
    </>
  );
}
