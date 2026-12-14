import { useRef } from "react";
import { FaArrowRight, FaExpand, FaMapMarkerAlt } from "react-icons/fa";
import mapSrc from "../../utils/mapSrc";
import { useLang } from "../../i18n/LangContext";

// Link mở Google Maps: nếu đã là link thì dùng luôn, nếu là địa chỉ thì tạo link tìm kiếm
function openLink(value) {
  const v = (value || "").trim();
  return /^https?:\/\//.test(v) ? v : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(v)}`;
}

// Bản đồ nhúng từ địa chỉ thường hoặc link Google Maps + thẻ thông tin góc trái + nút phóng to
export default function MapEmbed({ value, name, address }) {
  const { t } = useLang();
  const box = useRef(null);
  const src = mapSrc(value);
  if (!src) return null;
  return (
    <div ref={box} className="relative h-[360px] overflow-hidden rounded-3xl bg-ice md:h-[420px]">
      <iframe src={src} title={`${t("Bản đồ")} ${t(name)}`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="h-full w-full border-0" />
      <div className="absolute top-4 left-4 flex max-w-[calc(100%-6rem)] gap-4 rounded-2xl bg-white/95 p-5 shadow-lg md:max-w-md md:p-6">
        <FaMapMarkerAlt className="mt-1 shrink-0 text-4xl text-orange-500" />
        <div>
          <p className="text-lg font-semibold text-navy">{t(name)}</p>
          <p className="mt-1 font-light text-navy">{address}</p>
          <a href={openLink(value)} target="_blank" rel="noreferrer" className="mt-3 inline-flex items-center gap-2 text-sky hover:underline">
            {t("Xem trên Google Maps")} <FaArrowRight />
          </a>
        </div>
      </div>
      <button
        type="button"
        onClick={() => (document.fullscreenElement ? document.exitFullscreen() : box.current?.requestFullscreen?.())}
        aria-label={t("Phóng to bản đồ")}
        className="absolute top-4 right-4 flex h-14 w-14 items-center justify-center rounded-xl bg-white text-2xl text-navy shadow-lg hover:text-sky"
      >
        <FaExpand />
      </button>
    </div>
  );
}
