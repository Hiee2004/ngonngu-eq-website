import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaCaretDown } from "react-icons/fa";
import { LuBookOpenText, LuNotebookPen } from "react-icons/lu";
import { linkedOptions } from "../../utils/search";
import useCourses from "../../hooks/useCourses";
import { useLang } from "../../i18n/LangContext";
import { searchUrl } from "../../utils/cleanUrl";

// Ô chọn có nút tròn vàng bên phải
function PillSelect({ icon: Icon, placeholder, options, value, onChange }) {
  const { t } = useLang();
  return (
    <label className="relative flex h-12 w-full shrink-0 items-center rounded-full bg-white pr-1 pl-4 lg:w-auto lg:flex-1">
      <Icon className="shrink-0 text-2xl text-navy" />
      <select value={value} onChange={(e) => onChange(e.target.value)} className="h-full w-full cursor-pointer appearance-none bg-transparent pr-12 pl-3 text-lg font-light text-navy outline-none">
        <option value="">{t(placeholder)}</option>
        {options.map((o) => (
          <option key={o} value={o}>
            {t(o)}
          </option>
        ))}
      </select>
      <span className="pointer-events-none absolute right-1 flex h-10 w-10 items-center justify-center rounded-full bg-sun text-white">
        <FaCaretDown />
      </span>
    </label>
  );
}

// Thanh "Tìm các khóa học phù hợp" dưới banner
export default function CourseSearch() {
  const { t } = useLang();
  const [grade, setGrade] = useState("");
  const [subject, setSubject] = useState("");
  const navigate = useNavigate();
  const catalog = useCourses();
  const { grades, subjects } = linkedOptions(grade, subject, catalog?.all);

  const submit = (e) => {
    e.preventDefault();
    navigate(searchUrl({ lop: grade, mon: subject })); // URL gọn: /tim-kiem/lop/9/mon/ngu-van
  };

  return (
    <section className="mx-auto max-w-7xl px-4 pt-8">
      <form onSubmit={submit} className="reveal flex flex-col gap-5 rounded-2xl bg-sky p-6 lg:flex-row lg:items-center lg:gap-8">
        <p className="font-semibold leading-snug text-white lg:w-80 lg:border-r lg:border-white/70 lg:pr-8">
          {t("Tìm các khóa học phù hợp với bạn và giúp con đường học vấn của bạn thành công")}
        </p>
        <PillSelect icon={LuBookOpenText} placeholder="Lớp học" options={grades} value={grade} onChange={setGrade} />
        <PillSelect icon={LuNotebookPen} placeholder="Môn học" options={subjects} value={subject} onChange={setSubject} />
        <button className="btn-fx h-12 rounded-full bg-sun px-16 text-lg font-semibold text-white">{t("Tìm kiếm")}</button>
      </form>
    </section>
  );
}
