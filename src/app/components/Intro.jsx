"use client";
import { useEffect, useState } from "react";
import Hero from "./Hero";

export default function Intro() {
  const [phase, setPhase] = useState("loading"); // loading → fading → done

  useEffect(() => {
    const timers = [];

    const minTime = new Promise((resolve) =>
      timers.push(setTimeout(resolve, 2000))
    );
    const pageLoaded = new Promise((resolve) => {
      if (document.readyState === "complete") resolve();
      else window.addEventListener("load", () => resolve(), { once: true });
    });

    Promise.all([minTime, pageLoaded]).then(() => {
      setPhase("fading");
      timers.push(setTimeout(() => setPhase("done"), 700));
    });

    return () => timers.forEach(clearTimeout);
  }, []);

  return (
    <>
      {phase !== "loading" && <Hero />}

      {phase !== "done" && (
        <div
          className={`fixed inset-0 z-50 flex items-center justify-center bg-black ${
            phase === "fading" ? "pointer-events-none opacity-0" : "opacity-100"
          }`}
          style={{ transition: "opacity 600ms ease-in-out" }}
        >
          <img src="/madbars (1).gif" alt="Loading" className="h-32 w-32" />
        </div>
      )}
    </>
  );
}