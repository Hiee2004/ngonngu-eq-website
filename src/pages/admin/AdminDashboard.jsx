import { Link, useOutletContext } from "react-router-dom";
import { FaEnvelopeOpenText, FaNewspaper, FaPenFancy, FaPlus, FaImages, FaCog, FaExternalLinkAlt, FaBookOpen, FaGraduationCap, FaChalkboardTeacher } from "react-icons/fa";
import api from "../../api/client";
import useFetch from "../../hooks/useFetch";
import useSite from "../../hooks/useSite";
import { formatDateTime } from "../../utils/format";
import { toast } from "../../utils/toast";
import { btnGhost, cardCls } from "../../utils/adminStyles";

// Một ô số liệu, bấm vào thì tới trang quản lý tương ứng
function Stat({ to, icon: Icon, label, value, highlight }) {
  return (
    <Link
      to={to}
      className={`group flex items-center gap-4 rounded-lg border bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md ${
        highlight ? "border-rose" : "border-gray-200"
      }`}
    >
      <span className={`flex h-12 w-12 items-center justify-center rounded-full text-xl ${highlight ? "bg-rose text-white" : "bg-ice text-navy"}`}>
        <Icon />
      </span>
      <span>
        <span className="block text-2xl font-bold text-gray-800">{value ?? "–"}</span>
        <span className="text-sm text-gray-500 group-hover:text-navy">{label}</span>
      </span>
    </Link>
  );
}

const quickActions = [
  { to: "/admin/posts/new", icon: FaPenFancy, label: "Viết bài mới" },
  { to: "/admin/courses/new", icon: FaBookOpen, label: "Thêm khoá học" },
  { to: "/admin/exams/new", icon: FaGraduationCap, label: "Thêm khoá luyện thi" },
  { to: "/admin/teachers", icon: FaChalkboardTeacher, label: "Sửa đội ngũ giáo viên" },
  { to: "/admin/slides", icon: FaImages, label: "Đổi slide / banner" },
  { to: "/admin/config", icon: FaCog, label: "Sửa hotline, địa chỉ..." },
];

export default function AdminDashboard() {
  const { me, refreshUnread } = useOutletContext();
  const { config } = useSite();
  const contacts = useFetch("/api/contacts?status=unread&page=1&pageSize=5");
  const { data: posts } = useFetch("/api/posts/admin?page=1&pageSize=1");
  const { data: drafts } = useFetch("/api/posts/admin?status=draft&page=1&pageSize=1");
  const { data: courses } = useFetch("/api/courses/admin?page=1&pageSize=1");
  const { data: exams } = useFetch("/api/exams/admin?page=1&pageSize=1");

  const markRead = async (c) => {
    try {
      await api.put(`/api/contacts/${c.id}/read?value=true`);
      toast(`Đã đánh dấu đã đọc: ${c.fullName}`);
      contacts.reload();
      refreshUnread();
    } catch (err) {
      toast(err.message, "error");
    }
  };

  const unread = contacts.data?.total ?? 0;
  const hour = new Date().getHours();
  const greet = hour < 11 ? "Chào buổi sáng" : hour < 14 ? "Chào buổi trưa" : hour < 18 ? "Chào buổi chiều" : "Chào buổi tối";

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-navy">{greet}, {me?.username} 👋</h1>
        <p className="mt-1 text-sm text-gray-500">
          {unread > 0 ? `Có ${unread} phụ huynh/học sinh đăng ký tư vấn đang chờ bạn gọi lại.` : "Không có đăng ký tư vấn mới."}
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        <Stat to="/admin/contacts" icon={FaEnvelopeOpenText} label="Đăng ký tư vấn chưa đọc" value={contacts.data?.total} highlight={unread > 0} />
        <Stat to="/admin/posts" icon={FaNewspaper} label="Bài viết" value={posts?.total} />
        <Stat to="/admin/posts" icon={FaPenFancy} label="Bản nháp chưa đăng" value={drafts?.total} />
        <Stat to="/admin/courses" icon={FaBookOpen} label="Khoá học" value={courses?.total} />
        <Stat to="/admin/exams" icon={FaGraduationCap} label="Luyện thi" value={exams?.total} />
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
        {/* Đăng ký tư vấn mới */}
        <section className={cardCls}>
          <div className="mb-3 flex items-center justify-between">
            <h2 className="font-semibold">Đăng ký tư vấn mới nhất</h2>
            <Link to="/admin/contacts" className="text-sm text-navy hover:underline">Xem tất cả →</Link>
          </div>
          {contacts.loading && !contacts.data && <p className="text-sm text-gray-500">Đang tải...</p>}
          {contacts.data?.items.length === 0 && <p className="rounded bg-gray-50 p-4 text-sm text-gray-500">🎉 Không có đăng ký nào chưa đọc.</p>}
          <ul className="divide-y">
            {contacts.data?.items.map((c) => (
              <li key={c.id} className="flex flex-wrap items-start justify-between gap-3 py-3">
                <div className="min-w-0">
                  <p className="font-semibold">{c.fullName}{(c.grade || c.subject) && <span className="ml-2 text-xs font-normal text-gray-500">· {[c.grade, c.subject].filter(Boolean).join(" · ")}</span>}</p>
                  <p className="text-sm">
                    <a href={`tel:${c.phone}`} className="text-navy">{c.phone}</a>
                    {c.email && <> · <a href={`mailto:${c.email}`} className="text-navy">{c.email}</a></>}
                  </p>
                  {c.message && <p className="mt-1 line-clamp-2 text-sm text-gray-600">{c.message}</p>}
                  <p className="text-xs text-gray-400">{formatDateTime(c.createdAt + "Z")}</p>
                </div>
                <button className={btnGhost} onClick={() => markRead(c)}>✓ Đã xử lý</button>
              </li>
            ))}
          </ul>
        </section>

        {/* Thao tác nhanh */}
        <section className={cardCls}>
          <h2 className="mb-3 font-semibold">Thao tác nhanh</h2>
          <div className="grid gap-2">
            {quickActions.map((a) => (
              <Link key={a.to} to={a.to} className="flex items-center gap-3 rounded-md border px-3 py-2.5 text-sm transition hover:border-navy hover:bg-ice hover:text-navy">
                <a.icon className="text-navy" />
                {a.label}
                {a.to.endsWith("/new") && <FaPlus className="ml-auto text-xs text-gray-400" />}
              </Link>
            ))}
            <a href="/" target="_blank" rel="noreferrer" className="flex items-center gap-3 rounded-md border px-3 py-2.5 text-sm transition hover:border-navy hover:bg-ice hover:text-navy">
              <FaExternalLinkAlt className="text-navy" />
              Mở website {config.siteName ? `(${config.siteName})` : ""}
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}
