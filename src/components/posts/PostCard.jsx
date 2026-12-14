import { ActivityCard } from "../sections/Activities";
import { formatDate } from "../../utils/postApi";

// Thẻ bài viết: dùng chung kiểu thẻ "Các hoạt động" (ảnh + ngày + tiêu đề + tóm tắt)
export default function PostCard({ post }) {
  return <ActivityCard date={formatDate(post.createdAt)} image={post.thumbnail} title={post.title} summary={post.summary} to={`/bai-viet/${post.slug}`} />;
}
