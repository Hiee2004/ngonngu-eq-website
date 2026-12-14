import { FaCheck, FaClock, FaEnvelope, FaEnvelopeOpenText, FaPhoneAlt, FaUsers } from "react-icons/fa";
import { contactPage as c } from "../data/pages";
import { ConsultForm } from "../components/sections/Consult";
import Breadcrumb from "../components/ui/Breadcrumb";
import MapEmbed from "../components/ui/MapEmbed";
import { useLang } from "../i18n/LangContext";
import useSite, { telLink } from "../hooks/useSite";

function InfoRow({ icon: Icon, tone, label, children }) {
  const { t } = useLang();
  return (
    <div className="flex items-center gap-8 border-b border-sky/15 py-4 last:border-0">
      <span className={`flex h-24 w-24 shrink-0 items-center justify-center rounded-full text-4xl ${tone}`}>
        <Icon />
      </span>
      <div>
        <p className="text-2xl font-medium text-navy">{t(label)}</p>
        <div className="mt-2">{children}</div>
      </div>
    </div>
  );
}

// Trang "Liên hệ" (/lien-he): form tư vấn + thông tin + bản đồ
export default function Contact() {
  const { t } = useLang();
  const { info } = useSite(); // hotline, email, địa chỉ, bản đồ: admin > Cấu hình chung
  return (
    <>
      <Breadcrumb items={[{ label: "Liên hệ" }]} />
      <section className="reveal-stagger mx-auto grid max-w-7xl gap-8 px-4 py-14 lg:grid-cols-2">
        <ConsultForm className="py-10" />
        <div className="rounded-3xl bg-white p-6 shadow-[0_2px_10px_rgba(0,0,0,0.1)] md:px-8">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-lg font-medium uppercase text-rose">{t("Thông tin tư vấn")}</p>
              <h1 className="mt-3 text-3xl leading-snug font-semibold text-navy md:text-4xl">
                {t("Chúng tôi sẽ phản hồi theo thông tin bạn gửi")}
              </h1>
            </div>
            <span className="relative hidden shrink-0 text-[7rem] leading-none text-sky sm:block">
              <FaEnvelopeOpenText />
              <span className="absolute -right-2 -bottom-2 flex h-14 w-14 items-center justify-center rounded-full bg-orange-500 text-2xl text-white ring-4 ring-white">
                <FaCheck />
              </span>
            </span>
          </div>
          <p className="mt-6 text-lg">{t(c.intro)}</p>
          <div className="mt-4">
            <InfoRow icon={FaPhoneAlt} tone="bg-sky/10 text-sky" label="Hotline">
              {info.hotlines.map((p) => (
                <a key={p} href={telLink(p)} className="block text-3xl font-semibold text-navy hover:text-sky">{p}</a>
              ))}
            </InfoRow>
            <InfoRow icon={FaEnvelope} tone="bg-rose/10 text-rose" label="Email">
              <a href={`mailto:${info.email}`} className="text-xl text-navy hover:text-sky">{info.email}</a>
            </InfoRow>
            <InfoRow icon={FaUsers} tone="bg-leaf/10 text-leaf" label="Địa chỉ">
              <p className="text-lg">{info.address}</p>
            </InfoRow>
            {info.workingHours && (
              <InfoRow icon={FaClock} tone="bg-sun/15 text-sun" label="Giờ làm việc">
                <p className="text-lg">{info.workingHours}</p>
              </InfoRow>
            )}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-16">
        <h2 className="mb-8 whitespace-pre-line text-center text-3xl leading-snug font-semibold uppercase text-navy md:text-4xl">{c.centerName}</h2>
        <MapEmbed value={info.mapEmbed} name={c.mapName} address={info.address} />
      </section>
    </>
  );
}
