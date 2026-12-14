import { useState } from "react";
import { inputCls, btnPrimary } from "../../utils/adminStyles";

// Ô tìm kiếm: chỉ lọc khi bấm "Tìm" hoặc Enter (không gọi API mỗi lần gõ phím)
// children = các bộ lọc khác (select...) đặt cạnh ô tìm kiếm
export default function SearchBar({ initial = "", placeholder = "Tìm kiếm...", onSearch, children }) {
  const [value, setValue] = useState(initial);

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSearch(value.trim());
      }}
      className="mb-4 flex flex-col gap-2 md:flex-row md:items-center"
    >
      <input value={value} onChange={(e) => setValue(e.target.value)} placeholder={placeholder} className={`${inputCls} md:max-w-xs`} />
      {children}
      <button className={btnPrimary}>Tìm</button>
      {value && (
        <button
          type="button"
          className="text-sm text-gray-500 underline"
          onClick={() => {
            setValue("");
            onSearch("");
          }}
        >
          Xoá lọc
        </button>
      )}
    </form>
  );
}
