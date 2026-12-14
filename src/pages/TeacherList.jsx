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
function TeacherRow({ slug, name, role, bio, image }) {
  const { t } = useLang();
  const to = `/giao-vien/${slug}`;
  return (
    <article className="flex gap-4 rounded-2xl border border-[#e3eef8] bg-white p-4 shadow-[0_2px_10px_rgba(11,63,140,0.06)]">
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

// Dải trang trí cuối trang (ngay trên sóng chân trang): chồng sách + cây bên trái,
// đồi vàng / xanh / hồng chạy ngang, trái tim + nét vàng bên phải.
// Phần dưới 120px nằm lùi xuống sau đường sóng của Footer (xem -mb-[120px] ở dưới).
function FooterScene() {
  return (
    <div className="pointer-events-none relative h-[230px] md:h-[300px]" aria-hidden="true">
      <svg viewBox="0 0 1440 300" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-full w-full">
        <defs>
          <linearGradient id="hillGreen" x1="0" x2="1">
            <stop offset="0" stopColor="#d9efa0" />
            <stop offset="0.6" stopColor="#c6e57a" />
            <stop offset="1" stopColor="#b3dc55" />
          </linearGradient>
          <linearGradient id="hillPink" x1="0" x2="1">
            <stop offset="0" stopColor="#fbd3e2" stopOpacity="0" />
            <stop offset="1" stopColor="#f7a9c8" />
          </linearGradient>
        </defs>
        <path d="M0,190 C260,150 520,140 760,175 C1000,210 1220,150 1440,60 L1440,300 L0,300Z" fill="#fbf1b3" />
        <path d="M640,230 C900,215 1180,170 1440,100 L1440,300 L640,300Z" fill="url(#hillPink)" />
        <path d="M0,215 C260,185 500,205 760,225 C1020,245 1240,190 1440,140 L1440,300 L0,300Z" fill="url(#hillGreen)" />
        <path d="M0,235 C320,215 640,250 960,245 C1180,242 1320,215 1440,190 L1440,300 L0,300Z" fill="#f2e27a" opacity="0.7" />
      </svg>

      {/* chồng sách + cây */}
      <svg viewBox="0 0 340 220" className="absolute bottom-[96px] left-0 w-48 md:w-80">
        <path d="M40 20 C20 60 22 120 40 170" stroke="#4f9a24" strokeWidth="5" fill="none" />
        <g>
          <path d="M40 60 C10 40 0 20 6 6 C30 14 44 34 40 60Z" fill="#7cc23a" />
          <path d="M42 90 C70 70 90 66 104 72 C92 92 70 100 42 90Z" fill="#8fd04a" />
          <path d="M38 115 C10 105 -4 90 0 76 C22 78 36 92 38 115Z" fill="#5fae2c" />
          <path d="M42 140 C66 124 84 122 96 128 C86 146 64 152 42 140Z" fill="#7cc23a" />
        </g>
        {/* sách, dưới lên trên */}
        <rect x="60" y="182" width="250" height="30" rx="6" fill="#f05a8a" />
        <rect x="60" y="182" width="250" height="8" rx="4" fill="#fbe3ec" />
        <rect x="80" y="150" width="225" height="32" rx="6" fill="#1fa3d6" />
        <rect x="80" y="150" width="225" height="8" rx="4" fill="#dff3fb" />
        <rect x="70" y="120" width="230" height="30" rx="6" fill="#3fc1b3" />
        <rect x="70" y="120" width="230" height="8" rx="4" fill="#e3f8f5" />
        <rect x="100" y="88" width="190" height="32" rx="6" fill="#f5a623" />
        <rect x="100" y="88" width="190" height="8" rx="4" fill="#fff1d6" />
        <path d="M270 92 L282 92 L282 116 L270 116Z" fill="#e48d0d" opacity="0.6" />
      </svg>

      {/* trái tim + nét vàng */}
      <svg viewBox="0 0 300 110" className="absolute right-[3%] bottom-[150px] hidden w-64 md:block">
        <path d="M10 98 C80 70 160 56 236 52" stroke="#fdc90f" strokeWidth="5" fill="none" strokeLinecap="round" />
        <path d="M40 104 C100 84 170 72 230 66" stroke="#f6b400" strokeWidth="3" fill="none" strokeLinecap="round" />
        <path d="M262 66 C244 50 238 38 242 28 C246 18 258 18 262 30 C266 18 280 20 282 30 C284 42 274 52 262 66Z" fill="none" stroke="#e5195f" strokeWidth="3.5" strokeLinecap="round" transform="rotate(-10 262 44) scale(1.15) translate(-36 -6)" />
      </svg>
    </div>
  );
}

// /giao-vien: toàn bộ đội ngũ giáo viên
export default function TeacherList() {
  const teachers = useTeachers(); // admin > Giáo viên
  return (
    <>
      <Breadcrumb items={[{ label: "Giới thiệu", to: "/gioi-thieu" }, { label: "Đội ngũ giáo viên" }]} />
      {/* -mb-[120px]: nền + dải trang trí chạy xuống dưới đường sóng của chân trang */}
      <section className="relative -mb-[120px] bg-[radial-gradient(ellipse_at_20%_10%,#ffffff_0%,transparent_35%),radial-gradient(ellipse_at_75%_25%,#ffffffcc_0%,transparent_30%),radial-gradient(ellipse_at_50%_0%,#fbe9f1_0%,transparent_45%),linear-gradient(180deg,#cfe8fa_0%,#e6f3fc_35%,#eef7fd_100%)]">
        <TeacherHero />
        <div className="mx-auto max-w-7xl px-4">
          <div className="grid gap-6 md:grid-cols-2 md:gap-8 lg:grid-cols-3">
            {teachers?.map((x) => (
              <TeacherRow key={x.slug} {...x} />
            ))}
            {!teachers && [0, 1, 2].map((i) => <div key={i} className="h-[340px] animate-pulse rounded-2xl bg-white/70" />)}
          </div>
        </div>
        <FooterScene />
      </section>
    </>
  );
}
