import useTeachers from "../hooks/useTeachers";
import { TeacherCard } from "../components/sections/Teachers";
import Breadcrumb from "../components/ui/Breadcrumb";
import { useLang } from "../i18n/LangContext";

// /giao-vien: toàn bộ đội ngũ giáo viên
export default function TeacherList() {
  const { t } = useLang();
  const teachers = useTeachers(); // admin > Giáo viên
  return (
    <>
      <Breadcrumb items={[{ label: "Về chúng tôi", to: "/gioi-thieu" }, { label: "Đội ngũ giáo viên" }]} />
      <section className="bg-[#f2f9fe]">
        <div className="mx-auto max-w-7xl px-4 py-12">
          <h1 className="reveal text-center text-3xl font-semibold uppercase text-navy md:text-4xl">{t("Đội ngũ giáo viên")}</h1>
          <p className="mt-3 text-center text-lg font-light md:text-xl">{t("Những người truyền cảm hứng cho thế hệ sau")}</p>
          <div className="reveal-stagger mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5">
            {teachers?.map((t) => (
              <TeacherCard key={t.slug} {...t} />
            ))}
            {!teachers && [0, 1, 2, 3, 4].map((i) => <div key={i} className="h-[420px] animate-pulse rounded-xl bg-white/70" />)}
          </div>
        </div>
      </section>
    </>
  );
}
