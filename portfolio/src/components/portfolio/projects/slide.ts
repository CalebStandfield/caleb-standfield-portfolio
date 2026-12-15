import type { Transition, Variants } from "motion/react";

// One slide swap, shared by the media carousel and the phone screen so both move the same way.
// dir 1 = forward: new slide enters from the right, old one leaves left. dir -1 mirrors it.
export const slideVariants: Variants = {
  enter: (dir: number) => ({ x: `${dir * 100}%` }),
  center: { x: "0%" },
  exit: (dir: number) => ({ x: `${dir * -100}%` }),
};

// 400ms in-out, the taste media swap token
export const slideTransition: Transition = { duration: 0.4, ease: [0.65, 0, 0.35, 1] };
