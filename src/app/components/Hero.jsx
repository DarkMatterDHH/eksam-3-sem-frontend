"use client";
import { motion } from "motion/react";
import Link from "next/link";

const ease = [0.22, 1, 0.36, 1];

export default function Hero() {
  return (
    <section className="flip-in relative isolate flex min-h-[500px] flex-col items-center justify-center gap-4 overflow-hidden">
      {" "}
      <motion.img
        src="/header_bg_2 (1).jpg"
        alt=""
        className="absolute inset-0 -z-10 h-full w-full object-cover brightness-50"
        initial={{ opacity: 0, scale: 1.06 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, delay: 0.1, ease }}
      />
      <motion.img
        src="/Logo (1).svg"
        alt="Nightclub Hero"
        className="w-full max-w-[772px] h-auto"
        initial={{ opacity: 0, scale: 1.06 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 3.2, delay: 0.7, ease }}
      />
      <div
        className="relative w-full max-w-[500px] h-10
                pointer-events-none"
      >
        <motion.img
          src="/bottom_line (1).png"
          alt=""
          className="absolute inset-0 w-full h-full
               object-contain mix-blend-screen"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 2.8, delay: 1.4, ease }}
        />

        <motion.img
          src="/bottom_line2 (3).png"
          alt=""
          className="absolute inset-0 w-full h-full
               object-contain mix-blend-screen"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 2.7, delay: 1.7, ease }}
        />

        <motion.img
          src="/slider_light (2).png"
          alt=""
          className="absolute inset-0 w-full h-full
               object-contain mix-blend-screen opacity-40"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.4, delay: 3.7 }}
        />
      </div>
      <motion.div
        className="flex items-center justify-center gap-4"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 1.7, ease }}
      >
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
      </motion.div>
    </section>
  );
}
