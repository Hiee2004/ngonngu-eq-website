import { Suspense, lazy, useEffect } from "react";
import { Link, Outlet, Route, Routes, useLocation } from "react-router-dom";
import useScrollReveal from "./hooks/useScrollReveal";
import Footer from "./components/layout/Footer";
import Header from "./components/layout/Header";
import About from "./pages/About";
import Home from "./pages/Home";
import Programs from "./pages/Programs";
import Exams from "./pages/Exams";
import Schedule from "./pages/Schedule";
import LearningHub from "./pages/LearningHub";
import Contact from "./pages/Contact";
import CourseList from "./pages/CourseList";
import SearchPage from "./pages/SearchPage";
import TeacherList from "./pages/TeacherList";
import TeacherDetail from "./pages/TeacherDetail";
import CourseDetail from "./pages/CourseDetail";
import ScheduleDetail from "./pages/ScheduleDetail";
import PostDetail from "./pages/PostDetail";
import PostList from "./pages/PostList";
import StaticPage from "./pages/StaticPage";
import { staticPages } from "./data/staticPages";
import DocLibrary from "./pages/DocLibrary";
import DocDetail from "./pages/DocDetail";
import { useLang } from "./i18n/LangContext";
import { LinkMasker } from "./components/LinkMask";
const AdminApp = lazy(() => import("./AdminApp"));

// Đổi trang thì cuộn lên đầu (trừ khi link có #khối)
function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

function ComingSoon() {
  const { t } = useLang();
  return <p className="mx-auto max-w-7xl px-4 py-24 text-center text-xl font-light">{t("Trang đang được xây dựng.")}</p>;
}

// Khung chung của web: đầu trang + nội dung + chân trang (trang admin có khung riêng)
function SiteLayout() {
  const { t } = useLang();
  useScrollReveal(useLocation().pathname); // khối hiện dần khi cuộn tới
  return (
    <>
      <Header />
      <main className="site-main">
        <Outlet />
      </main>
      <Footer />

      {/* Vào trang quản trị nhanh (giống Camel) */}
      <Link to="/admin" className="btn-fx fixed right-5 bottom-5 z-40 rounded-full bg-navy px-4 py-2.5 text-sm font-semibold text-white shadow-lg">
        ⚙ {t("Quản trị")}
      </Link>
    </>
  );
}


export default function App() {
  return (
    <>
      <ScrollToTop />
      <LinkMasker /> {/* phần bộ lọc trên URL hiện thành ?s=<mã> */}
      <Routes>
        <Route element={<SiteLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/gioi-thieu" element={<About />} />
          <Route path="/chuong-trinh-hoc" element={<Programs />} />
          <Route path="/luyen-thi" element={<Exams />} />
          <Route path="/lich-khai-giang" element={<Schedule />} />
          <Route path="/goc-hoc-tap" element={<LearningHub />} />
          <Route path="/lien-he" element={<Contact />} />
          <Route path="/chuong-trinh-hoc/:slug" element={<CourseList type="program" />} />
          <Route path="/luyen-thi/:slug" element={<CourseList type="exam" />} />
          <Route path="/tim-kiem/*" element={<SearchPage />} />
          <Route path="/giao-vien" element={<TeacherList />} />
          <Route path="/giao-vien/:slug" element={<TeacherDetail />} />
          <Route path="/khoa-hoc/:slug" element={<CourseDetail />} />
          <Route path="/lich-khai-giang/:slug" element={<ScheduleDetail />} />
          <Route path="/tai-lieu" element={<DocLibrary />} />
          <Route path="/tai-lieu/:slug" element={<DocDetail />} />
          <Route path="/tai-lieu/*" element={<DocLibrary />} /> {/* bộ lọc: /tai-lieu/loai/de-thi/... */}
          <Route path="/bai-viet" element={<PostList />} />
          <Route path="/bai-viet/:slug" element={<PostDetail />} />
          <Route path="/bai-viet/*" element={<PostList />} /> {/* bộ lọc: /bai-viet/chuyen-muc/hoat-dong/trang/2 */}
          {Object.keys(staticPages).map((slug) => (
            <Route key={slug} path={`/${slug}`} element={<StaticPage />} />
          ))}
          <Route path="*" element={<ComingSoon />} />
        </Route>

        {/* Trang quản trị: code admin nằm ở file riêng (AdminApp.jsx), chỉ tải khi mở /admin -> khách xem web không tải code admin */}
        <Route path="/admin/*" element={<Suspense fallback={<p className="p-10 text-center text-gray-500">Đang tải...</p>}><AdminApp /></Suspense>} />
      </Routes>
    </>
  );
}
