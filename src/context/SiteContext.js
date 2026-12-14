import { createContext } from "react";

// Dữ liệu chung cả web: cấu hình, link MXH, nội dung giao diện
const SiteContext = createContext({
  config: {},
  socialLinks: [],
  contents: {},
  loaded: false,
  reload: () => {},
});

export default SiteContext;
