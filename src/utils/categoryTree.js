// API trả danh mục dạng phẳng (có parentId). Các hàm dưới đây dựng lại thành cây.
// Mọi hàm nhận được cả null (dữ liệu chưa tải xong) -> coi như danh sách rỗng, không làm trắng trang.

// [{id, parentId, ...}] -> [{...item, children: [...]}] (chỉ các danh mục gốc ở ngoài cùng)
export function buildTree(list) {
  list = list ?? [];
  const map = new Map(list.map((c) => [c.id, { ...c, children: [] }]));
  const roots = [];
  map.forEach((node) => {
    const parent = node.parentId != null ? map.get(node.parentId) : null;
    if (parent) parent.children.push(node);
    else roots.push(node); // cha không có trong danh sách (đang ẩn...) thì coi như gốc
  });
  return roots;
}

// Cây -> danh sách theo thứ tự hiển thị, mỗi mục có depth (0 = cấp 1) và total = số bài của nó + con cháu
export function flattenTree(list) {
  const out = [];
  const walk = (nodes, depth) =>
    nodes.reduce((sum, node) => {
      const row = { ...node, depth };
      out.push(row);
      row.total = (node.postCount ?? 0) + walk(node.children, depth + 1);
      return sum + row.total;
    }, 0);
  walk(buildTree(list), 0);
  return out;
}

// Id của danh mục + toàn bộ con cháu
export function descendantIds(list, id) {
  list = list ?? [];
  const ids = [id];
  for (let i = 0; i < ids.length; i++) list.forEach((c) => c.parentId === ids[i] && !ids.includes(c.id) && ids.push(c.id));
  return ids;
}

// Chuỗi danh mục cha -> con, VD [Thuế, Thuế TNCN]
export function pathOf(list, id) {
  list = list ?? [];
  const path = [];
  let node = list.find((c) => c.id === id);
  while (node && path.length < 20) {
    path.unshift(node);
    node = list.find((c) => c.id === node.parentId);
  }
  return path;
}

// Tên có thụt lề cho ô chọn <option>: "— — Thuế TNCN"
export const indentName = (c) => `${"— ".repeat(c.depth)}${c.name}`;
