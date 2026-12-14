import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import useSlides from "../../hooks/useSlides";
import { useLang } from "../../i18n/LangContext";

const DEFAULT = { id: 0, imageUrl: "/uploads/media/hero-99eb3ee2.jpg", title: "Để con giỏi ngôn ngữ, giàu cảm xúc và tự tin là chính mình" };
const imgCls = "block aspect-[1802/710] w-full object-cover";

// Link trong web dùng <Link>, link ngoài mở tab mới
function SlideLink({ to, children, label }) {
  if (!to) return children;
  if (to.startsWith("/")) return <Link to={to} aria-label={label}>{children}</Link>;
  return <a href={to} target="_blank" rel="noreferrer" aria-label={label}>{children}</a>;
}

// Ảnh lớn đầu trang chủ (ảnh đã có sẵn chữ): admin > Slide & banner > "Ảnh lớn đầu trang chủ".
// Nhiều slide thì tự chuyển mỗi 6 giây, có chấm để chọn.
export default function Hero() {
  const { t } = useLang();
  const { slides, error } = useSlides("hero");
  const list = error ? [DEFAULT] : slides ?? [];
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (list.length < 2) return;
    const timer = setInterval(() => setIndex((i) => (i + 1) % list.length), 6000);
    return () => clearInterval(timer);
  }, [list.length, index]); // bấm chấm thì đếm lại từ đầu

  // Đang tải: giữ đúng khoảng trống của ảnh để trang không bị nhảy
  if (slides === null && !error) return <section className={`${imgCls} bg-ice`} aria-hidden="true" />;
  if (list.length === 0) return null; // admin tắt hết slide

  const current = Math.min(index, list.length - 1);
  return (
    <section className="relative overflow-hidden" aria-roledescription={list.length > 1 ? "carousel" : undefined}>
      {list.map((s, i) => (
        <div key={s.id} className={i === current ? "relative" : "pointer-events-none absolute inset-0 opacity-0"} style={{ transition: "opacity .8s" }} aria-hidden={i !== current}>
          <SlideLink to={s.linkUrl} label={s.title}>
            <img src={s.imageUrl} alt={s.title || "Ngôn ngữ và EQ"} className={`${imgCls} ${i === 0 ? "reveal reveal-zoom" : ""}`} fetchPriority={i === 0 ? "high" : undefined} loading={i === 0 ? undefined : "lazy"} />
          </SlideLink>
        </div>
      ))}
      {list.length > 1 && (
        <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-2">
          {list.map((s, i) => (
            <button key={s.id} type="button" onClick={() => setIndex(i)} aria-label={`${t("Ảnh")} ${i + 1}`} aria-current={i === current} className={`h-3 rounded-full transition-all ${i === current ? "w-8 bg-sun" : "w-3 bg-white/80 hover:bg-white"}`} />
          ))}
        </div>
      )}
    </section>
  );
}
