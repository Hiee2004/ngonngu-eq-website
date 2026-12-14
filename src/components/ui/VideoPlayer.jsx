import { useState } from "react";
import { FaPlay } from "react-icons/fa";
import { useLang } from "../../i18n/LangContext";

// Link YouTube (watch, youtu.be, shorts, embed) -> link nhúng tự phát. Không phải YouTube -> null
function youtubeEmbed(url) {
  const id = url.match(/(?:youtube\.com\/(?:watch\?v=|shorts\/|embed\/)|youtu\.be\/)([\w-]{6,})/)?.[1];
  return id ? `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0` : null;
}

// Ảnh bìa + nút phát; bấm vào thì phát video ngay trong khung (YouTube hoặc file .mp4)
export default function VideoPlayer({ videoUrl, poster, title, className = "" }) {
  const { t } = useLang();
  const [playing, setPlaying] = useState(false);
  const embed = videoUrl ? youtubeEmbed(videoUrl) : null;

  if (playing && embed) {
    return (
      <iframe src={embed} title={title} className={`aspect-video w-full rounded-xl ${className}`} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen />
    );
  }
  if (playing) {
    return <video src={videoUrl} poster={poster} controls autoPlay className={`aspect-video w-full rounded-xl bg-black ${className}`} />;
  }

  return (
    <button type="button" onClick={() => setPlaying(true)} disabled={!videoUrl} className={`group relative block w-full overflow-hidden rounded-xl ${className}`} aria-label={`${t("Phát video")}: ${t(title)}`}>
      <img src={poster} alt={title} className="aspect-video w-full object-cover transition group-hover:scale-105" />
      <span className="absolute top-1/2 left-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 text-xl text-navy shadow-lg transition group-hover:scale-110 group-hover:text-sky">
        <FaPlay className="ml-1" />
      </span>
    </button>
  );
}
