import { Link } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";
import useTeachers from "../../hooks/useTeachers";
import Carousel from "../ui/Carousel";
import SectionTitle from "../ui/SectionTitle";
import { ViewAllLink } from "../ui/Buttons";
import { useLang } from "../../i18n/LangContext";

export function TeacherCard({ slug, name, role, bio, image }) {
  const to = `/giao-vien/${slug}`;
  const { t } = useLang();
  return (
    <article className="lift flex h-full flex-col overflow-hidden rounded-xl bg-white text-center">
      <Link to={to}>
        <img src={image} alt={name} className="aspect-[279/206] w-full object-cover" />
      </Link>
      <div className="flex flex-1 flex-col px-5 pt-5 pb-5">
        <h3 className="text-xl font-semibold text-navy">
          <Link to={to} className="hover:text-sky">{name}</Link>
        </h3>
        <p className="font-light text-navy">{role}</p>
        <p className="mt-3 line-clamp-3 font-light italic text-navy">{bio}</p>
        <Link to={to} className="mt-auto flex items-center justify-center gap-2 pt-4 font-light text-sky hover:underline">
          {t("Xem chi tiết")} <FaArrowRight />
        </Link>
      </div>
    </article>
  );
}

// centered: tiêu đề giữa, nút "Xem tất cả" nằm dưới băng trượt (trang Giới thiệu)
export default function Teachers({ centered = false }) {
  const teachers = useTeachers(); // admin > Giáo viên
  return (
    <section className="bg-[#f2f9fe] py-14">
      <div className="mx-auto max-w-7xl px-4">
        <SectionTitle title="Đội ngũ giáo viên" subtitle="Những người truyền cảm hứng cho thế hệ sau" to={centered ? undefined : "/giao-vien"} center={centered} />
        {teachers ? (
          <Carousel items={teachers} perView={5} gap={22} render={(t) => <TeacherCard {...t} />} />
        ) : (
          <div className="h-[420px]" aria-busy="true" />
        )}
        {centered && (
          <div className="mt-4 text-center">
            <ViewAllLink to="/giao-vien" />
          </div>
        )}
      </div>
    </section>
  );
}
