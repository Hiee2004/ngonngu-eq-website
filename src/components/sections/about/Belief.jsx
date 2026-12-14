import { belief } from "../../../data/pages";
import { useLang } from "../../../i18n/LangContext";

// "Chúng tôi tin rằng...": đoạn giới thiệu + 4 con số, bên phải là lời của người sáng lập
export default function Belief() {
  const { t } = useLang();
  return (
    <section className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 lg:grid-cols-[1fr_1.05fr]">
      <div>
        <p className="font-script text-4xl text-sky md:text-5xl">{t("Chúng tôi tin rằng...")}</p>
        <h2 className="mt-2 text-2xl font-semibold text-navy md:text-3xl">{t(belief.title)}</h2>
        <p className="mt-5 text-lg leading-relaxed font-light">{t(belief.text)}</p>
        <div className="reveal-stagger mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {belief.stats.map((s) => (
            <div key={s.label} className="rounded-xl bg-white px-4 py-4 shadow-[0_4px_12px_rgba(0,0,0,0.12)]">
              <p className={`text-3xl font-semibold ${s.color}`}>{s.value}</p>
              <p className="mt-1 leading-snug">{t(s.label)}</p>
            </div>
          ))}
        </div>
      </div>
      <figure className="reveal reveal-right grid items-center gap-8 rounded-[2rem] bg-rose/5 p-6 sm:grid-cols-[1.1fr_1fr]">
        <img src={belief.image} alt={belief.name} className="aspect-square w-full rounded-2xl object-cover" />
        <div>
          <blockquote className="text-xl leading-relaxed text-rose">“{t(belief.quote)}”</blockquote>
          <figcaption className="mt-8">
            <p className="text-2xl font-semibold text-navy">{belief.name}</p>
            <p className="mt-1 whitespace-pre-line font-light">{t(belief.role)}</p>
          </figcaption>
        </div>
      </figure>
    </section>
  );
}
