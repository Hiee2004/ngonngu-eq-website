// Tranh cuối trang (cắt nguyên từ thiết kế): chồng sách + cây, đồi vàng / xanh / hồng, trái tim,
// và luôn cả đường sóng xanh của chân trang. Trang nào dùng khối này thì Footer không vẽ sóng riêng
// (danh sách trang ở SCENE_PAGES bên dưới, Footer.jsx đọc).
// Mép trên mờ dần để hoà vào nền trời của trang.
export const SCENE_PAGES = ["/giao-vien", "/lich-khai-giang"];

export default function FooterScene({ src }) {
  return (
    <img
      src={src}
      alt=""
      aria-hidden="true"
      className="mt-6 -mb-[3px] block h-[130px] w-full object-cover object-[left_bottom] [mask-image:linear-gradient(to_bottom,transparent,#000_12%)] sm:h-auto"
    />
  );
}
