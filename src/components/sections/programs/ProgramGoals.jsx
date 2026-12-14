import { programGoals } from "../../../data/pages";
import { tones } from "../../ui/tone";
import { goalIcons } from "../../ui/GoalIcons";
import { useLang } from "../../../i18n/LangContext";

// 4 mục tiêu đầu trang Chương trình học / Luyện thi / Lịch khai giảng / Góc học tập.
// Thẻ nền trắng đặc (không trong mờ), viền + bóng theo màu; chữ giữ đúng 2 dòng như dữ liệu, không gãy thêm.
export default function ProgramGoals() {
  const { t } = useLang();
  return (
    <div className="reveal-stagger grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
      {programGoals.map((g) => {
        const tone = tones[g.color];
        const Icon = goalIcons[g.icon];
        return (
          <div key={g.label} className={`lift flex items-center gap-4 rounded-2xl border-2 bg-white px-5 py-4 shadow-[0_6px_18px_rgba(11,63,140,0.10)] ${tone.border}`}>
            <span className="h-20 w-20 shrink-0 2xl:h-24 2xl:w-24">
              <Icon />
            </span>
            <p className="whitespace-pre text-lg leading-snug font-semibold text-navy 2xl:text-xl">{t(g.label)}</p>
          </div>
        );
      })}
    </div>
  );
}
