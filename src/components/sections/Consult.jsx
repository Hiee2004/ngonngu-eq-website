import { useState } from "react";
import { FaCaretDown, FaPaperPlane } from "react-icons/fa";
import { linkedOptions } from "../../utils/search";
import useCourses from "../../hooks/useCourses";
import { useLang } from "../../i18n/LangContext";
import api from "../../api/client";
import useSite, { telLink } from "../../hooks/useSite";

// Khung chung của các ô; ô 1 dòng bo tròn hẳn, ô nội dung là hình chữ nhật bo 4 góc
const box = "w-full border border-sky/50 bg-white px-5 font-light text-navy outline-none placeholder:text-navy focus:border-sky";
const field = `${box} h-14 rounded-full`;
const empty = { name: "", phone: "", email: "", grade: "", subject: "", message: "" };

function Select({ value, onChange, placeholder, options }) {
  const { t } = useLang();
  return (
    <label className="relative block">
      <select value={value} onChange={onChange} required className={`${field} cursor-pointer appearance-none pr-14`}>
        <option value="">{t(placeholder)}</option>
        {options.map((o) => (
          <option key={o} value={o}>
            {t(o)}
          </option>
        ))}
      </select>
      <span className="pointer-events-none absolute top-1.5 right-1.5 flex h-11 w-11 items-center justify-center rounded-full bg-sky text-white">
        <FaCaretDown />
      </span>
    </label>
  );
}

// Nút dài có hình máy bay giấy ở đầu phải
function ChatButton({ href, label, color }) {
  return (
    <a href={href} target="_blank" rel="noreferrer" className={`relative flex h-16 items-center justify-center rounded-full text-2xl font-semibold uppercase text-white transition hover:brightness-105 ${color}`}>
      {label}
      <span className="absolute right-1 flex h-14 w-14 items-center justify-center rounded-full bg-white text-2xl">
        <FaPaperPlane className={color === "bg-sky" ? "text-sky" : "text-sun"} />
      </span>
    </a>
  );
}

// Form đăng ký nhận tư vấn (dùng ở trang chủ và trang Liên hệ)
export function ConsultForm({ className = "" }) {
  const { t } = useLang();
  const [form, setForm] = useState(empty);
  const [done, setDone] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const set = (k) => (e) => {
    setForm({ ...form, [k]: e.target.value });
    setDone(false);
  };
  const catalog = useCourses();
  const { grades, subjects } = linkedOptions(form.grade, form.subject, catalog?.all);

  // Gửi lên API -> admin xem trong mục "Đăng ký tư vấn". Lỗi thì giữ nguyên chữ đã nhập.
  const submit = async (e) => {
    e.preventDefault();
    if (sending) return;
    setSending(true);
    setError("");
    try {
      await api.post("/api/contacts", {
        fullName: form.name.trim(),
        phone: form.phone.trim(),
        email: form.email.trim() || null,
        grade: form.grade || null,
        subject: form.subject || null,
        message: form.message.trim() || null,
      });
      setDone(true);
      setForm(empty);
    } catch (err) {
      setError(err.message);
    } finally {
      setSending(false);
    }
  };

  return (
    <form onSubmit={submit} className={`rounded-3xl bg-ice p-6 shadow-[0_4px_8px_rgba(0,0,0,0.12)] md:px-10 ${className}`}>
      <h3 className="mb-5 text-center text-2xl font-semibold uppercase text-navy md:text-3xl">{t("Đăng ký nhận tư vấn")}</h3>
      <div className="space-y-4">
        <input value={form.name} onChange={set("name")} required placeholder={t("Họ và tên*")} className={field} />
        <input value={form.phone} onChange={set("phone")} required pattern="[0-9 .+]{9,15}" title={t("Số điện thoại 9-15 chữ số")} placeholder={t("Điện thoại*")} className={field} />
        <input type="email" value={form.email} onChange={set("email")} required placeholder={t("Email*")} className={field} />
        <div className="grid gap-4 sm:grid-cols-2">
          <Select value={form.grade} onChange={set("grade")} placeholder="Lớp học*" options={grades} />
          <Select value={form.subject} onChange={set("subject")} placeholder="Môn học*" options={subjects} />
        </div>
        <textarea value={form.message} onChange={set("message")} rows="5" placeholder={t("Nội dung cần tư vấn")} className={`${box} resize-none rounded-2xl py-4`} />
        {error && <p role="alert" className="rounded-xl bg-white p-3 text-center text-rose">{error}</p>}
        {done && <p role="status" className="rounded-xl bg-white p-3 text-center text-green-700">{t("Cảm ơn bạn! Chúng tôi sẽ liên hệ tư vấn trong thời gian sớm nhất.")}</p>}
        <button disabled={sending} className="h-16 w-full rounded-full bg-sky text-2xl font-semibold uppercase text-white transition hover:brightness-110 disabled:cursor-wait disabled:opacity-70">
          {sending ? t("Đang gửi...") : t("Tư vấn ngay")}
        </button>
      </div>
    </form>
  );
}

// "Bắt đầu từ việc hiểu con": form đăng ký tư vấn + liên hệ nhanh
export default function Consult() {
  const { t } = useLang();
  const { info } = useSite(); // Messenger, Zalo, hotline: admin > Cấu hình chung > Liên hệ
  return (
    <section id="tu-van" className="mx-auto max-w-7xl scroll-mt-40 px-4 py-14">
      <div className="mb-8 text-center">
        <h2 className="text-2xl font-semibold uppercase text-navy md:text-[30px]">{t("Bắt đầu từ việc hiểu con")}</h2>
        <p className="mx-auto mt-3 max-w-4xl text-lg font-light text-navy md:text-xl">
          {t("Mỗi học sinh có một điểm mạnh, một nhu cầu và một hành trình riêng. Hãy để chúng tôi cùng gia đình tìm chương trình phù hợp")}
        </p>
      </div>

      <div className="reveal-stagger grid gap-6 lg:grid-cols-[1fr_0.42fr]">
        <ConsultForm />

        <div className="flex flex-col rounded-3xl bg-ice p-8 shadow-[0_4px_8px_rgba(0,0,0,0.12)]">
          <div className="space-y-9 pt-4">
            {info.messenger && <ChatButton href={info.messenger} label="Messenger" color="bg-sky" />}
            {info.zaloUrl && <ChatButton href={info.zaloUrl} label="Zalo" color="bg-sun" />}
          </div>
          <hr className="mx-6 my-12 border-t-4 border-sky" />
          <h3 className="text-center text-3xl font-semibold uppercase text-navy">{t("Tư vấn nhanh")}</h3>
          <div className="mt-8 space-y-6">
            {info.hotlines.map((p) => (
              <a key={p} href={telLink(p)} className="block rounded-full border border-sky/60 bg-white py-3 text-center text-3xl font-semibold text-sky hover:bg-sky hover:text-white">
                {p}
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
