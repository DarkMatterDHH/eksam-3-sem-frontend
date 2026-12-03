"use client";

import { motion } from "motion/react";
import Link from "next/link";

const ease = [0.22, 1, 0.36, 1];
const TAGLINE = "HAVE A GOOD TIME";

const lines = [
  { src: "/bottom_line (1).png", y: 8, duration: 2.8, delay: 1.4 },
  { src: "/bottom_line2 (3).png", y: 12, duration: 2.7, delay: 1.7 },
  { src: "/slider_light (2).png", y: 0, duration: 1.4, delay: 3.7 },
];

const button = "px-5 py-3 text-sm font-bold tracking-wide text-white";

export default function Hero() {
  return (
    <section className="relative isolate flex min-h-[500px] flex-col items-center justify-center gap-4 overflow-hidden">

      <img
        src="/header_bg_2 (1).jpg"
        alt=""
        className="absolute inset-0 -z-10 size-full object-cover brightness-50"
      />

      <motion.img
        src="/Logo (1).svg"
        alt="Nightclub Hero"
        className="h-auto w-full max-w-[772px]"
        initial={{ opacity: 0, scale: 1.06 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 3.2, delay: 0.7, ease }}
      />

      <motion.h3
        aria-label={TAGLINE}
        className="flex w-4/5 max-w-[620px] justify-between text-xs font-semibold text-white sm:text-base md:w-full md:text-xl"
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 2.8, delay: 1.4, ease }}
      >
        {[...TAGLINE].map((char, i) => (
          <span key={i} aria-hidden="true">
            {char === " " ? "\u00A0" : char}
          </span>
        ))}
      </motion.h3>

      <div className="pointer-events-none relative h-10 w-full max-w-[500px]">
        {lines.map(({ src, y, duration, delay }) => (
          <motion.img
            key={src}
            src={src}
            alt=""
            className="absolute inset-0 size-full object-contain mix-blend-screen"
            initial={{ opacity: 0, y }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration, delay, ease }}
          />
        ))}
      </div>

      <motion.div
        className="flex justify-center gap-4"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 1.7, ease }}
      >
        <Link
          href="/events"
          className={`${button} border border-white transition-colors duration-300 hover:border-[#F72A78] hover:text-[#F72A78]`}
        >
          View Events
        </Link>

        <Link
          href="/book"
          className={`${button} bg-linear-to-r from-[#F72A78] to-[#B822B5] transition-[--tw-gradient-from,--tw-gradient-to] duration-700 hover:from-[#B822B5]`}
        >
          Book Table
        </Link>
      </motion.div>
    </section>
  );
}