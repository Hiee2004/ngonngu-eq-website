import { Link } from "react-router-dom";
import { FaArrowRight, FaRegCalendarAlt } from "react-icons/fa";
import { activities as staticActivities } from "../../data/home";
import { formatDate, usePosts } from "../../utils/postApi";
import Carousel from "../ui/Carousel";
import SectionTitle from "../ui/SectionTitle";
import { useLang } from "../../i18n/LangContext";

export function ActivityCard({ date, image, title, summary, to }) {
  const { t } = useLang();
  return (
    <article className="lift flex h-full flex-col overflow-hidden rounded-xl border border-sky/60 bg-white">
      <div className="relative">
        <Link to={to}>
          <img src={image} alt={title} className="aspect-[471/262] w-full object-cover" />
        </Link>
        <span className="absolute bottom-0 left-6 flex items-center gap-2 rounded-t-lg bg-white px-5 py-2 text-lg font-light text-navy">
          <FaRegCalendarAlt className="text-red-500" /> {date}
        </span>
      </div>
      <div className="flex flex-1 flex-col px-6 pt-6 pb-5">
        <h3 className="line-clamp-2 text-xl font-semibold text-navy">
          <Link to={to} className="hover:text-sky">{title}</Link>
        </h3>
        <p className="mt-3 line-clamp-3 text-justify font-light text-navy">{summary}</p>
        <Link to={to} className="mt-auto flex items-center justify-center gap-2 pt-5 text-lg font-light text-sky hover:underline">
          {t("Xem chi tiết")} <FaArrowRight />
        </Link>
      </div>
    </article>
  );
}

// Trang chủ: 8 bài mới nhất của chuyên mục "Hoạt động nổi bật" (admin > Bài viết)
export default function Activities() {
  const data = usePosts({ category: "hoat-dong", pageSize: 8 });
  const activities = data
    ? data.items.map((p) => ({ id: p.id, date: formatDate(p.createdAt), image: p.thumbnail, title: p.title, summary: p.summary, to: `/bai-viet/${p.slug}` }))
    : staticActivities;
  return (
    <section className="mx-auto max-w-7xl px-4 py-14">
      <SectionTitle title="Các hoạt động" subtitle="Minh chứng giáo dục - Nhìn hành trình trưởng thành của con" to="/bai-viet/chuyen-muc/hoat-dong" />
      <Carousel items={activities} gap={40} render={(a) => <ActivityCard {...a} />} />
    </section>
  );
}
