"use client";
import { motion } from "motion/react";
import Link from "next/link";

export default function Hero() {
  return (
   
    <motion.section
      className="relative isolate flex min-h-[500px] flex-col 
                        items-center justify-center gap-4 overflow-hidden
                        "
      style={{ transformPerspective: 1200, transformOrigin: "top center" }}
      initial={{ opacity: 0, rotateX: -90 }}
      animate={{ opacity: 1,rotateX: 0 }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
    
    >
      <img
        src="/header_bg_2 (1).jpg"
        alt=""
        className="absolute inset-0 w-full h-full object-cover -z-10 brightness-50"
      />

      <img
        src="/Logo (1).svg"
        alt="Nightclub Hero"
        className="w-full max-w-[772px] h-auto"
      />

      <div
        className="relative w-full max-w-[500px] h-10
                pointer-events-none"
      >
        <img
          src="/bottom_line (1).png"
          alt=""
          className="absolute inset-0 w-full h-full
               object-contain mix-blend-screen"
        />

        <img
          src="/bottom_line2 (3).png"
          alt=""
          className="absolute inset-0 w-full h-full
               object-contain mix-blend-screen"
        />

        <img
          src="/slider_light (2).png"
          alt=""
          className="absolute inset-0 w-full h-full
               object-contain mix-blend-screen opacity-40"
        />
      </div>

      <div className="flex items-center justify-center gap-4">
        <Link
          href="/events"
          className="px-5 py-3 text-sm font-bold tracking-wide
               text-white border border-white
               transition-all duration-300
               hover:border-[#F72A78] hover:text-[#F72A78]"
        >
          View Events
        </Link>

        <Link
          href="/book"
          className="px-5 py-3 text-sm font-bold tracking-wide
             text-white bg-linear-to-r
             from-[#F72A78] to-[#B822B5]
             hover:from-[#B822B5]
             transition-[--tw-gradient-from,--tw-gradient-to]
             duration-700 ease-in-out"
        >
          Book Table
        </Link>
      </div>
    </motion.section>
  );
}
