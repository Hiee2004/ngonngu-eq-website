import { Link } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";
import useSlides from "../../hooks/useSlides";
import { useLang } from "../../i18n/LangContext";

const DEFAULT = { id: 0, imageUrl: "/uploads/media/schedule-banner-5c6dbde2.jpg", title: "Lịch khai giảng khóa học mới", linkUrl: "/lich-khai-giang" };
// Nút "Xem chi tiết" vẽ sẵn trong ảnh banner mặc định nằm ở x 72.1-85.0%, y 39.3-76.4% (đo trên ảnh gốc).
// Đặt nút thật màu đặc to hơn 1 chút để che kín nút vẽ (kể cả mép sáng), không lộ viền.
const DRAWN_BUTTON = { left: "71.7%", top: "37.6%", width: "13.8%", height: "40.4%", fontSize: "1.3cqw" };

// Banner "Lịch khai giảng khóa học mới": admin > Slide & banner > "Banner Lịch khai giảng".
// Bấm cả banner để mở link. Nút "Xem chi tiết":
// - ảnh mặc định (nút đã vẽ sẵn): phủ 1 lớp đúng chỗ nút để có hiệu ứng rê chuột / bấm như nút thật
// - ảnh khác admin tải lên: vẽ 1 nút thật ở bên phải
export default function ScheduleBanner() {
  const { t } = useLang();
  const { slides, error } = useSlides("schedule-banner");
  const banner = error ? DEFAULT : slides?.[0];
  if (!banner) return null; // đang tải hoặc admin tắt banner

  const to = banner.linkUrl || "/lich-khai-giang";
  const title = banner.title || "Lịch khai giảng";
  const drawn = banner.imageUrl?.includes("schedule-banner");
  const cls = "reveal lift group relative mt-8 block overflow-hidden rounded-2xl [container-type:inline-size]"; // cqw: chữ nút co theo bề rộng banner

  const content = (
    <>
      <img src={banner.imageUrl} alt={title} className="block w-full" />
      {drawn ? (
        <span aria-hidden="true" className="banner-btn absolute flex items-center justify-center gap-[0.6em] rounded-full bg-sky font-semibold whitespace-nowrap text-white" style={DRAWN_BUTTON}>
          {t("Xem chi tiết")} <FaArrowRight className="transition-transform group-hover:translate-x-1" />
        </span>
      ) : (
        <span className="banner-btn absolute top-1/2 right-[6%] flex -translate-y-1/2 items-center gap-2 rounded-full bg-sky px-4 py-2 text-sm font-semibold text-white md:px-7 md:py-3 md:text-lg">
          {t("Xem chi tiết")} <FaArrowRight className="transition-transform group-hover:translate-x-1" />
        </span>
      )}
    </>
  );

  return to.startsWith("/") ? (
    <Link to={to} className={cls} aria-label={`${title} - ${t("Xem chi tiết")}`}>{content}</Link>
  ) : (
    <a href={to} target="_blank" rel="noreferrer" className={cls} aria-label={`${title} - ${t("Xem chi tiết")}`}>{content}</a>
  );
}
