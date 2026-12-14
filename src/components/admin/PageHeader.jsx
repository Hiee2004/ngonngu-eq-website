// sticky: thanh tiêu đề + nút (Lưu...) luôn dính trên cùng khi cuộn -> dùng cho trang sửa dài
export default function PageHeader({ title, description, children, sticky = false }) {
  return (
    <div
      className={`mb-6 flex flex-col gap-3 md:flex-row md:items-end md:justify-between ${
        sticky ? "sticky top-0 z-20 -mx-4 -mt-4 border-b bg-gray-100/95 px-4 py-3 backdrop-blur md:-mx-6 md:-mt-6 md:px-6" : ""
      }`}
    >
      <div>
        <h1 className="text-2xl font-bold text-navy">{title}</h1>
        {description && <p className="mt-1 text-sm text-gray-500">{description}</p>}
      </div>
      {children && <div className="flex flex-wrap items-center gap-2">{children}</div>}
    </div>
  );
}
