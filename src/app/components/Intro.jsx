"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import Hero from "./Hero";

export default function Intro() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Minimum time so the gif doesn't just flash by
    const minTime = new Promise((resolve) => setTimeout(resolve, 2000));

    // Wait for images/fonts to finish loading
    const pageLoaded = new Promise((resolve) => {
      if (document.readyState === "complete") resolve();
      else window.addEventListener("load", () => resolve(), { once: true });
    });

    Promise.all([minTime, pageLoaded]).then(() => setLoading(false));
  }, []);

  return (
    <AnimatePresence mode="wait">
      {loading ? (
        <motion.div
          key="loader"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
        >
          <img src="/madbars (1).gif" alt="Loading" className="w-32 h-32" />
        </motion.div>
      ) : (
        <Hero key="hero" />
      )}
    </AnimatePresence>
  );
}