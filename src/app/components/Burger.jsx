"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useRef, useEffect } from "react";

const links = [
  { href: "/", label: "HOME" },
  { href: "/events", label: "EVENTS" },
  { href: "/book", label: "BOOK TABLE" },
  { href: "/contact", label: "CONTACT US" },
];

export default function BurgerMenu() {
  const pathname = usePathname();
  const navRef = useRef(null);

  const [isOpen, setIsOpen] = useState(false);
  const [hoveredLink, setHoveredLink] = useState(null);
  const [focusedLink, setFocusedLink] = useState(null);

  const [indicator, setIndicator] = useState({
    left: 0,
    opacity: 0,
  });

  useEffect(() => {
    const nav = navRef.current;

    if (!nav) return;

    const updateIndicator = () => {
      const target = hoveredLink ?? focusedLink ?? pathname;

      const element = Array.from(
        nav.querySelectorAll("[data-href]")
      ).find((element) => element.dataset.href === target);

      if (!element || element.offsetWidth === 0) {
        setIndicator((prev) => ({
          ...prev,
          opacity: 0,
        }));

        return;
      }

      setIndicator({
        left: element.offsetLeft + element.offsetWidth / 2 - 14,
        opacity: 1,
      });
    };

    updateIndicator();

    const observer = new ResizeObserver(updateIndicator);

    observer.observe(nav);

    nav.querySelectorAll("a").forEach((link) => {
      observer.observe(link);
    });

    return () => observer.disconnect();
  }, [hoveredLink, focusedLink, pathname]);

  return (
    <>
      <nav
        ref={navRef}
        aria-label="Desktopnavigation"
        onMouseLeave={() => setHoveredLink(null)}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) {
            setFocusedLink(null);
          }
        }}
        className="relative hidden items-center gap-7 md:flex"
      >
        {links.map((link) => {
          const isActive = pathname === link.href;

          return (
            <Link
              key={link.href}
              href={link.href}
              data-href={link.href}
              onMouseEnter={() => setHoveredLink(link.href)}
              onFocus={(event) => {
                setFocusedLink(
                  event.currentTarget.matches(":focus-visible")
                    ? link.href
                    : null
                );
              }}
              aria-current={isActive ? "page" : undefined}
              className="group relative pb-3 text-[13px] font-semibold"
            >
              <span className="relative block h-[1.25em] overflow-hidden whitespace-nowrap leading-[1.25]">

                <span
                  className={`
                    block transition-transform duration-300
                    ease-[cubic-bezier(0.76,0,0.24,1)]
                    group-hover:-translate-y-full
                    group-focus-visible:-translate-y-full
                    motion-reduce:transition-none
                    ${isActive ? "text-[#ff2670]" : "text-white"}
                  `}
                >
                  {link.label}
                </span>

                <span
                  aria-hidden="true"
                  className="
                    absolute left-0 top-full
                    whitespace-nowrap text-[#ff2670]
                    transition-transform duration-300
                    ease-[cubic-bezier(0.76,0,0.24,1)]
                    group-hover:-translate-y-full
                    group-focus-visible:-translate-y-full
                    motion-reduce:transition-none
                  "
                >
                  {link.label}
                </span>
              </span>
            </Link>
          );
        })}

        <span
          aria-hidden="true"
          className="
            pointer-events-none absolute bottom-0 left-0
            h-[3px] w-[28px] bg-[#ff2670]
            transition-[transform,opacity]
            duration-[350ms]
            ease-[cubic-bezier(0.76,0,0.24,1)]
            motion-reduce:transition-none
          "
          style={{
            transform: `translateX(${indicator.left}px)`,
            opacity: indicator.opacity,
          }}
        />
      </nav>

      <button
        type="button"
        aria-label="Åbn menu"
        aria-expanded={isOpen}
        aria-controls="mobileMenu"
        onClick={() => setIsOpen(true)}
        className="relative z-10 flex cursor-pointer flex-col gap-1.5 p-2 md:hidden"
      >
        <span className="block h-1.5 w-12 rounded-sm bg-white" />
        <span className="block h-1.5 w-12 rounded-sm bg-white" />
        <span className="block h-1.5 w-12 rounded-sm bg-white" />
      </button>

      {isOpen && (
        <nav
          id="mobileMenu"
          aria-label="Mobilnavigation"
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#080808] md:hidden"
        >
          <button
            type="button"
            aria-label="Luk menu"
            onClick={() => setIsOpen(false)}
            className="absolute top-5 right-5 cursor-pointer text-4xl text-[#ff2670]"
          >
            &times;
          </button>

          <div className="flex flex-col items-center gap-6">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                aria-current={
                  pathname === link.href ? "page" : undefined
                }
                className={`
                  relative pb-2 text-2xl font-bold
                  transition-colors duration-300
                  hover:text-[#ff2670]
                  ${
                    pathname === link.href
                      ? "text-[#ff2670]"
                      : "text-white"
                  }
                `}
              >
                {link.label}

                <span
                  aria-hidden="true"
                  className={`
                    absolute bottom-0 left-1/2
                    h-[3px] -translate-x-1/2
                    bg-[#ff2670] transition-all duration-300
                    ${
                      pathname === link.href
                        ? "w-7 opacity-100"
                        : "w-0 opacity-0"
                    }
                  `}
                />
              </Link>
            ))}
          </div>
        </nav>
      )}
    </>
  );
}