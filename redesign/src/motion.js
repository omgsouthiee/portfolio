import BezierEasing from "bezier-easing";

export const curves = {
  out: [0.22, 1, 0.36, 1],
  inOut: [0.65, 0, 0.35, 1],
  slide: [0.32, 0.72, 0, 1],
  hover: [0.2, 0, 0, 1],
};

export const easeOut = BezierEasing(...curves.out);
export const easeInOut = BezierEasing(...curves.inOut);
export const easeHover = BezierEasing(...curves.hover);
export const numberFlowEase = `cubic-bezier(${curves.out.join(", ")})`;
export const easeSlide = BezierEasing(...curves.slide);
