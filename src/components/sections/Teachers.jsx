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
    <article className="lift flex h-full flex-col overflow-hidden rounded-xl border border-[#e3eef8] bg-white text-center">
      <Link to={to}>
        {/* Ảnh giáo viên là ảnh dọc (dùng chung với trang /giao-vien): khung ngang lấy phần trên để không mất đầu */}
        <img src={image} alt={name} className="aspect-[279/206] w-full object-cover object-[center_10%]" />
      </Link>
      <div className="flex flex-1 flex-col px-4 pt-4 pb-4">
        <h3 className="text-[17px] leading-6 font-semibold text-navy">
          <Link to={to} className="hover:text-sky">{name}</Link>
        </h3>
        <p className="text-[15px] font-light text-navy">{role}</p>
        <p className="mt-2 line-clamp-3 text-[15px] leading-[22px] font-light italic text-navy">{bio}</p>
        <Link to={to} className="mt-auto flex items-center justify-center gap-1.5 pt-3 text-[15px] font-light text-sky hover:underline">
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
