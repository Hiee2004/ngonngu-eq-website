// Các dịch vụ gắn sẵn: admin chỉ nhập mã ID, code tự sinh đoạn script đúng chuẩn của từng hãng.
// pattern phải khớp với [RegularExpression] trong SiteConfigUpdate (backend) để chặn chèn code lạ.
export const trackingServices = [
  {
    field: "gaId",
    icon: "📊",
    label: "Google Analytics 4",
    placeholder: "G-XXXXXXXXXX",
    pattern: /^G-[A-Za-z0-9]{4,20}$/,
    error: "Mã phải có dạng G-XXXXXXXXXX",
    hint: "Thống kê lượt truy cập. Lấy ở analytics.google.com → Quản trị → Luồng dữ liệu → Mã đo lường.",
    normalize: (v) => v.trim().toUpperCase(),
    head: (id) => `
      <script async src="https://www.googletagmanager.com/gtag/js?id=${id}"></script>
      <script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${id}');</script>`,
  },
  {
    field: "gtmId",
    icon: "🏷️",
    label: "Google Tag Manager",
    placeholder: "GTM-XXXXXXX",
    pattern: /^GTM-[A-Za-z0-9]{4,15}$/,
    error: "Mã phải có dạng GTM-XXXXXXX",
    hint: "Quản lý nhiều thẻ theo dõi một chỗ. Lấy ở tagmanager.google.com → mã ở góc trên bên phải.",
    normalize: (v) => v.trim().toUpperCase(),
    head: (id) => `
      <script>(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${id}');</script>`,
  },
  {
    field: "gscVerification",
    icon: "🔍",
    label: "Google Search Console",
    placeholder: "abc123XYZ...",
    pattern: /^[A-Za-z0-9_-]{10,100}$/,
    error: "Mã xác minh không hợp lệ",
    hint: "Xác minh website với Google. Search Console → Thêm tài sản → Thẻ HTML. Dán cả thẻ cũng được, hệ thống tự lấy mã.",
    // Người dùng hay dán nguyên thẻ <meta name="google-site-verification" content="abc...">: tự tách lấy phần content
    normalize: (v) => (v.match(/content=["']([^"']+)["']/)?.[1] ?? v).trim(),
    head: (id) => `<meta name="google-site-verification" content="${id}">`,
  },
  {
    field: "fbPixelId",
    icon: "📘",
    label: "Facebook Pixel",
    placeholder: "123456789012345",
    pattern: /^\d{8,20}$/,
    error: "Pixel ID chỉ gồm chữ số",
    hint: "Đo hiệu quả quảng cáo Facebook. Lấy ở Meta Events Manager → Nguồn dữ liệu → ID.",
    normalize: (v) => v.replace(/\s/g, ""),
    head: (id) => `
      <script>!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${id}');fbq('track','PageView');</script>`,
  },
  {
    field: "zaloOaId",
    icon: "💬",
    label: "Nút chat Zalo OA",
    placeholder: "1234567890123456789",
    pattern: /^\d{5,25}$/,
    error: "Zalo OA ID chỉ gồm chữ số",
    hint: "Hiện nút chat Zalo ở góc màn hình. Lấy ở oa.zalo.me → Thông tin OA → OA ID.",
    normalize: (v) => v.replace(/\s/g, ""),
    body: (id) => `
      <div class="zalo-chat-widget" data-oaid="${id}" data-welcome-message="Rất vui khi được hỗ trợ bạn!" data-autopopup="0" data-width="" data-height=""></div>
      <script src="https://sp.zalo.me/plugins/sdk.js"></script>`,
  },
  {
    field: "tawkId",
    icon: "🗨️",
    label: "Khung chat Tawk.to",
    placeholder: "64f1a2b3c4d5e6f7a8b9c0d1/1h8abcd12",
    pattern: /^[A-Za-z0-9]{10,40}\/[A-Za-z0-9]{4,20}$/,
    error: "Mã phải có dạng propertyId/widgetId",
    hint: "Chat trực tuyến miễn phí. Tawk.to → Administration → Chat Widget → phần sau embed.tawk.to/ trong đường dẫn.",
    // Dán cả đường dẫn https://embed.tawk.to/xxx/yyy cũng được
    normalize: (v) => v.trim().replace(/^.*embed\.tawk\.to\//, "").replace(/['"].*$/, ""),
    body: (id) => `
      <script>var Tawk_API=Tawk_API||{},Tawk_LoadStart=new Date();(function(){var s1=document.createElement("script"),s0=document.getElementsByTagName("script")[0];s1.async=true;s1.src='https://embed.tawk.to/${id}';s1.charset='UTF-8';s1.setAttribute('crossorigin','*');s0.parentNode.insertBefore(s1,s0);})();</script>`,
  },
];

// Ghép các đoạn script của những dịch vụ đã nhập mã hợp lệ
export function buildTrackingHtml(config) {
  let head = "";
  let body = "";
  trackingServices.forEach((s) => {
    const id = config[s.field];
    if (!id || !s.pattern.test(id)) return; // trống hoặc sai định dạng -> bỏ qua
    if (s.head) head += s.head(id);
    if (s.body) body += s.body(id);
  });
  return { head, body };
}
