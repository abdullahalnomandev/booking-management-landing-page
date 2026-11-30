/** DOM nodes inside these roots keep native wheel/touch scroll (not Lenis). */
export function isLenisScrollSurface(node: HTMLElement) {
  return Boolean(
    node.closest(
      [
        ".hero-booking",
        ".hero-booking-dropdown",
        ".ant-picker-dropdown",
        ".ant-picker-panel",
        ".ant-picker-time-panel",
        ".ant-picker-time-panel-column",
        ".ant-select-dropdown",
      ].join(","),
    ),
  );
}