import { Link } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";
import { corner } from "../../data/home";
import SectionTitle from "../ui/SectionTitle";
import VideoPlayer from "../ui/VideoPlayer";
import useVideos from "../../hooks/useVideos";
import { useLang } from "../../i18n/LangContext";

const more = "flex items-center justify-center gap-2 font-semibold text-sky hover:underline";

// "Góc học tập": 4 bài bên trái + 1 bài nổi bật (video) bên phải, nền xanh nhạt
export default function LearningCorner() {
  const { t } = useLang();
  const videos = useVideos(); // video nổi bật: admin > Video bài giảng
  const f = videos?.featured;
  const heading = corner.featured.heading;
  return (
    <section className="mx-auto max-w-7xl px-4 py-6">
      <div className="rounded-3xl bg-ice px-4 py-10 md:px-7">
        <SectionTitle title="Góc học tập" subtitle="Minh chứng giáo dục - Hành trình trưởng thành của con" to="/goc-hoc-tap" />
        <div className="reveal-stagger grid gap-7 lg:grid-cols-[1fr_1fr_1.95fr]">
          {corner.posts.map((p) => (
            <article key={p.to} className="lift flex flex-col rounded-xl bg-white p-3">
              <Link to={p.to}>
                <img src={p.image} alt={p.title} className="aspect-[331/210] w-full rounded-md object-cover" />
              </Link>
              <h3 className="mt-4 line-clamp-2 px-1 text-lg font-light text-navy">
                <Link to={p.to} className="hover:text-sky">{p.title}</Link>
              </h3>
              <Link to={p.to} className={`${more} mt-auto pt-4 pb-1`}>
                {t("Xem chi tiết")} <FaArrowRight />
              </Link>
            </article>
          ))}

          {f && <article className="flex flex-col rounded-xl bg-white p-5 lg:col-start-3 lg:row-span-2 lg:row-start-1">
            <div className="rounded-xl bg-ice p-7">
              <div className="flex items-center justify-between gap-4">
                <h3 className="text-2xl font-semibold uppercase text-navy md:text-3xl">{t(heading)}</h3>
                <Link to="/goc-hoc-tap" className="flex shrink-0 items-center gap-2 text-navy hover:text-sky">
                  {t("Xem tất cả")} <FaArrowRight className="text-sm" />
                </Link>
              </div>
              <p className="mt-3 line-clamp-1 font-light text-navy">{t(f.summary)}</p>
              <VideoPlayer key={f.videoUrl} videoUrl={f.videoUrl} poster={f.poster} title={f.title} className="mt-6" />
            </div>
            <h3 className="mt-6 px-2 text-xl font-semibold text-navy md:text-2xl">
              {f.to ? <Link to={f.to} className="hover:text-sky">{f.title}</Link> : f.title}
            </h3>
            {f.description && <p className="mt-4 px-2 font-light text-navy">{f.description}</p>}
            {f.to && (
              <Link to={f.to} className={`${more} mt-auto pt-6`}>
                {t("Xem chi tiết")} <FaArrowRight />
              </Link>
            )}
          </article>}
        </div>
      </div>
    </section>
  );
}
