"use client";

import { motion, useReducedMotion } from "motion/react";
import { GarmentImg } from "@/components/motion/flip-garment";

/** A single sock on an otherwise empty rail, swaying. */
export function LostSock() {
  const reduce = useReducedMotion();
  return (
    <div className="relative h-[300px] w-[min(90vw,620px)]" aria-hidden>
      <div className="absolute inset-x-0 top-6 h-[6px] rounded-full bg-[linear-gradient(180deg,#f4f6f8_0%,#9aa1a9_45%,#5d636b_60%,#c9cdd2_100%)] shadow-[0_6px_14px_rgba(0,0,0,0.35)]" />
      {/* empty hangers */}
      {[0.12, 0.26, 0.74, 0.88].map((x, i) => (
        <svg key={i} viewBox="0 0 200 60" className="absolute w-24 -translate-x-1/2 opacity-50" style={{ left: `${x * 100}%`, top: 4 }}>
          <path d="M100 40 L100 24 Q100 6 111 6 Q122 6 122 15" fill="none" stroke="#b9bec4" strokeWidth="3.2" strokeLinecap="round" />
          <path d="M14 57 Q100 26 186 57" fill="none" stroke="#c4925f" strokeWidth="6" strokeLinecap="round" />
        </svg>
      ))}
      <motion.div
        className="absolute left-1/2 top-[22px] w-44 -translate-x-1/2"
        style={{ transformOrigin: "50% 0%" }}
        animate={reduce ? undefined : { rotate: [-7, 7, -7] }}
        transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
      >
        {/* peg */}
        <div className="mx-auto h-5 w-3 rounded-sm bg-[#c4925f]" />
        <GarmentImg art={{ kind: "sock", color: "#EFEBE2", accent: "#F5E400" }} alt="" className="-mt-1 w-44" />
      </motion.div>
    </div>
  );
}
