import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  // Bản build đưa lên mạng: không kèm source map (F12 không xem lại được code gốc),
  // nén + đổi tên biến, bỏ console.* / debugger và mọi ghi chú khỏi file JS
  build: {
    sourcemap: false,
    rolldownOptions: {
      output: {
        minify: { compress: { dropConsole: true, dropDebugger: true }, mangle: true, codegen: { legalComments: "none" } },
      },
    },
  },
  server: {
    port: 5174, // 5173 đang dùng cho web Camel
    // Cho phép mở web qua link chia sẻ tạm (Cloudflare Tunnel, ngrok, Pinggy)
    allowedHosts: [".trycloudflare.com", ".ngrok-free.app", ".ngrok-free.dev", ".pinggy.link"],
    // Chuyển tiếp /api và /uploads sang ngonngu-eq-api (cổng 5075): trình duyệt chỉ thấy địa chỉ của web
    proxy: {
      "/api": "http://localhost:5075",
      "/uploads": "http://localhost:5075",
    },
  },
});
