import PageHeader from "../../components/admin/PageHeader";
import MediaLibrary from "../../components/admin/media/MediaLibrary";
import { cardCls } from "../../utils/adminStyles";

// Thư viện ảnh/file: mọi ảnh, tài liệu tải lên ở 1 chỗ, chèn vào bài nào cũng chọn lại được
export default function AdminMedia() {
  return (
    <div>
      <PageHeader
        title="Thư viện ảnh/file"
      />
      <div className={`${cardCls} lg:h-[calc(100vh-13rem)] lg:min-h-[520px]`}>
        <MediaLibrary />
      </div>
    </div>
  );
}
