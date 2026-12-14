import { useEffect } from "react";

const SELECTOR = ".reveal, .reveal-stagger";

// Gắn thuộc tính data-revealed cho các khối .reveal / .reveal-stagger khi chúng được cuộn tới (CSS trong index.css).
// Gọi 1 lần ở SiteLayout; tự bắt cả các khối xuất hiện sau (dữ liệu tải từ API, đổi trang).
export default function useScrollReveal(pathname) {
  useEffect(() => {
    const root = document.documentElement;
    if (!("IntersectionObserver" in window)) return;
    root.classList.add("reveal-ready"); // chỉ ẩn khối khi JS chạy được -> tắt JS vẫn thấy nội dung

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.setAttribute("data-revealed", ""); // không dùng class: React vẽ lại className sẽ xoá mất
          io.unobserve(entry.target);
        });
      },
      { threshold: 0, rootMargin: "0px 0px -40px 0px" } // khối lọt vào màn hình 40px là hiện (khối cao không phải chờ đủ % diện tích)
    );

    const watch = (node) => {
      if (node.nodeType !== 1) return;
      if (node.matches(SELECTOR) && !node.hasAttribute("data-revealed")) io.observe(node);
      node.querySelectorAll(SELECTOR).forEach((el) => !el.hasAttribute("data-revealed") && io.observe(el));
    };
    watch(document.body);

    // Khối mới được thêm vào trang (sau khi API trả dữ liệu)
    const mo = new MutationObserver((list) => list.forEach((m) => m.addedNodes.forEach(watch)));
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, [pathname]);
}
