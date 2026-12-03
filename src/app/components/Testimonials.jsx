"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import Socials from "./Socials";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL ?? "https://eksam-3-sem.onrender.com";

export default function Testimonials() {
  const [testimonials, setTestimonials] = useState([]);
  const [active, setActive] = useState(0);

  useEffect(() => {
    fetch(`${API_URL}/testimonials`)
      .then((res) => res.json())
      .then(setTestimonials)
      .catch(console.error);
  }, []);

  if (!testimonials.length) return null;

  const { id, name, content, asset, facebook } = testimonials[active];

  return (
    <section className="overflow-hidden bg-black bg-[url('/Rectangle%2031.svg')] bg-cover bg-center px-6 py-12 text-center text-white md:py-16">
      <AnimatePresence mode="wait">
        <motion.figure
          key={id}
          className="mx-auto flex max-w-2xl flex-col items-center gap-5"
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -30 }}
          transition={{ duration: 0.4 }}
        >
          <img
            src={`${API_URL}${asset.url}`}
            alt={asset.alt}
            className="size-28 object-cover md:size-40"
          />

          <figcaption className="text-sm font-semibold uppercase tracking-widest">
            {name}
          </figcaption>

          <blockquote className="text-xs leading-relaxed text-gray-300 md:text-sm">
            {content}
          </blockquote>

          <Socials small facebook={facebook} />
        </motion.figure>
      </AnimatePresence>

      <div className="mt-10 flex justify-center gap-2">
        {testimonials.map(({ id, name }, i) => (
          <button
            key={id}
            type="button"
            onClick={() => setActive(i)}
            aria-label={`Show testimonial by ${name}`}
            aria-pressed={active === i}
            className={`size-3 cursor-pointer transition-colors ${
              active === i ? "bg-pink-600" : "bg-white"
            }`}
          />
        ))}
      </div>
    </section>
  );
}