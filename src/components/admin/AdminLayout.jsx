import { useEffect, useState } from "react";
import { Link, Navigate, NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import {
  FaHome, FaCog, FaPalette, FaImages, FaChalkboardTeacher, FaPhotoVideo, FaFilePdf, FaNewspaper, FaRegCalendarAlt, FaFolderOpen,
  FaEnvelope, FaKey, FaBookOpen, FaGraduationCap, FaBars, FaTimes, FaSignOutAlt, FaListUl, FaVideo,
} from "react-icons/fa";
import Toaster from "./Toaster";
import ErrorBoundary from "../ErrorBoundary";
import api from "../../api/client";
import useFetch from "../../hooks/useFetch";

const menu = [
  { group: "", items: [{ to: "/admin", label: "Tổng quan", icon: FaHome, end: true }] },
  {
    group: "Cấu hình",
    items: [
      { to: "/admin/config", icon: FaCog, label: "Cấu hình chung" },
      { to: "/admin/contents", icon: FaPalette, label: "Nội dung giao diện" },
      { to: "/admin/menus", icon: FaListUl, label: "Menu" },
    ],
  },
  {
    group: "Hình ảnh",
    items: [
      { to: "/admin/slides", icon: FaImages, label: "Slide & banner" },
      { to: "/admin/media", icon: FaPhotoVideo, label: "Thư viện ảnh/file" },
      { to: "/admin/videos", icon: FaVideo, label: "Video bài giảng" },
    ],
  },
  {
    group: "Nội dung",
    items: [
      { to: "/admin/courses", icon: FaBookOpen, label: "Khoá học" },
      { to: "/admin/exams", icon: FaGraduationCap, label: "Luyện thi" },
      { to: "/admin/teachers", icon: FaChalkboardTeacher, label: "Giáo viên" },
      { to: "/admin/schedules", icon: FaRegCalendarAlt, label: "Lịch khai giảng" },
      { to: "/admin/documents", icon: FaFilePdf, label: "Tài liệu & đề thi" },
      { to: "/admin/posts", icon: FaNewspaper, label: "Bài viết" },
      { to: "/admin/categories", icon: FaFolderOpen, label: "Danh mục" },
    ],
  },
  {
    group: "Học viên",
    items: [
      { to: "/admin/contacts", icon: FaEnvelope, label: "Đăng ký tư vấn", badge: "unread" },
    ],
  },
  { group: "Tài khoản", items: [{ to: "/admin/account", icon: FaKey, label: "Đổi mật khẩu" }] },
];

export default function AdminLayout() {
  const location = useLocation();
  const navigate = useNavigate();
  const { data: me, loading, error } = useFetch("/api/auth/me");
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => setMenuOpen(false), [location.pathname]); // chọn mục xong thì đóng menu điện thoại
  const { data: unread, reload: refreshUnread } = useFetch(me ? "/api/contacts/unread-count" : null);

  if (loading) return <p className="p-10 text-gray-500">Đang kiểm tra đăng nhập...</p>;

  if (error?.status === 401) return <Navigate to="/admin/login" replace state={{ from: location.pathname }} />;

  if (error) {
    return (
      <div className="p-10">
        <p className="text-red-600">{error.message}</p>
        <p className="mt-2 text-sm text-gray-500">Kiểm tra ngonngu-eq-api đã chạy (dotnet run) chưa.</p>
      </div>
    );
  }

  const logout = async () => {
    await api.post("/api/auth/logout").catch(() => {});
    navigate("/admin/login");
  };

  return (
    <div className="flex min-h-screen bg-gray-100 text-gray-800">
      {/* Sidebar: máy tính luôn hiện, điện thoại trượt ra khi bấm ☰ */}
      {menuOpen && <div className="fixed inset-0 z-40 bg-black/40 md:hidden" onClick={() => setMenuOpen(false)} />}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 shrink-0 overflow-y-auto bg-navy text-white transition-transform duration-300 md:sticky md:top-0 md:h-screen md:w-60 md:translate-x-0 ${
          menuOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between border-b border-white/15 px-5 py-5">
          <Link to="/admin" className="text-lg font-bold">Ngôn ngữ và EQ</Link>
          <button className="text-xl md:hidden" onClick={() => setMenuOpen(false)} aria-label="Đóng menu"><FaTimes /></button>
        </div>
        <nav className="space-y-5 px-3 py-4">
          {menu.map((g) => (
            <div key={g.group || "home"}>
              {g.group && <p className="px-2 text-xs uppercase tracking-wide text-white/50">{g.group}</p>}
              {g.items.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) =>
                    `mt-1 flex items-center gap-3 rounded-md px-3 py-2 text-sm transition ${isActive ? "bg-white/15 font-semibold" : "hover:bg-white/10 hover:pl-4"}`
                  }
                >
                  <item.icon className="shrink-0 text-white/70" />
                  <span className="flex-1">{item.label}</span>
                  {item.badge === "unread" && unread?.count > 0 && (
                    <span className="rounded-full bg-rose px-2 text-xs">{unread.count}</span>
                  )}
                </NavLink>
              ))}
            </div>
          ))}
        </nav>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        {/* Thanh trên */}
        <header className="flex items-center justify-between border-b bg-white px-6 py-3">
          <div className="flex items-center gap-3">
            <button className="text-xl text-navy md:hidden" onClick={() => setMenuOpen(true)} aria-label="Mở menu"><FaBars /></button>
            <span className="text-sm text-gray-500">Xin chào, <b className="text-gray-700">{me?.username}</b></span>
          </div>
          <div className="flex items-center gap-4 text-sm">
            <Link to="/" className="flex items-center gap-1.5 text-navy hover:underline" title="Về trang web">
              <FaHome className="text-xs" /> <span className="hidden sm:inline">Về website</span>
            </Link>
            <button onClick={logout} className="flex items-center gap-1.5 text-red-600 hover:underline">
              <FaSignOutAlt /> <span className="hidden sm:inline">Đăng xuất</span>
            </button>
          </div>
        </header>

        <main className="p-4 md:p-6">
          <ErrorBoundary resetKey={location.pathname}>
            <Outlet context={{ refreshUnread, me }} />
          </ErrorBoundary>
          <Toaster />
        </main>
      </div>
    </div>
  );
}
