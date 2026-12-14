import { Link } from "react-router-dom";
import { isExternal } from "../../hooks/useMenus";

// Link của menu: trang trong web dùng <Link>, trang ngoài (https://...) mở tab mới
export default function MenuLink({ url, children, ...props }) {
  if (isExternal(url))
    return <a href={url} target="_blank" rel="noopener noreferrer" {...props}>{children}</a>;
  return <Link to={url} {...props}>{children}</Link>;
}
