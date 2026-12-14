import { Link } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";
import useTeachers from "../hooks/useTeachers";
import Breadcrumb from "../components/ui/Breadcrumb";
import { useLang } from "../i18n/LangContext";

// Chiếc lá xanh (vẽ bằng SVG) - ghép nhiều lá thành chùm ở góc băng tiêu đề
function Leaf({ className, style }) {
  return (
    <svg viewBox="0 0 120 60" className={className} style={style} aria-hidden="true">
      <defs>
        <linearGradient id="leafFill" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#b7e35a" />
          <stop offset="1" stopColor="#3f9b1c" />
        </linearGradient>
      </defs>
      <path d="M2 30 C30 2 88 0 118 30 C88 60 30 58 2 30Z" fill="url(#leafFill)" />
      <path d="M4 30 C40 27 80 27 116 30" stroke="#e9f8c8" strokeWidth="2" fill="none" opacity="0.8" />
    </svg>
  );
}

// Băng tiêu đề: nền trời, lá ở hai góc, chữ viết tay bên trái, máy bay giấy bên phải
function TeacherHero() {
  const { t } = useLang();
  return (
    <div className="relative overflow-hidden px-4 pt-14 pb-10 md:pt-24 md:pb-16">
      {/* lá góc trái trên */}
      <Leaf className="absolute -top-4 -left-6 w-28 md:w-40" style={{ transform: "rotate(35deg)" }} />
      <Leaf className="absolute top-6 -left-10 w-24 md:w-32" style={{ transform: "rotate(70deg)" }} />
      {/* lá bên phải */}
      <Leaf className="absolute top-2 -right-10 w-28 md:w-36" style={{ transform: "rotate(130deg)" }} />
      <Leaf className="absolute top-28 -right-8 hidden w-24 md:block" style={{ transform: "rotate(160deg)" }} />
      <Leaf className="absolute top-44 -right-12 hidden w-28 md:block" style={{ transform: "rotate(200deg)" }} />

      {/* chữ viết tay "Cùng con vững bước tương lai" */}
      <div className="absolute top-24 left-[2%] hidden -rotate-12 font-script leading-tight text-navy xl:block">
        <p className="pl-10 text-[1.7rem]">{t("Cùng con")}</p>
        <p className="text-[1.7rem]">{t("vững bước tương lai")}</p>
        <svg viewBox="0 0 60 56" className="absolute top-9 -right-11 w-10 text-rose" aria-hidden="true">
          <path d="M30 52 C10 34 2 24 6 14 C10 4 24 4 30 16 C36 4 52 6 54 16 C56 28 42 38 30 52Z" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" />
        </svg>
        <svg viewBox="0 0 160 14" className="mt-2 ml-2 w-40 text-rose" aria-hidden="true">
          <path d="M2 12 C50 4 110 2 158 4" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
        </svg>
      </div>

      {/* máy bay giấy + vệt bay */}
      <svg viewBox="0 0 340 170" className="absolute top-14 right-[6%] hidden w-72 text-sky xl:block" aria-hidden="true">
        <path d="M4 150 C70 172 140 160 176 120 C196 98 170 78 162 98 C154 120 196 124 226 96" fill="none" stroke="currentColor" strokeWidth="3" strokeDasharray="12 10" strokeLinecap="round" />
        <g fill="none" stroke="currentColor" strokeWidth="5" strokeLinejoin="round">
          <path d="M236 52 L334 6 L292 112 L270 76 Z" />
          <path d="M270 76 L334 6" />
          <path d="M270 76 L262 110 L282 92" />
        </g>
      </svg>

      <div className="relative text-center">
        <h1 className="mx-auto text-2xl font-semibold text-navy md:text-[2rem] xl:whitespace-nowrap">
          {t("Những người thắp sáng hành trình")} <span className="text-sky">{t("tri thức")}</span> {t("và")} <span className="text-rose">{t("cảm xúc")}</span>
        </h1>
        <p className="mt-3 text-lg font-light text-navy italic md:text-2xl">{t("Tận tâm – Chuyên nghiệp – Truyền cảm hứng")}</p>
        <svg viewBox="0 0 400 24" className="mx-auto mt-6 w-64 md:w-96" aria-hidden="true">
          <defs>
            <linearGradient id="brush" x1="0" x2="1">
              <stop offset="0" stopColor="#fdc90f" stopOpacity="0.2" />
              <stop offset="0.5" stopColor="#fdc90f" />
              <stop offset="1" stopColor="#f6a609" stopOpacity="0.3" />
            </linearGradient>
          </defs>
          <path d="M2 20 C120 2 280 2 398 18 C280 8 120 10 2 20Z" fill="url(#brush)" />
        </svg>
      </div>
    </div>
  );
}

