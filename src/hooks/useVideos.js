import { useEffect, useState } from "react";
import api, { fileUrl } from "../api/client";
import { corner } from "../data/home";
import { lessonVideos } from "../data/pages";

// Video bài giảng (admin > Video bài giảng). Tải 1 lần cho cả web; API lỗi -> dùng video mẫu trong data/.
// Trả về { list: [{ title, summary, poster, videoUrl }], featured: { title, summary, description, poster, videoUrl, to } | null }
const f = corner.featured;
const fallback = {
  list: lessonVideos,
  featured: { title: f.title, summary: f.tagline, description: f.summary, poster: f.image, videoUrl: f.videoUrl, to: f.to },
};

const toVideo = (v) => ({
  id: v.id, title: v.title, summary: v.summary, description: v.description ?? "",
  poster: fileUrl(v.posterUrl), videoUrl: fileUrl(v.videoUrl), to: v.linkUrl || null,
});

let cache = null;
let pending = null;
const listeners = new Set();

export function clearVideoCache() {
  cache = null;
  pending = null;
}

function load() {
  pending ??= api.get("/api/videos")
    .then((items) => ({ list: items.map(toVideo), featured: items.find((x) => x.isFeatured) ? toVideo(items.find((x) => x.isFeatured)) : null }))
    .catch(() => fallback)
    .then((v) => {
      cache = v;
      listeners.forEach((fn) => fn(v));
      return v;
    });
  return pending;
}

export default function useVideos() {
  const [videos, setVideos] = useState(cache);
  useEffect(() => {
    listeners.add(setVideos);
    if (cache) setVideos(cache);
    else load();
    return () => listeners.delete(setVideos);
  }, []);
  return videos; // null = đang tải
}
