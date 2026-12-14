import { flattenTree, descendantIds, indentName } from "../../utils/categoryTree";

// Các <option> danh mục dạng cây (tên con thụt vào bằng dấu —). Dùng riêng khi cần thêm option khác vào cùng <select>
// exclude: id danh mục không được chọn (cùng con cháu của nó) - dùng khi chọn "danh mục cha"
export function CategoryOptions({ categories, exclude }) {
  const blocked = exclude ? descendantIds(categories, exclude) : [];
  return flattenTree(categories).map((c) => (
    <option key={c.id} value={c.id} disabled={blocked.includes(c.id)}>
      {indentName(c)}
      {c.isActive === false ? " (đang ẩn)" : ""}
    </option>
  ));
}

// Ô chọn danh mục dạng cây
export default function CategorySelect({ categories, value, onChange, emptyLabel, exclude, className, required }) {
  return (
    <select value={value ?? ""} onChange={(e) => onChange(e.target.value)} className={className} required={required}>
      {emptyLabel !== undefined && <option value="">{emptyLabel}</option>}
      <CategoryOptions categories={categories} exclude={exclude} />
    </select>
  );
}
