import { Link } from "react-router-dom";
import { useLang } from "../../i18n/LangContext";

// Báo "không tìm thấy" dùng chung cho các trang chi tiết
export default function NotFoundText({ back = "/", label = "Về trang chủ" }) {
  const { t } = useLang();
  return (
    <div className="mx-auto max-w-7xl px-4 py-24 text-center">
      <p className="text-xl font-light">{t("Không tìm thấy nội dung bạn cần.")}</p>
      <Link to={back} className="mt-4 inline-block text-sky hover:underline">{t(label)}</Link>
    </div>
  );
}
