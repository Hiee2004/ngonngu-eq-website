import { useEffect } from "react";

// Dùng cho trang sửa (bài viết, dịch vụ...):
// - Ctrl+S (Cmd+S trên Mac) = bấm nút Lưu của form
// - Còn thay đổi chưa lưu mà bấm link sang trang khác (menu trái, "← Danh sách"...) -> hỏi lại
// - Còn thay đổi chưa lưu mà đóng tab / tải lại trang -> trình duyệt hỏi lại
export default function useEditorGuard(formRef, dirty) {
  useEffect(() => {
    const onKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "s") {
        e.preventDefault();
        formRef.current?.requestSubmit();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [formRef]);

  useEffect(() => {
    if (!dirty) return;
    const onLeave = (e) => {
      e.preventDefault();
      e.returnValue = "";
    };
    // Bắt cú bấm link trước khi React Router chuyển trang (capture = chạy trước các xử lý khác)
    const onClick = (e) => {
      const link = e.target.closest?.("a[href]");
      if (!link || link.target === "_blank" || e.ctrlKey || e.metaKey || e.shiftKey) return; // mở tab mới thì không mất dữ liệu
      if (!window.confirm("Bạn có thay đổi chưa lưu. Rời trang này và bỏ các thay đổi?")) {
        e.preventDefault();
        e.stopPropagation();
      }
    };
    window.addEventListener("beforeunload", onLeave);
    document.addEventListener("click", onClick, true);
    return () => {
      window.removeEventListener("beforeunload", onLeave);
      document.removeEventListener("click", onClick, true);
    };
  }, [dirty]);
}
