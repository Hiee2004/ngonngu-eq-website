import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import "swiper/css";
import { useLang } from "../../i18n/LangContext";

const arrow = "absolute top-1/2 z-10 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white text-navy shadow-md transition hover:text-sky md:flex disabled:cursor-default disabled:opacity-40 disabled:hover:text-navy";

// Băng trượt có 2 nút tròn trái/phải nằm ngoài khung
// <Carousel items={...} perView={3} render={(item) => <Card {...item} />} />
// Nút tự gọi swiper.slidePrev/slideNext (không dùng module Navigation gắn qua ref: Swiper 14 không nhận nút nên bấm không chạy)
export default function Carousel({ items, render, perView = 3, gap = 24 }) {
  const { t } = useLang();
  const [swiper, setSwiper] = useState(null);
  const [edge, setEdge] = useState({ start: true, end: false });
  const update = (s) => setEdge({ start: s.isBeginning, end: s.isEnd });

  return (
    <div className="reveal relative md:px-0">
      <button type="button" onClick={() => swiper?.slidePrev()} disabled={edge.start} className={`${arrow} -left-6 xl:-left-16`} aria-label={t("Trước")}>
        <FaChevronLeft />
      </button>
      <Swiper
        spaceBetween={gap}
        slidesPerView={1.15}
        breakpoints={{ 640: { slidesPerView: Math.min(2, perView) }, 1024: { slidesPerView: perView } }}
        onSwiper={(s) => {
          setSwiper(s);
          update(s);
        }}
        onSlideChange={update}
        onResize={update}
        onBreakpoint={update}
        className="!-mt-3 !pt-3 !pb-6"
      >
        {items.map((item, i) => (
          <SwiperSlide key={i} className="!h-auto">
            {render(item)}
          </SwiperSlide>
        ))}
      </Swiper>
      <button type="button" onClick={() => swiper?.slideNext()} disabled={edge.end} className={`${arrow} -right-6 xl:-right-16`} aria-label={t("Sau")}>
        <FaChevronRight />
      </button>
    </div>
  );
}
