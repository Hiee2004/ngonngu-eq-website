import { Link } from "react-router-dom";
import { FaArrowRight, FaCalendarAlt, FaClock, FaDownload, FaFileAlt, FaFilePdf } from "react-icons/fa";
import { fileUrl } from "../../api/client";
import { docKindLabel } from "../../utils/docApi";
import { useLang } from "../../i18n/LangContext";

const levelColor = { "Tiểu học": "bg-sun", THCS: "bg-leaf", THPT: "bg-sky" };

// Thẻ tài liệu / đề thi trong Kho tài liệu: loại, cấp - lớp, môn, năm học, số trang / thời gian
export default function DocCard({ doc }) {
  const { t } = useLang();
  const isExam = doc.kind === "exam";
  const to = `/tai-lieu/${doc.slug}`;
  return (
    <article className="lift flex h-full flex-col overflow-hidden rounded-2xl border border-sky/30 bg-white">
      <Link to={to} className={`relative flex h-36 items-center justify-center ${isExam ? "bg-rose/10" : "bg-leaf/10"}`}>
        {doc.thumbnail ? (
          <img src={fileUrl(doc.thumbnail)} alt={doc.title} className="h-full w-full object-cover" />
        ) : (
          <FaFilePdf className={`text-6xl ${isExam ? "text-rose" : "text-leaf"}`} />
        )}
        <span className={`absolute top-3 left-3 rounded-full px-3 py-1 text-sm font-semibold text-white ${isExam ? "bg-rose" : "bg-leaf"}`}>{t(docKindLabel[doc.kind])}</span>
        {doc.year && <span className="absolute top-3 right-3 rounded-full bg-white/95 px-3 py-1 text-sm font-semibold text-navy shadow">{doc.year}</span>}
      </Link>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex flex-wrap gap-2 text-sm">
          <span className={`rounded-full px-3 py-0.5 font-medium text-white ${levelColor[doc.level] ?? "bg-navy"}`}>{t(doc.level)}{doc.grade ? ` · ${t(doc.grade)}` : ""}</span>
          {doc.subject && <span className="rounded-full bg-ice px-3 py-0.5 font-medium text-navy">{t(doc.subject)}</span>}
        </div>
        <h3 className="mt-3 text-lg leading-snug font-semibold text-navy">
          <Link to={to} className="hover:text-sky">{doc.title}</Link>
        </h3>
        <p className="mt-2 line-clamp-2 font-light">{doc.summary}</p>
        <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-1 pt-4 text-sm font-light text-navy/70">
          {isExam ? doc.duration && <span className="flex items-center gap-1"><FaClock /> {t(doc.duration)}</span> : doc.pages && <span className="flex items-center gap-1"><FaFileAlt /> {doc.pages} {t("trang")}</span>}
          {doc.year && <span className="flex items-center gap-1"><FaCalendarAlt /> {t("Năm học")} {doc.year}</span>}
          {doc.downloads > 0 && <span className="flex items-center gap-1"><FaDownload /> {doc.downloads}</span>}
        </div>
        <Link to={to} className="mt-4 text-sky">
          <span className="link-fx flex items-center gap-2">{t("Xem tài liệu")} <FaArrowRight /></span>
        </Link>
      </div>
    </article>
  );
}
