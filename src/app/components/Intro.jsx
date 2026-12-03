"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import Hero from "./Hero";

export default function Intro() {
  const [loading, setLoading] = useState(true);
  const [introFinished, setIntroFinished] = useState(false);

  useEffect(() => {
    const minTime = new Promise((resolve) =>
      setTimeout(resolve, 2000)
    );

    const pageLoaded = new Promise((resolve) => {
      if (document.readyState === "complete") resolve();
      else {
        window.addEventListener("load", resolve, {
          once: true,
        });
      }
    });

    Promise.all([minTime, pageLoaded]).then(() =>
      setLoading(false)
    );
  }, []);

  return (
    <div className="bg-black min-h-[500px]">
      {introFinished && <Hero />}

      <AnimatePresence
        onExitComplete={() => setIntroFinished(true)}
      >
        {loading && (
          <motion.div
            key="intro"
            className="fixed inset-0 z-50 flex items-center justify-center bg-black"
            exit={{
              opacity: 0,
              transition: { duration: 0.7, delay: 0.5 },
            }}
          >
            <motion.img
              src="/madbars (1).gif"
              alt="Loading"
              className="h-32 w-32"
              exit={{
                opacity: 0,
                transition: { duration: 0.5 },
              }}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}