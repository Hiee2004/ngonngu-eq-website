import { Link } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";
import { LuFiles } from "react-icons/lu";
import { documents, examPapers, parentsCorner } from "../data/pages";
import useVideos from "../hooks/useVideos";
import PostCard from "../components/posts/PostCard";
import { usePosts } from "../utils/postApi";
import ProgramGoals from "../components/sections/programs/ProgramGoals";
import Breadcrumb from "../components/ui/Breadcrumb";
import Carousel from "../components/ui/Carousel";
import SectionTitle from "../components/ui/SectionTitle";
import { ArrowLink } from "../components/ui/Buttons";
import { tones } from "../components/ui/tone";
import VideoPlayer from "../components/ui/VideoPlayer";
import { useLang } from "../i18n/LangContext";

const sub = "Tổng hợp tài liệu học tập chất lượng, bám sát chương trình và phát triển toàn diện kỹ năng.";

function Block({ children, className = "" }) {
  return <section className={`mx-auto max-w-7xl px-4 py-10 ${className}`}>{children}</section>;
}

// Thẻ video: nền xanh nhạt, tiêu đề + mô tả, khung video bấm để phát
function VideoCard({ title, summary, poster, videoUrl }) {
  // tên dài (video admin nhập) gói trên 1 dòng để các thẻ cao bằng nhau
  const { t } = useLang();
  return (
    <article className="lift h-full rounded-xl bg-ice px-7 pt-7 pb-7">
      <h3 className="truncate px-10 text-3xl font-semibold text-navy" title={t(title)}>{t(title)}</h3>
      <p className="mt-2 truncate px-10 font-light">{t(summary)}</p>
      <VideoPlayer videoUrl={videoUrl} poster={poster} title={`${t(title)}: ${t(summary)}`} className="mt-6 rounded-xl" />
    </article>
  );
}

// Thẻ tài liệu / đề thi theo cấp học
function DocCard({ title, text, color, to }) {
  const { t } = useLang();
  const tone = tones[color];
  return (
    <article className={`lift flex flex-col items-center rounded-[2rem] px-10 pt-6 pb-10 text-center ${tone.soft}`}>
      <span className={`flex h-24 w-24 items-center justify-center rounded-full text-5xl ${tone.soft} ${tone.text} ring-8 ring-current/10`}>
        <LuFiles />
      </span>
      <h3 className="mt-8 text-3xl font-semibold text-navy">{t(title)}</h3>
      <p className="mt-4 text-left text-lg font-light text-navy/60">{t(text)}</p>
      <Link to={to} className={`mt-10 inline-flex items-center gap-3 rounded-full px-8 py-2 font-medium text-white transition hover:brightness-110 ${tone.solid}`}>
        {t("Xem chi tiết")} <FaArrowRight />
      </Link>
    </article>
  );
}

function CardGrid({ items, render }) {
  return <div className="reveal-stagger grid gap-8 md:grid-cols-3">{items.map((it) => <div key={it.id ?? it.title}>{render(it)}</div>)}</div>;
}

// Trang "Góc học tập" (/goc-hoc-tap)
export default function LearningHub() {
  const { t } = useLang();
  const videos = useVideos(); // admin > Video bài giảng
  const useful = usePosts({ category: "bai-viet-huu-ich", pageSize: 3 });
  const activities = usePosts({ category: "hoat-dong", pageSize: 3 });
  return (
    <>
      <Breadcrumb items={[{ label: "Góc học tập" }]} />
      <Block className="pt-10 pb-4">
        <ProgramGoals />
      </Block>

      <Block>
        <SectionTitle title="Chia sẻ kiến thức" subtitle="Minh chứng giáo dục - Hành trình trưởng thành của con" />
        {videos ? (
          videos.list.length > 0 && <Carousel items={videos.list} perView={2} gap={36} render={(v) => <VideoCard {...v} />} />
        ) : (
          <div className="aspect-[2/0.6] animate-pulse rounded-xl bg-ice" aria-busy="true" />
        )}
      </Block>

      <Block>
        <SectionTitle title="Tài liệu học tập" subtitle={sub} to="/tai-lieu/loai/tai-lieu" />
        <CardGrid items={documents} render={(d) => <DocCard {...d} />} />
      </Block>

      <Block>
        <SectionTitle title="Đề thi và đáp án" subtitle={sub} to="/tai-lieu/loai/de-thi" />
        <CardGrid items={examPapers} render={(d) => <DocCard {...d} />} />
      </Block>

      <Block>
        <SectionTitle title="Bài viết hữu ích" subtitle={sub} to="/bai-viet/chuyen-muc/bai-viet-huu-ich" />
        <CardGrid items={useful?.items ?? []} render={(p) => <PostCard post={p} />} />
      </Block>

      <Block>
        <SectionTitle title="Hoạt động nổi bật" subtitle={sub} to="/bai-viet/chuyen-muc/hoat-dong" />
        <CardGrid items={activities?.items ?? []} render={(p) => <PostCard post={p} />} />
      </Block>

      <Block className="pb-16">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#fde4ec] via-[#fdeef0] to-[#fdf3ea]">
          {/* Ảnh nền trắng: mix-blend-multiply cho phần trắng ăn theo nền hồng, mép trái mờ dần -> không bị chia nửa trắng nửa hồng */}
          <img
            src={parentsCorner.image}
            alt=""
            className="absolute inset-y-0 right-0 hidden h-full w-[60%] object-cover object-right mix-blend-multiply [mask-image:linear-gradient(to_right,transparent,#000_30%)] md:block"
          />
          <div className="relative px-8 py-10 md:w-1/2 md:px-20">
            <h2 className="text-3xl font-semibold uppercase text-navy md:text-4xl">{t(parentsCorner.title)}</h2>
            <p className="mt-3 text-lg md:text-xl">{t(parentsCorner.text)}</p>
            <ArrowLink to={parentsCorner.to} className="mt-6 px-12 py-4">Khám phá ngay</ArrowLink>
          </div>
        </div>
      </Block>
    </>
  );
}
