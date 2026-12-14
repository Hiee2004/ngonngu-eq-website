import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { FaCalendarAlt, FaClock, FaFileAlt, FaFilePdf, FaGraduationCap, FaListOl } from "react-icons/fa";
import api, { fileUrl } from "../api/client";
import Breadcrumb from "../components/ui/Breadcrumb";
import DocCard from "../components/docs/DocCard";
import { docKindLabel, getStaticDoc } from "../utils/docApi";
import { useLang } from "../i18n/LangContext";
import { docsUrl } from "../utils/cleanUrl";

// Khung thông tin + 1 nút "Tải về bản PDF".
// Có file PDF (chọn từ Thư viện) -> tải file đó; chưa có -> mở hộp in để lưu trang thành PDF (đủ cả đáp án)
function MaterialBox({ doc, fromApi }) {
  const { t } = useLang();
  const isExam = doc.kind === "exam";
  const file = doc.fileUrl ? fileUrl(doc.fileUrl) : null;
  const count = () => fromApi && api.post(`/api/documents/${doc.id}/download`).catch(() => {}); // đếm lượt tải
  const savePdf = () => {
    count();
    document.querySelectorAll(".exam-answer").forEach((d) => (d.open = true));
    window.print();
  };
  const btn = "btn-fx inline-flex items-center gap-2 rounded-full bg-rose px-6 py-3 font-semibold text-white";
  const items = [
    { icon: FaFileAlt, label: t("Môn học"), value: t(doc.subject) },
    { icon: FaGraduationCap, label: t("Cấp học"), value: [doc.level, doc.grade].filter(Boolean).map(t).join(" · ") },
    { icon: FaCalendarAlt, label: t("Năm học"), value: doc.year },
    isExam ? { icon: FaClock, label: t("Thời gian làm bài"), value: t(doc.duration) } : { icon: FaListOl, label: t("Số trang"), value: doc.pages && `${doc.pages} ${t("trang")}` },
    isExam && { icon: FaListOl, label: t("Số câu"), value: doc.questions && `${doc.questions} ${t("câu")}` },
  ].filter((x) => x && x.value);

  return (
    <div className="no-print mt-6 rounded-2xl border border-sky/30 bg-ice p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className={`rounded-full px-4 py-1 text-sm font-semibold text-white ${isExam ? "bg-rose" : "bg-leaf"}`}>
          {t(isExam ? "Đề thi có đáp án" : "Tài liệu ôn tập")}
        </span>
        {file ? (
          <a href={file} download onClick={count} className={btn}><FaFilePdf /> {t("Tải về bản PDF")}</a>
        ) : (
          <button type="button" onClick={savePdf} className={btn}><FaFilePdf /> {t("Tải về bản PDF")}</button>
        )}
      </div>
      <dl className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-5">
        {items.map((x) => (
          <div key={x.label} className="rounded-xl bg-white px-4 py-3">
            <dt className="flex items-center gap-2 text-sm font-light text-navy/70"><x.icon className="text-sky" /> {x.label}</dt>
            <dd className="mt-1 font-semibold text-navy">{x.value}</dd>
          </div>
        ))}
      </dl>
      {doc.downloads > 0 && <p className="mt-3 text-sm font-light text-navy/70">{doc.downloads} {t("lượt tải")}</p>}
    </div>
  );
}

// /tai-lieu/:slug  (đọc từ API: bảng StudyDocs; API chưa chạy -> dữ liệu mẫu)
export default function DocDetail() {
  const { t } = useLang();
  const { slug } = useParams();
  const [state, setState] = useState({ loading: true });

  useEffect(() => {
    let ignore = false;
    setState({ loading: true });
    api.get(`/api/documents/${slug}`)
      .then((data) => ({ ...data, fromApi: true }))
      .catch((err) => (err.status === 404 ? null : getStaticDoc(slug))) // 404 = đã ẩn/không có; lỗi mạng -> dữ liệu mẫu
      .then((data) => !ignore && setState({ loading: false, data }));
    return () => {
      ignore = true;
    };
  }, [slug]);

  const doc = state.data?.item;
  useEffect(() => {
    document.title = doc ? `${doc.title} | Ngôn ngữ và EQ` : "Ngôn ngữ và EQ";
  }, [doc]);

  if (state.loading) return <p className="mx-auto max-w-7xl px-4 py-24 text-center text-navy/60">{t("Đang tải...")}</p>;
  if (!doc) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-24 text-center">
        <h1 className="text-2xl font-semibold text-navy">{t("Không tìm thấy tài liệu")}</h1>
        <Link to="/tai-lieu" className="mt-4 inline-block text-sky underline">← {t("Quay lại Kho tài liệu")}</Link>
      </div>
    );
  }

  const listLink = (extra) => docsUrl({ kind: doc.kind, ...extra });
  return (
    <>
      <div className="no-print">
        <Breadcrumb items={[{ label: "Kho tài liệu", to: "/tai-lieu" }, { label: docKindLabel[doc.kind], to: docsUrl({ kind: doc.kind }) }, { label: "Chi tiết" }]} />
      </div>
      <div className="mx-auto max-w-5xl px-4 py-12">
        <div className="no-print flex flex-wrap gap-2 text-sm">
          <Link to={listLink({ level: doc.level })} className="rounded-full bg-navy px-3 py-1 text-white hover:bg-sky">{doc.level}</Link>
          {doc.subject && <Link to={listLink({ subject: doc.subject })} className="rounded-full bg-ice px-3 py-1 text-navy hover:bg-sky hover:text-white">{doc.subject}</Link>}
          {doc.year && <Link to={listLink({ year: doc.year })} className="rounded-full bg-sun/20 px-3 py-1 text-navy hover:bg-sun">{t("Năm học")} {doc.year}</Link>}
        </div>
        <h1 className="mt-4 text-3xl leading-snug font-semibold text-navy md:text-4xl">{doc.title}</h1>
        {doc.summary && <p className="mt-6 border-l-4 border-sun pl-4 text-lg font-medium italic">{doc.summary}</p>}
        <MaterialBox doc={doc} fromApi={state.data.fromApi} />
        <div className="rich-content mt-8" dangerouslySetInnerHTML={{ __html: doc.content }} />

        {state.data.related.length > 0 && (
          <section className="no-print mt-14 border-t border-sky/20 pt-10">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <h2 className="text-2xl font-semibold uppercase text-navy">{t(`${docKindLabel[doc.kind]} ${doc.level} khác`)}</h2>
              <Link to={listLink({ level: doc.level })} className="text-sky hover:underline">{t("Xem tất cả")} →</Link>
            </div>
            <div className="reveal-stagger mt-6 grid gap-8 sm:grid-cols-2">
              {state.data.related.map((d) => <DocCard key={d.id} doc={d} />)}
            </div>
          </section>
        )}
      </div>
    </>
  );
}
