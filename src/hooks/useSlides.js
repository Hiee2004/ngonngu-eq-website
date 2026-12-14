import { useEffect, useState } from "react";
import api, { fileUrl } from "../api/client";

// Slide theo vị trí (admin > Slide & banner).
// slides = null khi đang tải, [] khi admin không bật slide nào. error = true khi không gọi được API
// -> nơi dùng tự hiện ảnh mặc định. Kết quả được nhớ lại, đổi trang không tải lại.
const cache = new Map();

export default function useSlides(position) {
  const [state, setState] = useState(() => cache.get(position) ?? { slides: null, error: false });
  useEffect(() => {
    if (cache.has(position)) return;
    let alive = true;
    api.get(`/api/slides?position=${encodeURIComponent(position)}`)
      .then((list) => ({ slides: (list ?? []).map((s) => ({ ...s, imageUrl: fileUrl(s.imageUrl) })), error: false }))
      .catch(() => ({ slides: [], error: true }))
      .then((result) => {
        if (!result.error) cache.set(position, result);
        if (alive) setState(result);
      });
    return () => {
      alive = false;
    };
  }, [position]);
  return state;
}
