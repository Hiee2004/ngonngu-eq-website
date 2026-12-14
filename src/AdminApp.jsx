import { Navigate, Route, Routes } from "react-router-dom";
import AdminLayout from "./components/admin/AdminLayout";
import AdminLogin from "./pages/admin/AdminLogin";
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminConfig from "./pages/admin/AdminConfig";
import AdminContents from "./pages/admin/AdminContents";
import AdminMenus from "./pages/admin/AdminMenus";
import AdminVideos from "./pages/admin/AdminVideos";
import AdminSlides from "./pages/admin/AdminSlides";
import AdminMedia from "./pages/admin/AdminMedia";
import AdminTeachers from "./pages/admin/AdminTeachers";
import AdminDocuments from "./pages/admin/AdminDocuments";
import AdminSchedules from "./pages/admin/AdminSchedules";
import AdminDocumentEdit from "./pages/admin/AdminDocumentEdit";
import AdminCategories from "./pages/admin/AdminCategories";
import AdminPosts from "./pages/admin/AdminPosts";
import AdminPostEdit from "./pages/admin/AdminPostEdit";
import AdminCatalog from "./pages/admin/AdminCatalog";
import AdminCatalogEdit from "./pages/admin/AdminCatalogEdit";
import AdminContacts from "./pages/admin/AdminContacts";
import AdminAccount from "./pages/admin/AdminAccount";
import { catalogModules } from "./data/catalogModules";

// Toàn bộ trang quản trị (/admin/...). App.jsx tải file này theo kiểu lazy: chỉ khi mở /admin trình duyệt mới tải code admin.
const { course, exam } = catalogModules;

export default function AdminApp() {
  return (
    <Routes>
      <Route path="login" element={<AdminLogin />} />
      <Route element={<AdminLayout />}>
        <Route index element={<AdminDashboard />} />
        <Route path="config" element={<AdminConfig />} />
        <Route path="social-links" element={<Navigate to="/admin/config?tab=social" replace />} />
        <Route path="contents" element={<AdminContents />} />
        <Route path="menus" element={<AdminMenus />} />
        <Route path="videos" element={<AdminVideos />} />
        <Route path="slides" element={<AdminSlides />} />
        <Route path="media" element={<AdminMedia />} />
        <Route path="teachers" element={<AdminTeachers />} />
        <Route path="schedules" element={<AdminSchedules />} />
        <Route path="documents" element={<AdminDocuments />} />
        <Route path="documents/new" element={<AdminDocumentEdit />} />
        <Route path="documents/:id" element={<AdminDocumentEdit key="edit" />} />
        <Route path="categories" element={<AdminCategories />} />
        <Route path="posts" element={<AdminPosts />} />
        <Route path="posts/new" element={<AdminPostEdit />} />
        <Route path="posts/:id" element={<AdminPostEdit />} />
        <Route path="courses" element={<AdminCatalog key="course" config={course} />} />
        <Route path="courses/new" element={<AdminCatalogEdit key="course-new" config={course} />} />
        <Route path="courses/:id" element={<AdminCatalogEdit key="course-edit" config={course} />} />
        <Route path="exams" element={<AdminCatalog key="exam" config={exam} />} />
        <Route path="exams/new" element={<AdminCatalogEdit key="exam-new" config={exam} />} />
        <Route path="exams/:id" element={<AdminCatalogEdit key="exam-edit" config={exam} />} />
        <Route path="contacts" element={<AdminContacts />} />
        <Route path="account" element={<AdminAccount />} />
      </Route>
    </Routes>
  );
}
