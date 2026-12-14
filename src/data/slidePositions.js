// Vị trí banner, khớp với Slide.Positions ở API
export const slidePositions = [
  { value: "hero", label: "Ảnh lớn đầu trang chủ" },
  { value: "schedule-banner", label: "Banner Lịch khai giảng (trang chủ)" },
];

export function positionLabel(value) {
  return slidePositions.find((p) => p.value === value)?.label || value;
}
