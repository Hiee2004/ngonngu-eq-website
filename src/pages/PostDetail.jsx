import { useEffect, useMemo, useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { FaCalendarAlt, FaCheckCircle, FaChevronLeft, FaChevronRight, FaClock, FaFacebookF, FaLink, FaMapMarkerAlt, FaRegCalendarAlt, FaUsers } from "react-icons/fa";
import CategorySidebar from "../components/posts/CategorySidebar";
import PostCard from "../components/posts/PostCard";
import Breadcrumb from "../components/ui/Breadcrumb";
import ConsultButton from "../components/ui/ConsultButton";
import { formatDate, isMaterialCategory, usePost, usePostCategories } from "../utils/postApi";
import { useLang } from "../i18n/LangContext";
import { postsUrl } from "../utils/cleanUrl";

// Thêm id cho các <h2> để làm mục lục, đếm số phút đọc (~200 từ/phút)
function prepare(html) {
  const toc = [];
  const withIds = html.replace(/<h2>(.*?)<\/h2>/g, (_, text) => {
    const id = `muc-${toc.length + 1}`;
    toc.push({ id, text: text.replace(/<[^>]+>/g, "") });
    return `<h2 id="${id}" class="scroll-mt-28">${text}</h2>`;
  });
  const words = html.replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length;
  return { html: withIds, toc, minutes: Math.max(1, Math.round(words / 200)) };
}

// Nút chia sẻ: Facebook + sao chép link
function Share({ title }) {
  const { t } = useLang();
  const [copied, setCopied] = useState(false);
  const url = window.location.href;
  const copy = () => navigator.clipboard?.writeText(url).then(() => {
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  });
  const btn = "icon-fx flex h-10 w-10 items-center justify-center rounded-full text-white";
  return (
    <div className="flex items-center gap-3">
      <span className="font-medium text-navy">{t("Chia sẻ")}:</span>
      <a href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`} target="_blank" rel="noreferrer" aria-label={`${t("Chia sẻ lên Facebook")}: ${title}`} className={`${btn} bg-[#1877f2]`}>
        <FaFacebookF />
      </a>
      <button type="button" onClick={copy} aria-label={t("Sao chép link bài viết")} className={`${btn} bg-navy`}><FaLink /></button>
      {copied && <span className="text-sm text-leaf">{t("Đã sao chép link")}</span>}
    </div>
  );
}

// /bai-viet/:slug
export default function PostDetail() {
  const { t } = useLang();
  const { slug } = useParams();
  const post = usePost(slug); // undefined = đang tải, null = không có
  const cats = usePostCategories();
  const body = useMemo(() => (post ? prepare(post.content) : null), [post?.content]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    document.title = post ? `${post.title} | Ngôn ngữ và EQ` : "Ngôn ngữ và EQ";
  }, [post]);

  // Tài liệu / đề thi có trang riêng (Kho tài liệu, đọc từ API) -> link cũ /bai-viet/... vẫn mở đúng
  if (post && (post.isMaterial || isMaterialCategory(cats, post.categorySlug))) return <Navigate to={`/tai-lieu/${slug}`} replace />;

  if (post === undefined) {
    return (
      <div className="mx-auto max-w-4xl animate-pulse space-y-4 px-4 py-16" aria-busy="true">
        <div className="h-6 w-40 rounded-full bg-ice" />
        <div className="h-10 w-3/4 rounded bg-ice" />
        <div className="h-72 rounded-2xl bg-ice" />
      </div>
    );
  }

  if (!post) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-24 text-center">
        <h1 className="text-2xl font-semibold text-navy">{t("Không tìm thấy bài viết")}</h1>
        <Link to="/bai-viet" className="mt-4 inline-block text-sky underline">← {t("Quay lại danh sách bài viết")}</Link>
      </div>
    );
  }

  const author = post.author; // admin > Bài viết > Tác giả (giáo viên)
  const ev = post.event;
  const eventInfo = ev && [
    { icon: FaCalendarAlt, label: t("Thời gian"), value: ev.time },
    { icon: FaMapMarkerAlt, label: t("Địa điểm"), value: ev.place },
    { icon: FaUsers, label: t("Đối tượng"), value: ev.who },
    { icon: FaCheckCircle, label: t("Quy mô"), value: ev.count },
  ].filter((x) => x.value); // ô nào admin để trống thì ẩn

  return (
    <>
      <Breadcrumb items={[{ label: "Góc học tập", to: "/goc-hoc-tap" }, { label: post.categoryName, to: postsUrl({ category: post.categorySlug }) }, { label: "Chi tiết" }]} />
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 lg:grid-cols-[1fr_300px]">
        <article className="min-w-0">
          <Link to={postsUrl({ category: post.categorySlug })} className="inline-block rounded-full bg-rose px-4 py-1 text-sm font-semibold text-white">{post.categoryName}</Link>
          <h1 className="mt-4 text-3xl leading-snug font-semibold text-navy md:text-4xl">{post.title}</h1>

          {/* Tác giả · ngày đăng · thời gian đọc */}
          <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3 border-y border-sky/20 py-4 font-light">
            {author && (
              <Link to={`/giao-vien/${author.slug}`} className="flex items-center gap-3 hover:text-sky">
                <img src={author.image} alt={author.name} className="h-11 w-11 rounded-full object-cover" />
                <span className="leading-tight">
                  <b className="block font-semibold text-navy">{author.name}</b>
                  <span className="text-sm">{author.role}</span>
                </span>
              </Link>
            )}
            <span className="flex items-center gap-2"><FaRegCalendarAlt className="text-rose" /> {formatDate(post.createdAt)}</span>
            <span className="flex items-center gap-2"><FaClock className="text-sky" /> {body.minutes} {t("phút đọc")}</span>
          </div>

          {post.summary && <p className="mt-6 border-l-4 border-sun pl-4 text-lg font-medium italic">{post.summary}</p>}
          {post.thumbnail && <img src={post.thumbnail} alt={post.title} className="mt-6 w-full rounded-2xl object-cover" />}

          {/* Thông tin sự kiện (bài hoạt động) */}
          {eventInfo && (
            <dl className="reveal-stagger mt-6 grid gap-3 sm:grid-cols-2">
              {eventInfo.map((x) => (
                <div key={x.label} className="flex gap-3 rounded-xl bg-ice px-4 py-3">
                  <x.icon className="mt-1 shrink-0 text-sky" />
                  <div><dt className="text-sm font-light">{x.label}</dt><dd className="font-semibold text-navy">{x.value}</dd></div>
                </div>
              ))}
            </dl>
          )}

          {/* Ý chính + mục lục */}
          {(post.keyPoints.length > 0 || body.toc.length > 2) && (
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {post.keyPoints.length > 0 && (
                <div className="rounded-2xl border-2 border-sun/60 bg-sun/5 p-5">
                  <h2 className="font-semibold uppercase text-navy">{t(ev ? "Điểm nổi bật" : "Ý chính của bài")}</h2>
                  <ul className="mt-3 space-y-2">
                    {post.keyPoints.map((k) => <li key={k} className="flex gap-2"><FaCheckCircle className="mt-1 shrink-0 text-leaf" /> {k}</li>)}
                  </ul>
                </div>
              )}
              {body.toc.length > 2 && (
                <nav aria-label={t("Mục lục")} className="rounded-2xl bg-ice p-5">
                  <h2 className="font-semibold uppercase text-navy">{t("Mục lục")}</h2>
                  <ol className="mt-3 list-decimal space-y-1.5 pl-5">
                    {body.toc.map((h) => <li key={h.id}><a href={`#${h.id}`} onClick={(e) => { e.preventDefault(); document.getElementById(h.id)?.scrollIntoView({ behavior: "smooth" }); }} className="text-navy hover:text-sky hover:underline">{h.text}</a></li>)}
                  </ol>
                </nav>
              )}
            </div>
          )}

          <div className="rich-content mt-8" dangerouslySetInnerHTML={{ __html: body.html }} />

          {/* Ảnh hoạt động */}
          {post.gallery.length > 0 && (
            <section className="mt-10">
              <h2 className="text-2xl font-semibold text-navy">{t("Hình ảnh hoạt động")}</h2>
              <div className="reveal-stagger mt-4 grid grid-cols-2 gap-3 md:grid-cols-3">
                {post.gallery.map((src, i) => (
                  <img key={src + i} src={src} alt={`${post.title} - ${t("ảnh")} ${i + 1}`} loading="lazy" className="lift-img aspect-[4/3] w-full rounded-xl object-cover first:col-span-2 first:aspect-[16/9] md:first:col-span-1 md:first:aspect-[4/3]" />
                ))}
              </div>
            </section>
          )}

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-sky/20 pt-6">
            <Share title={post.title} />
          </div>

          {/* Kêu gọi đăng ký */}
          <div className="reveal mt-8 flex flex-col items-start gap-4 rounded-3xl bg-gradient-to-r from-navy to-sky p-7 text-white md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-xl font-semibold">{t("Con cần lộ trình học phù hợp?")}</p>
              <p className="mt-1 font-light">{t("Để lại thông tin, giáo viên sẽ gọi lại tư vấn miễn phí trong 24 giờ.")}</p>
            </div>
            <ConsultButton className="shrink-0 !bg-sun font-semibold" />
          </div>

          {/* Bài trước / bài sau */}
          {(post.newer || post.older) && (
            <nav aria-label={t("Bài trước và bài sau")} className="mt-8 grid gap-4 sm:grid-cols-2">
              {post.older ? (
                <Link to={`/bai-viet/${post.older.slug}`} className="lift rounded-2xl border border-sky/30 p-4">
                  <span className="flex items-center gap-1 text-sm text-sky"><FaChevronLeft /> {t("Bài trước")}</span>
                  <span className="mt-1 block font-semibold text-navy">{post.older.title}</span>
                </Link>
              ) : <span />}
              {post.newer && (
                <Link to={`/bai-viet/${post.newer.slug}`} className="lift rounded-2xl border border-sky/30 p-4 text-right">
                  <span className="flex items-center justify-end gap-1 text-sm text-sky">{t("Bài sau")} <FaChevronRight /></span>
                  <span className="mt-1 block font-semibold text-navy">{post.newer.title}</span>
                </Link>
              )}
            </nav>
          )}

          {post.related.length > 0 && (
            <section className="mt-14 border-t border-sky/20 pt-10">
              <h2 className="text-2xl font-semibold uppercase text-navy">{t("Bài viết liên quan")}</h2>
              <div className="reveal-stagger mt-6 grid gap-8 sm:grid-cols-2">
                {post.related.map((p) => (
                  <PostCard key={p.id} post={p} />
                ))}
              </div>
            </section>
          )}
        </article>
        <CategorySidebar active={post.categorySlug} />
      </div>
    </>
  );
}
