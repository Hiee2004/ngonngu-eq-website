import { programGoals } from "../../../data/pages";
import { useLang } from "../../../i18n/LangContext";

// Icon tròn cắt nguyên từ thiết kế (public/decor/goal-*.png), không tự vẽ
const icons = {
  book: "/decor/goal-ngon-ngu.png",
  heart: "/decor/goal-cam-xuc.png",
  brain: "/decor/goal-tu-duy.png",
  trophy: "/decor/goal-the-hien.png",
};

// Nền nhạt từng thẻ lấy đúng màu trong thiết kế
const cardBg = { sun: "bg-[#fffcf2]", leaf: "bg-[#fafcf5]", sky: "bg-[#f2fbfe]", rose: "bg-[#fdf3f6]" };

// 4 mục tiêu đầu trang Chương trình học / Luyện thi / Lịch khai giảng / Góc học tập (khối dùng chung).
// Theo thiết kế: thẻ nền màu nhạt, không viền, không bóng; icon tròn bên trái, chữ 2 dòng bên phải.
export default function ProgramGoals() {
  const { t } = useLang();
  return (
    <div className="reveal-stagger grid grid-cols-1 gap-[13px] sm:grid-cols-2 xl:grid-cols-4">
      {programGoals.map((g) => (
        <div key={g.label} className={`lift flex h-[95px] items-center gap-5 rounded-[10px] px-[29px] ${cardBg[g.color]}`}>
          <img src={icons[g.icon]} alt="" aria-hidden="true" className="h-[87px] w-[87px] shrink-0" />
          <p className="whitespace-pre text-lg leading-[25px] font-semibold text-navy">{t(g.label)}</p>
        </div>
      ))}
    </div>
  );
}