// Thẻ ngang: ảnh bên trái, tên - chức vụ - gạch - giới thiệu - Xem chi tiết bên phải
// trail: vệt bay nét đứt có vòng xoắn, thò ra từ góc dưới phải thẻ cuối hàng 1 (chỉ khổ 3 cột).
// Các thẻ đều "relative" nên thẻ hàng sau vẽ đè lên phần vệt lấn vào, giống mẫu.
function TeacherRow({ slug, name, role, bio, image, trail }) {
  const { t } = useLang();
  const to = `/giao-vien/${slug}`;
  return (
    <article className="relative flex gap-4 rounded-2xl border border-[#e3eef8] bg-white p-4 shadow-[0_2px_10px_rgba(11,63,140,0.06)]">
      {trail && (
        <svg viewBox="0 0 230 80" className="pointer-events-none absolute top-[calc(100%-30px)] left-[calc(100%-60px)] hidden w-[230px] text-sky lg:block" aria-hidden="true">
          <path
            d="M4 50 C30 64 60 74 90 66 C112 60 128 50 140 40 C152 28 150 10 138 10 C124 10 120 28 134 38 C148 48 175 46 230 40"
            fill="none" stroke="currentColor" strokeWidth="3" strokeDasharray="10 9" strokeLinecap="round"
          />
        </svg>
      )}
      <Link to={to} className="w-[46%] shrink-0">
        <img src={image} alt={name} className="aspect-[220/300] w-full rounded-lg object-cover" />
      </Link>
      <div className="flex min-w-0 flex-1 flex-col pt-5">
        <h2 className="text-xl font-semibold text-navy">
          <Link to={to} className="hover:text-sky">{name}</Link>
        </h2>
        <p className="font-light text-navy">{role}</p>
        <span className="mt-3 block h-[3px] w-28 bg-navy" />
        <p className="mt-6 line-clamp-4 font-light text-navy italic">{bio}</p>
        <Link to={to} className="mt-auto flex items-center gap-2 pt-4 pb-2 font-light text-sky hover:underline">
          {t("Xem chi tiết")} <FaArrowRight />
        </Link>
      </div>
    </article>
  );
}

// Tranh cuối trang (cắt nguyên từ thiết kế): chồng sách + cây, đồi vàng / xanh / hồng, trái tim,
// và luôn cả đường sóng xanh của chân trang - nên Footer ở trang này không vẽ sóng riêng (xem Footer.jsx).
// Mép trên mờ dần để hoà vào nền trời của trang.
function FooterScene() {
  return (
    <img
      src="/decor/teacher-footer.jpg"
      alt=""
      aria-hidden="true"
      className="mt-6 -mb-[3px] block h-[130px] w-full object-cover object-[left_bottom] [mask-image:linear-gradient(to_bottom,transparent,#000_12%)] sm:h-auto"
    />
  );
}

// /giao-vien: toàn bộ đội ngũ giáo viên
export default function TeacherList() {
  const teachers = useTeachers(); // admin > Giáo viên
  return (
    <>
      <Breadcrumb items={[{ label: "Giới thiệu", to: "/gioi-thieu" }, { label: "Đội ngũ giáo viên" }]} />
      <section className="overflow-x-clip bg-[radial-gradient(ellipse_at_20%_10%,#ffffff_0%,transparent_35%),radial-gradient(ellipse_at_75%_25%,#ffffffcc_0%,transparent_30%),radial-gradient(ellipse_at_50%_0%,#fbe9f1_0%,transparent_45%),linear-gradient(180deg,#cfe8fa_0%,#e6f3fc_35%,#eef7fd_100%)]">
        <TeacherHero />
        <div className="mx-auto max-w-7xl px-4">
          <div className="grid gap-6 md:grid-cols-2 md:gap-8 lg:grid-cols-3">
            {teachers?.map((x, i) => (
              <TeacherRow key={x.slug} {...x} trail={i === 2 && teachers.length > 3} />
            ))}
            {!teachers && [0, 1, 2].map((i) => <div key={i} className="h-[340px] animate-pulse rounded-2xl bg-white/70" />)}
          </div>
        </div>
        <FooterScene />
      </section>
    </>
  );
}
