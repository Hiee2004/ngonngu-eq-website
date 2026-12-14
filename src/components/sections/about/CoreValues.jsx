import { coreValues } from "../../../data/pages";
import { icons, tones } from "../../ui/tone";
import { useLang } from "../../../i18n/LangContext";

// Bản sắc: 3 thẻ giá trị cốt lõi, biểu tượng tròn nằm đè lên mép trên thẻ
export default function CoreValues() {
  const { t } = useLang();
  return (
    <section className="mx-auto max-w-7xl px-4 py-16">
      <div className="mx-auto max-w-4xl text-center">
        <h2 className="text-3xl font-semibold uppercase text-navy md:text-4xl">{t("Bản sắc của Ngôn ngữ và EQ")}</h2>
        <p className="mt-3 text-lg font-light md:text-xl">
          {t("Chúng tôi luôn kiên định với ba giá trị cốt lõi: Nhân văn - Thân thiện - Hiện đại, để mỗi học sinh được phát triển toàn diện về trí thức, cảm xúc và nhân cách.")}
        </p>
      </div>
      <div className="reveal-stagger mt-20 grid gap-16 md:grid-cols-3 md:gap-8">
        {coreValues.map((v) => {
          const tone = tones[v.color];
          const Icon = icons[v.icon];
          return (
            <article key={v.title} className={`relative rounded-xl border px-8 pt-20 pb-8 ${tone.soft} ${tone.border}`}>
              <span className={`absolute -top-10 left-1/2 flex h-28 w-28 -translate-x-1/2 items-center justify-center rounded-full text-5xl text-white ${tone.solid}`}>
                <Icon />
              </span>
              <h3 className="mt-4 text-center text-2xl font-semibold uppercase text-navy">{t(v.title)}</h3>
              <p className="mt-5 text-justify text-lg leading-relaxed font-light">{t(v.text)}</p>
            </article>
          );
        })}
      </div>
    </section>
  );
}
