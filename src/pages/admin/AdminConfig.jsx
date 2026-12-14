import { useEffect, useState } from "react";
import api from "../../api/client";
import useFetch from "../../hooks/useFetch";
import useSite from "../../hooks/useSite";
import PageHeader from "../../components/admin/PageHeader";
import Notice from "../../components/admin/Notice";
import ImagePicker from "../../components/admin/ImagePicker";
import SocialLinksManager from "../../components/admin/SocialLinksManager";
import { btnPrimary, cardCls, inputCls, labelCls } from "../../utils/adminStyles";
import { trackingServices } from "../../data/trackingServices";
import mapSrc from "../../utils/mapSrc";

// Các mục cấu hình (theo yêu cầu của anh Quang)
const tabs = [
  { key: "logo", label: "1. Logo" },
  { key: "seo", label: "2. SEO trang chủ" },
  { key: "contact", label: "3. Liên hệ" },
  { key: "social", label: "4. Mạng xã hội" },
  { key: "embed", label: "5. Thống kê & chat" },
  { key: "map", label: "6. Bản đồ" },
];

const textFields = [
  "siteName", "siteTitle", "metaDescription", "metaKeywords",
  "companyName", "taxCode", "hotline", "email", "zalo", "messenger", "fanpage", "address", "workingHours",
  "mapEmbed",
  ...trackingServices.map((s) => s.field),
];

// fallback = ảnh mặc định có sẵn trong web, dùng khi admin chưa upload (hoặc bấm "Dùng ảnh mặc định")
const images = [
  { kind: "logo", field: "logoUrl", fallback: "/uploads/media/logo-59860055.png", label: "Logo đầu trang" },
  { kind: "footerLogo", field: "footerLogoUrl", fallback: "/uploads/media/footer-logo-984b20fa.png", label: "Logo chân trang" },
  { kind: "favicon", field: "faviconUrl", fallback: "/uploads/media/logo-59860055.png", label: "Biểu tượng trên tab trình duyệt" },
  { kind: "og", field: "ogImageUrl", label: "Ảnh khi chia sẻ link lên mạng xã hội" },
];

function Field({ label, children }) {
  return (
    <div>
      <label className={labelCls}>{label}</label>
      {children}
    </div>
  );
}

