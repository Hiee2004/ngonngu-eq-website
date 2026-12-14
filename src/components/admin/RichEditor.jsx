import { useEffect, useRef, useState } from "react";
import { Jodit } from "jodit/es2021/jodit.fat.min.js"; // bản đóng gói đủ plugin + biểu tượng
import "jodit/es2021/jodit.fat.min.css";
import { API_URL } from "../../api/client";
import { labelCls } from "../../utils/adminStyles";
import { toast } from "../../utils/toast";
import MediaPickerModal from "./media/MediaPickerModal";
import { buildEmbed, TRUSTED_TEXT } from "./media/mediaUtils";
import { joditVi } from "./joditVi";

// Trong DB ảnh lưu dạng /uploads/... ; trong khung soạn cần link đầy đủ để hiện được ảnh
const toEditor = (html) => (API_URL ? (html ?? "").replace(/(src|href)="\/uploads\//g, `$1="${API_URL}/uploads/`) : html ?? "");
const fromEditor = (html) => (API_URL ? html.split(`${API_URL}/uploads/`).join("/uploads/") : html);
const escape = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

// Trình soạn thảo trực quan (Jodit, giấy phép MIT) dùng cho Bài viết, Khoá học, Luyện thi
// - Ảnh / file chọn từ Thư viện; dán hoặc kéo thả ảnh vào khung -> tự tải lên Thư viện
// - Nhúng bản đồ, video (YouTube, Google Maps, Facebook...) bằng link; dán từ Word (admin chỉ soạn chữ, không cần biết HTML)
// <RichEditor value={html} onChange={(html) => ...} folder="Bài viết" />
export default function RichEditor({ value, onChange, folder = "", label = "Nội dung", height = 560 }) {
  const areaRef = useRef(null);
  const editorRef = useRef(null);
  const lastValue = useRef(null); // nội dung editor vừa báo ra, để không nạp lại chính nó
  const props = useRef({});
  props.current = { onChange, folder };
  const [picker, setPicker] = useState(null); // "image" | "file" | null

  useEffect(() => {
    const openPicker = (editor, kind) => {
      editor.s.save(); // nhớ vị trí con trỏ, chèn đúng chỗ sau khi chọn
      setPicker(kind);
    };

    const editor = Jodit.make(areaRef.current, {
      language: "vi",
      i18n: { vi: joditVi },
      height,
      minHeight: Math.min(height, 320),
      placeholder: "Nhập nội dung...",
      toolbarSticky: true,
      toolbarStickyOffset: 64,
      showCharsCounter: true,
      showWordsCounter: true,
      showXPathInStatusbar: false,
      askBeforePasteFromWord: true,
      askBeforePasteHTML: false,
      defaultActionOnPaste: "insert_clear_html",
      link: { openInNewTabCheckbox: true, noFollowCheckbox: true },
      buttons: [
        "paragraph", "font", "fontsize", "brush", "|",
        "bold", "italic", "underline", "strikethrough", "superscript", "subscript", "eraser", "|",
        "ul", "ol", "outdent", "indent", "align", "lineHeight", "|",
        "libraryImage", "libraryFile", "link", "table", "video", "embed", "hr", "symbols", "|",
        "undo", "redo", "find", "selectall", "copyformat", "|",
        "preview", "fullsize",
      ],
      extraButtons: [],
      controls: {
        // Tên tiếng Việt cho các nút có sẵn
        strikethrough: { tooltip: "Gạch ngang" },
        eraser: { tooltip: "Xoá định dạng" },
        align: { tooltip: "Căn lề" },
        lineHeight: { tooltip: "Giãn dòng" },
        video: { tooltip: "Chèn video YouTube / Vimeo (dán link)" },
        hr: { tooltip: "Đường kẻ ngang" },
        symbols: { tooltip: "Ký tự đặc biệt" },
        selectall: { tooltip: "Chọn tất cả" },
        copyformat: { tooltip: "Sao chép định dạng" },
        fullsize: { tooltip: "Toàn màn hình" },
        libraryImage: { name: "image", icon: "image", tooltip: "Chèn ảnh từ Thư viện", exec: (ed) => openPicker(ed, "image") },
        libraryFile: { name: "file", icon: "file", tooltip: "Chèn file tải về (PDF, Word, Excel...) từ Thư viện", exec: (ed) => openPicker(ed, "file") },
        embed: {
          name: "embed",
          icon: "pins",
          text: "Nhúng bản đồ, video",
          tooltip: `Chèn bản đồ, video... bằng link (${TRUSTED_TEXT})`,
          exec: (ed) => {
            ed.s.save();
            const code = window.prompt(`Dán link Google Maps, YouTube, Vimeo...\nNguồn được phép: ${TRUSTED_TEXT}`);
            if (!code) return;
            const result = buildEmbed(code);
            if (result.error) return toast(result.error, "error");
            ed.s.restore();
            ed.s.insertHTML(result.html);
          },
        },
      },
      // Dán / kéo thả ảnh vào khung -> tải lên Thư viện rồi chèn
      uploader: {
        url: `${API_URL}/api/media`,
        withCredentials: true,
        headers: { "X-Requested-With": "ngonngu" },
        filesVariableName: () => "files",
        prepareData(data) {
          data.append("folder", props.current.folder);
          return data;
        },
        isSuccess: (resp) => Array.isArray(resp?.items),
        getMessage: (resp) => (typeof resp === "string" ? resp : resp?.title ?? "Tải ảnh lên không được"),
        process: (resp) => resp,
        defaultHandlerSuccess(resp) {
          resp.items.forEach((item) => insertItem(this.j ?? editor, item));
          resp.errors?.forEach((e) => toast(e, "error"));
        },
        defaultHandlerError: (e) => toast(e?.message ?? String(e), "error"),
      },
    });

    editor.value = toEditor(value);
    lastValue.current = value;
    editor.events.on("change", (html) => {
      const clean = fromEditor(html);
      if (clean === lastValue.current) return;
      lastValue.current = clean;
      props.current.onChange(clean);
    });
    editorRef.current = editor;
    return () => {
      editor.destruct();
      editorRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Nội dung đổi từ bên ngoài (VD tải xong bài viết) -> nạp vào khung soạn
  useEffect(() => {
    const editor = editorRef.current;
    if (!editor || value === lastValue.current) return;
    lastValue.current = value;
    editor.value = toEditor(value);
  }, [value]);

  const pick = (item) => {
    const editor = editorRef.current;
    editor.s.restore();
    insertItem(editor, item);
  };

  return (
    <div className="rich-editor">
      {label && <label className={labelCls}>{label}</label>}
      <textarea ref={areaRef} defaultValue="" />
      <MediaPickerModal
        open={!!picker}
        kind={picker}
        folder={folder}
        title={picker === "file" ? "Chèn file tải về" : "Chèn ảnh vào nội dung"}
        pickLabel="Chèn vào nội dung"
        onClose={() => setPicker(null)}
        onPick={pick}
      />
    </div>
  );
}

// Chèn ảnh (có alt) hoặc link tải file vào vị trí con trỏ
function insertItem(editor, item) {
  const url = API_URL + item.url;
  if (item.kind === "image") editor.s.insertHTML(`<img src="${url}" alt="${escape(item.alt || "")}" style="max-width: 100%; height: auto;">`);
  else editor.s.insertHTML(`<a href="${url}" target="_blank" rel="noopener">📄 ${escape(item.fileName)}</a>&nbsp;`);
}
