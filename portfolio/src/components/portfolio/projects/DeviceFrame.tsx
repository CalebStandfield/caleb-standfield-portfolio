import type { CSSProperties } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

import { ResponsiveImage } from "../ResponsiveImage";
import "./DeviceFrame.css";

// Layers behind the face, each a little deeper, that together read as the metal side wall.
const EDGE_LAYERS = 14;
// Side buttons, iPhone 15 Pro layout: action and volume on the left, side button on the right.
const BUTTONS = ["action", "volume-up", "volume-down", "power"] as const;
// Phone screenshots are 720x1566; the box is reserved before the file lands.
const SHOT_W = 720;
const SHOT_H = 1566;
const SWAP_S = 0.4;

// Darkness of edge layer `i`, 0 to 1. The flat middle of the side wall catches the light, the rounded front and back edges turn away from it.
function edgeShade(i: number) {
  const t = (i / (EDGE_LAYERS - 1)) * 2 - 1;
  return 0.1 + 0.45 * t ** 4 + (t > 0 ? 0.15 * t : 0);
}

// An iPhone shaped frame holding one app screenshot, sized to the media frame (--media-h) at a fixed 3D pose. A new `src` fades in over the last one, so the phone stays put while its screen changes.
export function DeviceFrame({ src, alt, eager }: { src: string; alt: string; eager: boolean }) {
  const reduceMotion = useReducedMotion();

  return (
    <div className="device-stage">
      <div className="device-3d">
        {Array.from({ length: EDGE_LAYERS }, (_, i) => (
          <span key={i} aria-hidden className="device-edge" style={{ "--depth": i + 1, "--shade": edgeShade(i).toFixed(3) } as CSSProperties} />
        ))}
        {BUTTONS.map((button) => (
          <span key={button} aria-hidden className={`device-button ${button}`} />
        ))}
        <div className="device">
          <div className="device-screen">
            <AnimatePresence initial={false}>
              <motion.div
                key={src}
                className="device-shot"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                // the old screen stays under the new one until it has faded in
                exit={{ opacity: 1, transition: { duration: SWAP_S } }}
                transition={{ duration: reduceMotion ? 0 : SWAP_S, ease: [0.2, 0.8, 0.2, 1] }}
              >
                <ResponsiveImage src={src} alt={alt} width={SHOT_W} height={SHOT_H} loading={eager ? "eager" : "lazy"} decoding="async" className="size-full object-cover" />
              </motion.div>
            </AnimatePresence>
          </div>
          <span aria-hidden className="device-glare" />
        </div>
      </div>
      <span aria-hidden className="device-shadow" />
    </div>
  );
}
