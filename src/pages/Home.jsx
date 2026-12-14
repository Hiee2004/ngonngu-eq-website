import useCourses from "../hooks/useCourses";
import Activities from "../components/sections/Activities";
import Consult from "../components/sections/Consult";
import CourseSearch from "../components/sections/CourseSearch";
import CourseSection from "../components/sections/CourseSection";
import Hero from "../components/sections/Hero";
import LearningCorner from "../components/sections/LearningCorner";
import ScheduleBanner from "../components/sections/ScheduleBanner";
import Teachers from "../components/sections/Teachers";

const subtitle = "Chương trình học đa dạng, giúp bạn dễ dàng tiếp cận và nâng cao khả năng ngôn ngữ theo từng độ tuổi và phong cách học tập cá nhân.";

export default function Home() {
  const catalog = useCourses(); // admin > Khoá học (nổi bật) và Luyện thi (nổi bật)
  return (
    <>
      <Hero />
      <CourseSearch />
      <ScheduleBanner />
      <CourseSection title="Chương trình học" subtitle={subtitle} to="/chuong-trinh-hoc" items={catalog?.courses.filter((c) => c.featured)} />
      <CourseSection title="Chinh phục mọi kỳ thi" subtitle={subtitle} to="/luyen-thi" items={catalog?.exams.filter((c) => c.featured)} />
      <LearningCorner />
      <Activities />
      <Teachers />
      <Consult />
    </>
  );
}
