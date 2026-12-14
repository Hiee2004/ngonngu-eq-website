import { FaBookOpen, FaBrain, FaHeart, FaTrophy, FaUsers } from "react-icons/fa";
import { LuLightbulb } from "react-icons/lu";

// Bảng màu theo tông (viết đủ tên lớp để Tailwind nhận ra)
export const tones = {
  sun: { solid: "bg-sun", soft: "bg-sun/5", border: "border-sun/50", text: "text-sun" },
  leaf: { solid: "bg-leaf", soft: "bg-leaf/5", border: "border-leaf/50", text: "text-leaf" },
  sky: { solid: "bg-sky", soft: "bg-sky/5", border: "border-sky/50", text: "text-sky" },
  rose: { solid: "bg-rose", soft: "bg-rose/5", border: "border-rose/50", text: "text-rose" },
};

export const icons = { book: FaBookOpen, users: FaUsers, idea: LuLightbulb, heart: FaHeart, brain: FaBrain, trophy: FaTrophy };
