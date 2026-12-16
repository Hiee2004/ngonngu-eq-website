import Belief from "../components/sections/about/Belief";
import CoreValues from "../components/sections/about/CoreValues";
import Method from "../components/sections/about/Method";
import Teachers from "../components/sections/Teachers";

// Trang "Về chúng tôi" (/gioi-thieu)
export default function About() {
  return (
    <>
      {/* Banner "Triết lý giáo dục" riêng của trang này (ảnh có sẵn chữ, cắt từ thiết kế) */}
      <section className="overflow-hidden">
        <img
          src="/decor/about-hero.jpg"
          alt="Triết lý giáo dục: Nuôi dưỡng ngôn ngữ - Thức tỉnh cảm xúc - Kiến tạo tương lai. Chúng tôi tin rằng, mỗi đứa trẻ đều có một thế giới riêng và xứng đáng được tôn trọng, lắng nghe và đồng hành để phát triển toàn diện."
          className="reveal reveal-zoom block aspect-[1800/599] w-full object-cover"
          fetchPriority="high"
        />
      </section>
      <CoreValues />
      <Method />
      <Belief />
      <Teachers centered />
    </>
  );
}