export default function AdminConfig() {
  const { data, loading, reload } = useFetch("/api/siteconfig");
  const site = useSite();
  // Mở thẳng một tab: /admin/config?tab=social
  const [tab, setTab] = useState(() => {
    const t = new URLSearchParams(window.location.search).get("tab");
    return tabs.some((x) => x.key === t) ? t : "logo";
  });
  const [form, setForm] = useState(null);
  const [notice, setNotice] = useState(null);
  const [saving, setSaving] = useState(false);

  // Có dữ liệu từ API -> đổ vào form
  useEffect(() => {
    if (!data) return;
    const values = {};
    textFields.forEach((f) => (values[f] = data.config[f] ?? ""));
    setForm(values);
  }, [data]);

  if (loading && !form) return <p className="text-gray-500">Đang tải...</p>;
  if (!form) return null;

  const set = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  const save = async () => {
    // Kiểm tra mã ID của các dịch vụ gắn sẵn (để trống = tắt)
    const bad = trackingServices.find((s) => form[s.field] && !s.pattern.test(form[s.field]));
    if (bad) {
      setNotice({ type: "error", text: `${bad.label}: ${bad.error}` });
      setTab("embed");
      return;
    }
    setSaving(true);
    try {
      await api.put("/api/siteconfig", form);
      setNotice({ type: "ok", text: "Đã lưu cấu hình" });
      site.reload();
    } catch (err) {
      setNotice({ type: "error", text: err.message });
    } finally {
      setSaving(false);
    }
  };

  const upload = async (kind, file) => {
    const body = new FormData();
    body.append("file", file);
    try {
      await api.post(`/api/siteconfig/upload/${kind}`, body);
      setNotice({ type: "ok", text: "Đã đổi ảnh" });
      reload();
      site.reload();
    } catch (err) {
      setNotice({ type: "error", text: err.message });
    }
  };

  const removeImage = async (img) => {
    if (!window.confirm(`Bỏ ảnh đang dùng và quay về ảnh mặc định cho "${img.label}"?`)) return;
    try {
      await api.del(`/api/siteconfig/upload/${img.kind}`);
      setNotice({ type: "ok", text: "Đã quay về ảnh mặc định" });
      reload();
      site.reload();
    } catch (err) {
      setNotice({ type: "error", text: err.message });
    }
  };

  const showSave =!["logo", "social", "info"].includes(tab);

  return (
    <div>
      <PageHeader title="Cấu hình chung">
        {showSave && (
          <button onClick={save} disabled={saving} className={btnPrimary}>
            {saving ? "Đang lưu..." : "💾 Lưu cấu hình"}
          </button>
        )}
      </PageHeader>

      <Notice notice={notice} onClose={() => setNotice(null)} />

      {/* Tabs */}
      <div className="mb-4 flex flex-wrap gap-1 border-b">
        {tabs.map((t) => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={`-mb-px rounded-t-md border px-4 py-2 text-sm ${tab === t.key ? "border-gray-200 border-b-white bg-white font-semibold text-navy" : "border-transparent text-gray-600 hover:text-navy"}`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className={cardCls}>
        {tab === "logo" && (
          <div className="space-y-6">
            {images.map((img) => (
              <Field key={img.kind} label={img.label}>
                <div className="flex flex-wrap items-center gap-3">
                  {/* key đổi khi ảnh đổi -> ImagePicker vẽ lại, xoá ảnh xem trước cũ */}
                  <ImagePicker
                    key={data.config[img.field] ?? "default"}
                    current={data.config[img.field] || img.fallback}
                    onChange={(file) => upload(img.kind, file)}
                    label="Đổi ảnh"
                    className={img.kind === "logo" ? "h-24 w-48 bg-navy" : "h-24 w-48"}
                  />
                  {data.config[img.field] ? (
                    <button onClick={() => removeImage(img)} className="rounded-md border border-red-200 px-3 py-2 text-sm text-red-600 hover:bg-red-50">
                      ↺ Dùng ảnh mặc định
                    </button>
                  ) : (
                    img.fallback && <span className="text-xs text-gray-500">Đang dùng ảnh mặc định</span>
                  )}
                </div>
              </Field>
            ))}
          </div>
        )}

        {tab === "seo" && (
          <div className="grid gap-5">
            <Field label="Tên website">
              <input value={form.siteName} onChange={set("siteName")} className={inputCls} />
            </Field>
            <Field label="Tiêu đề trang chủ">
              <input value={form.siteTitle} onChange={set("siteTitle")} className={inputCls} />
            </Field>
            <Field label="Mô tả trang">
              <textarea rows="3" value={form.metaDescription} onChange={set("metaDescription")} className={inputCls} />
            </Field>
            <Field label="Từ khoá">
              <input value={form.metaKeywords} onChange={set("metaKeywords")} className={inputCls} />
            </Field>
          </div>
        )}

        {tab === "contact" && (
          <div className="grid gap-5 md:grid-cols-2">
            <Field label="Tên công ty (chân trang)">
              <input value={form.companyName} onChange={set("companyName")} className={inputCls} placeholder="Công ty Cổ phần ..." />
            </Field>
            <Field label="Mã số thuế">
              <input value={form.taxCode} onChange={set("taxCode")} className={inputCls} placeholder="0110896942" inputMode="numeric" />
            </Field>
            <Field label="Hotline (nhiều số cách nhau bằng dấu phẩy)">
              <input value={form.hotline} onChange={set("hotline")} className={inputCls} placeholder="0123.456.789, 0123.987.000" />
            </Field>
            <Field label="Email">
              <input value={form.email} onChange={set("email")} className={inputCls} />
            </Field>
            <Field label="Zalo (số điện thoại hoặc link zalo.me)">
              <input value={form.zalo} onChange={set("zalo")} className={inputCls} placeholder="0812034714" />
            </Field>
            <Field label="Link Messenger">
              <input value={form.messenger} onChange={set("messenger")} className={inputCls} placeholder="https://m.me/ten-fanpage" />
            </Field>
            <Field label="Link Fanpage Facebook (hiện ở chân trang)">
              <input value={form.fanpage} onChange={set("fanpage")} className={inputCls} placeholder="https://www.facebook.com/ten-fanpage" />
            </Field>
            <Field label="Giờ làm việc (để trống thì không hiện)">
              <input value={form.workingHours} onChange={set("workingHours")} className={inputCls} placeholder="8h00 - 20h00, Thứ Hai - Chủ nhật" />
            </Field>
            <div className="md:col-span-2">
              <Field label="Địa chỉ">
                <input value={form.address} onChange={set("address")} className={inputCls} />
              </Field>
            </div>
          </div>
        )}

        {tab === "social" && <SocialLinksManager />}

        {tab === "embed" && (
          <div className="grid gap-5">

            {trackingServices.map((s) => {
              const value = form[s.field];
              const invalid = value && !s.pattern.test(value);
              return (
                <div key={s.field} className="grid gap-2 rounded-lg border border-gray-200 p-4 md:grid-cols-[220px_1fr] md:items-start">
                  <div>
                    <p className="font-semibold text-gray-800">
                      {s.icon} {s.label}
                    </p>
                    <span className={`mt-1 inline-block rounded-full px-2 py-0.5 text-xs ${value && !invalid ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-500"}`}>
                      {value && !invalid ? "● Đang bật" : "○ Chưa bật"}
                    </span>
                  </div>
                  <div>
                    <input
                      value={value}
                      onChange={(e) => setForm({ ...form, [s.field]: s.normalize(e.target.value) })}
                      placeholder={s.placeholder}
                      className={`${inputCls} font-mono ${invalid ? "border-red-400 focus:border-red-500" : ""}`}
                    />
                    {invalid && <p className="mt-1 text-xs text-red-600">{s.error}</p>}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {tab === "map" && (
          <div className="grid gap-5">
            <Field label="Địa chỉ hoặc link Google Maps">
              <input value={form.mapEmbed} onChange={set("mapEmbed")} className={inputCls} />
              {form.mapEmbed && !mapSrc(form.mapEmbed) && (
                <p className="mt-1 text-xs text-red-600">Không đọc được link rút gọn này, hãy gõ địa chỉ hoặc mở link rồi copy đường dẫn đầy đủ</p>
              )}
            </Field>
            {mapSrc(form.mapEmbed) && (
              <div>
                <p className={labelCls}>Xem trước</p>
                <iframe title="Bản đồ" src={mapSrc(form.mapEmbed)} className="h-72 w-full rounded-md border" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
