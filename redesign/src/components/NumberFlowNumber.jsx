import { useEffect, useRef } from "react";
import { useInView, useReducedMotion } from "motion/react";
import "number-flow";
import { numberFlowEase } from "../motion";

export default function NumberFlowNumber({ value, label }) {
  const hostRef = useRef(null);
  const flowRef = useRef(null);
  const inView = useInView(hostRef, { once: true, amount: 0.4 });
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const flow = flowRef.current;
    if (!flow) return;
    flow.format = { maximumFractionDigits: 0 };
    flow.transformTiming = { duration: 620, easing: numberFlowEase };
    flow.spinTiming = { duration: 620, easing: numberFlowEase };
    flow.opacityTiming = { duration: 280, easing: "ease-out" };
    flow.respectMotionPreference = true;
    flow.setAttribute("aria-label", String(value));

    if (reducedMotion || !inView) {
      flow.animated = false;
      flow.update(value);
      return;
    }
    flow.animated = false;
    flow.update(0);
    flow.animated = true;
    flow.update(value);
  }, [inView, reducedMotion, value]);

  return (
    <span ref={hostRef} className="number-flow-host" aria-label={label ? `${value} ${label}` : String(value)}>
      <number-flow ref={flowRef}>{value}</number-flow>
    </span>
  );
}
