import { useEffect, useMemo, useState } from "react";
import { resolveFilterCode } from "../components/LinkMask";
import { useLocation, useNavigate } from "react-router-dom";
import { slugify } from "./text";

// URL gọn cho trang danh sách có bộ lọc, không dùng "?...":
//   /bai-viet/chuyen-muc/hoat-dong/trang/2
//   /tai-lieu/loai/de-thi/cap/thcs/mon/ngu-van/nam/2026-2027
//   /tim-kiem/tu-khoa/eq/lop/9/mon/ngu-van
// Bộ lọc viết thành từng cặp "tên/giá trị" -> trang chi tiết (/bai-viet/ten-bai, 1 đoạn) không bao giờ trùng.
// Mọi giá trị đều được kiểm tra: tên lạ, giá trị sai định dạng -> invalid (trang hiện "Không tìm thấy"),
// không đưa nguyên văn vào API.

const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const MAX_TEXT = 100;

// Kiểu giá trị: chuyển giá trị bộ lọc <-> đoạn URL, trả về null nếu không hợp lệ
export const types = {
  // đường dẫn có sẵn (chuyên mục...): chỉ a-z, 0-9, gạch ngang
  slug: { toSeg: (v) => v, fromSeg: (s) => (SLUG.test(s) && s.length <= 100 ? s : null) },
  // trang 2, 3... (trang 1 không ghi lên URL)
  page: { toSeg: (v) => String(v), fromSeg: (s) => (/^[1-9]\d{0,3}$/.test(s) ? s : null) },
  // chữ tự do (từ khoá): mã hoá an toàn, giới hạn độ dài, bỏ ký tự điều khiển
  text: {
    toSeg: (v) => encodeURIComponent(v.trim().slice(0, MAX_TEXT)),
    fromSeg: (s) => {
      const v = s.replace(/[\u0000-\u001f\u007f<>]/g, "").trim();
      return v && v.length <= MAX_TEXT ? v : null;
    },
  },
  // giá trị trong danh sách cố định: { "giá trị thật": "doan-url" }
  map: (pairs) => {
    const back = Object.fromEntries(Object.entries(pairs).map(([k, v]) => [v, k]));
    return { toSeg: (v) => pairs[v] ?? null, fromSeg: (s) => back[s] ?? null };
  },
  // tên có dấu (môn học...): URL là dạng không dấu, đổi lại bằng danh sách tên hiện có
  name: (getList) => ({
    toSeg: (v) => slugify(v),
    fromSeg: (s) => (SLUG.test(s) ? getList().find((x) => slugify(x) === s) ?? null : null),
  }),
};

// spec: [{ key: "category", seg: "chuyen-muc", type: types.slug }, ...] (thứ tự trên URL theo spec)
export function buildPath(base, spec, values) {
  const parts = [];
  for (const { key, seg, type } of spec) {
    const v = values[key];
    if (v === undefined || v === null || v === "" || (key === "page" && String(v) === "1")) continue;
    const out = type.toSeg(String(v));
    if (out) parts.push(seg, out);
  }
  return parts.length ? `${base}/${parts.join("/")}` : base;
}

export function parsePath(rest, spec) {
  const segs = rest.split("/").filter(Boolean);
  const values = {};
  if (segs.length % 2) return { values, invalid: true };
  for (let i = 0; i < segs.length; i += 2) {
    const item = spec.find((x) => x.seg === segs[i]);
    let raw;
    try {
      raw = decodeURIComponent(segs[i + 1]);
    } catch {
      return { values, invalid: true };
    }
    const v = item && values[item.key] === undefined ? item.type.fromSeg(raw) : null;
    if (v === null) return { values, invalid: true };
    values[item.key] = v;
  }
  return { values, invalid: false };
}

// Thay cho useSearchParams() ở trang danh sách: params.get("page")..., setParams({ ... }) đổi URL gọn.
// Link cũ dạng ?category=...&page=... tự chuyển sang URL gọn.
export function useCleanParams(base, spec, version = 0) {
  const { pathname, search } = useLocation();
  const navigate = useNavigate();
  const rest = pathname.startsWith(base) ? pathname.slice(base.length) : "";
  const { values, invalid } = useMemo(() => parsePath(rest, spec), [rest, spec, version]); // eslint-disable-line react-hooks/exhaustive-deps

  const code = new URLSearchParams(search).get("s");
  const [badCode, setBadCode] = useState(null);

  useEffect(() => {
    if (!search) return;
    // ?s=mã (link cũ, hồi còn mã hoá bộ lọc): hỏi máy chủ đường dẫn rồi chuyển sang link dễ đọc
    if (code !== null) {
      let alive = true;
      resolveFilterCode(code, base).then((path) => {
        if (!alive) return;
        if (path) navigate(path + window.location.hash, { replace: true });
        else setBadCode(code);
      });
      return () => {
        alive = false;
      };
    }
    // link cũ dạng ?category=...&page=...
    const old = Object.fromEntries(new URLSearchParams(search));
    navigate(buildPath(base, spec, { ...values, ...old }), { replace: true });
  }, [search]); // eslint-disable-line react-hooks/exhaustive-deps

  const params = useMemo(() => new URLSearchParams(values), [values]);
  const setParams = (next) => navigate(buildPath(base, spec, next));
  // "wait" = đang đọc mã; true = URL/mã sai -> trang hiện "Không tìm thấy"
  const state = code !== null ? (badCode === code ? true : "wait") : invalid;
  return [params, setParams, state];
}

// ===== Bộ lọc của từng trang =====
const levelSlugs = { "Tiểu học": "tieu-hoc", THCS: "thcs", THPT: "thpt" };
const gradeMap = Object.fromEntries(Array.from({ length: 12 }, (_, i) => [`Lớp ${i + 1}`, String(i + 1)]));

// Danh sách môn học dùng để đổi "ngu-van" -> "Ngữ văn" (trang Kho tài liệu bổ sung môn lấy từ API)
const subjectList = new Set(["Ngữ văn", "Tiếng Việt", "Tiếng Anh", "Kỹ năng EQ", "Kỹ năng thuyết trình"]);
export const addSubjects = (list) => list?.forEach((s) => subjectList.add(s));
const subjects = () => [...subjectList];

export const postSpec = [
  { key: "category", seg: "chuyen-muc", type: types.slug },
  { key: "keyword", seg: "tim", type: types.text },
  { key: "page", seg: "trang", type: types.page },
];

export const docSpec = [
  { key: "kind", seg: "loai", type: types.map({ doc: "tai-lieu", exam: "de-thi" }) },
  { key: "level", seg: "cap", type: types.map(levelSlugs) },
  { key: "subject", seg: "mon", type: types.name(subjects) },
  // năm học "2026 - 2027" <-> "2026-2027"
  { key: "year", seg: "nam", type: { toSeg: (v) => v.replace(/\s*-\s*/, "-"), fromSeg: (s) => (/^\d{4}-\d{4}$/.test(s) ? s.replace("-", " - ") : null) } },
  { key: "keyword", seg: "tim", type: types.text },
  { key: "page", seg: "trang", type: types.page },
];

export const searchSpec = [
  { key: "q", seg: "tu-khoa", type: types.text },
  { key: "lop", seg: "lop", type: types.map(gradeMap) },
  { key: "mon", seg: "mon", type: types.name(subjects) },
];

export const postsUrl = (v = {}) => buildPath("/bai-viet", postSpec, v);
export const docsUrl = (v = {}) => buildPath("/tai-lieu", docSpec, v);
export const searchUrl = (v = {}) => buildPath("/tim-kiem", searchSpec, v);
