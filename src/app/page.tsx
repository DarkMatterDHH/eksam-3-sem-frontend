export default async function Home() {
  const eventsRes = await fetch("https://eksam-3-sem.onrender.com/events");
  const events = await eventsRes.json();

  const galleryRes = await fetch("https://eksam-3-sem.onrender.com/gallery");
  const gallery = await galleryRes.json();

  const testimonialsRes = await fetch(
    "https://eksam-3-sem.onrender.com/testimonials",
  );
  const testimonials = await testimonialsRes.json();

  const featuredEvents = events.slice(0, 6);

  const testimonial = testimonials[0];

  return (
    <main className="bg-[#080808] text-white">
      <section className="mx-auto w-4/5 max-w-6xl py-16">
        <h2 className="text-center text-lg tracking-widest">
          WELCOME IN NIGHTCLUB
        </h2>

        <div className="mx-auto mb-10 mt-3 h-[2px] w-64 max-w-full bg-gradient-to-r from-transparent via-[#ff2670] to-transparent" />

        <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
          <div className="group relative aspect-[4/5] overflow-hidden">
            <img
              src="https://eksam-3-sem.onrender.com/file-bucket/gallery13_big.jpg"
              alt="Nightclub guests"
              className="h-full w-full object-cover"
            />

            <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#101010] p-4 text-center opacity-0 transition-opacity duration-500 group-hover:opacity-100">
              <div className="absolute left-0 top-0 h-12 w-12 bg-[#ff2670] [clip-path:polygon(0_0,100%_0,0_100%)]" />

              <svg
                viewBox="0 0 24 24"
                className="h-10 w-10 text-[#ff2670]"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="12" cy="5" r="2" fill="currentColor" />
                <path d="M5 3L12 10L19 3M12 10L11 15L16 22M11 15L8 22" />
              </svg>

              <h3 className="mb-3 text-lg">NIGHT CLUB</h3>

              <p className="text-sm text-gray-300">
                There are many variations of passages of Lorem Ipsum available,
                but the majority have suffered alteration in some form, by
                injected humour, or randomised words which don't look even
                slightly believable.
              </p>

              <div className="absolute bottom-0 right-0 h-12 w-12 bg-[#ff2670] [clip-path:polygon(100%_0,100%_100%,0_100%)]" />
            </div>
          </div>

          <div className="group relative aspect-[4/5] overflow-hidden">
            <img
              src="https://eksam-3-sem.onrender.com/file-bucket/gallery14_big.jpg"
              alt="Nightclub performers"
              className="h-full w-full object-cover"
            />

            <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#101010] p-4 text-center opacity-0 transition-opacity duration-500 group-hover:opacity-100">
              <div className="absolute left-0 top-0 h-12 w-12 bg-[#ff2670] [clip-path:polygon(0_0,100%_0,0_100%)]" />

              <svg
                viewBox="0 0 24 24"
                className="h-10 w-10 text-[#ff2670]"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M3 17a9 9 0 0 1 18 0H3Z" />
                <path d="M2 20H22M12 5V8" />
                <circle cx="12" cy="4" r="1" />
              </svg>

              <h3 className="mb-3 text-lg">RESTAURANT</h3>

              <p className="text-sm text-gray-300">
                It is a long established fact that a reader will be distracted
                by the readable content of a page when looking at its layout.
                The point of using Lorem Ipsum is that it has a more-or-les
                normal distribuion.
              </p>

              <div className="absolute bottom-0 right-0 h-12 w-12 bg-[#ff2670] [clip-path:polygon(100%_0,100%_100%,0_100%)]" />
            </div>
          </div>

          <div className="group relative aspect-[4/5] overflow-hidden">
            <img
              src="https://eksam-3-sem.onrender.com/file-bucket/gallery9_big.jpg"
              alt="Guests at the nightclub"
              className="h-full w-full object-cover"
            />

            <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#101010] p-4 text-center opacity-0 transition-opacity duration-500 group-hover:opacity-100">
              <div className="absolute left-0 top-0 h-12 w-12 bg-[#ff2670] [clip-path:polygon(0_0,100%_0,0_100%)]" />

              <svg
                viewBox="0 0 24 24"
                className="h-10 w-10 text-[#ff2670]"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M3 17a9 9 0 0 1 18 0H3Z" />
                <path d="M2 20H22M12 5V8" />
                <circle cx="12" cy="4" r="1" />
              </svg>

              <h3 className="mb-3 text-lg">BAR</h3>

              <p className="text-sm text-gray-300">
                Contrary to popular belief, Lorem Ipsum is not simply random
                text. It has roots in a piece of classical Latin literature from
                45 BC, making it over 2000 years old. Richard McClintock, a
                Latin.
              </p>

              <div className="absolute bottom-0 right-0 h-12 w-12 bg-[#ff2670] [clip-path:polygon(100%_0,100%_100%,0_100%)]" />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-gradient-to-br from-[#06151c] via-[#190b25] to-black py-16">
        <h2 className="text-center text-lg tracking-widest">
          EVENTS OF THE MONTH
        </h2>

        <div className="mx-auto mb-10 mt-3 h-[2px] w-64 max-w-full bg-gradient-to-r from-transparent via-[#ff2670] to-transparent" />

        <div className="mx-auto w-4/5 max-w-6xl">
          <div className="flex snap-x snap-mandatory overflow-x-auto scroll-smooth [scrollbar-width:none]">
            {featuredEvents.map((event: any, index: number) => (
              <div
                key={event.id}
                id={`event-${index}`}
                className="w-1/2 shrink-0 snap-start px-2"
              >
                <div className="group relative overflow-hidden">
                  <img
                    src={`https://eksam-3-sem.onrender.com${event.asset.url}`}
                    alt={event.asset.alt}
                    className="aspect-[7/5] w-full object-cover"
                  />

                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-black/80 p-6 text-center opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-within:opacity-100">
                    <div className="absolute left-0 top-0 h-12 w-12 bg-[#ff2670] [clip-path:polygon(0_0,100%_0,0_100%)]" />

                    <a
                      href="/book"
                      className="bg-[#ff2670] px-5 py-2 text-sm text-white"
                    >
                      BOOK NOW
                    </a>

                    <h3 className="text-lg">{event.title}</h3>

                    <p className="line-clamp-3 text-sm text-gray-300">
                      {event.excerpt}
                    </p>

                    <div className="absolute bottom-0 right-0 h-12 w-12 bg-[#ff2670] [clip-path:polygon(100%_0,100%_100%,0_100%)]" />
                  </div>
                </div>

                <div className="flex justify-between gap-2 bg-[#ce1e5d] p-3 text-xs">
                  <p>{event.title}</p>

                  <p>
                    {new Date(event.date).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      timeZone: "Europe/Copenhagen",
                    })}
                    {" - "}
                    {event.date.slice(11, 16)}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 flex justify-center gap-2">
            <a
              href="#event-0"
              aria-label="First slide"
              className="h-3 w-3 cursor-pointer bg-[#ff2670] [body:has(#event-2:target)_&]:bg-white [body:has(#event-4:target)_&]:bg-white"
            />

            <a
              href="#event-2"
              aria-label="Second slide"
              className="h-3 w-3 cursor-pointer bg-white [body:has(#event-2:target)_&]:bg-[#ff2670]"
            />

            <a
              href="#event-4"
              aria-label="Third slide"
              className="h-3 w-3 cursor-pointer bg-white [body:has(#event-4:target)_&]:bg-[#ff2670]"
            />
          </div>
        </div>
      </section>

      <section id="close-gallery" className="pt-16">
        <h2 className="text-center text-lg tracking-widest">
          NIGHT CLUB GALLERY
        </h2>

        <div className="mx-auto mb-10 mt-3 h-[2px] w-64 max-w-full bg-gradient-to-r from-transparent via-[#ff2670] to-transparent" />

        <style>{`
    @keyframes galleryFade {
      from {
        opacity: 0;
        transform: translateX(-100px);
      }

      to {
        opacity: 1;
        transform: translateX(0);
      }
    }
  `}</style>

        <div className="grid grid-cols-[29%_22%_14%_17%_18%] overflow-hidden animate-[galleryFade_ease-out_both] [animation-timeline:view()] [animation-range:entry_50%_entry_100%]">
          {gallery.slice(0, 7).map((photo: any, index: number) => (
            <a
              key={photo.id}
              href={`#gallery-${photo.id}`}
              className={`group relative overflow-hidden ${
                index === 2 || index === 5 || index === 6 ? "col-span-2" : ""
              }`}
            >
              <img
                src={`https://eksam-3-sem.onrender.com${photo.asset.url}`}
                alt={photo.asset.alt}
                className="h-[17vw] w-full object-cover transition duration-500 group-hover:brightness-30"
              />

              <div className="absolute left-0 top-0 h-10 w-10 bg-[#ff2670] opacity-0 group-hover:opacity-100 [clip-path:polygon(0_0,100%_0,0_100%)]" />

              <div className="absolute bottom-0 right-0 h-10 w-10 bg-[#ff2670] opacity-0 group-hover:opacity-100 [clip-path:polygon(100%_0,100%_100%,0_100%)]" />
            </a>
          ))}
        </div>

        {gallery.slice(0, 7).map((photo: any, index: number) => (
          <div
            key={photo.id}
            id={`gallery-${photo.id}`}
            className="fixed inset-0 z-[9999] hidden items-center justify-center gap-5 bg-black/90 target:flex"
          >
            <a
              href="#close-gallery"
              className="absolute right-8 top-8 text-3xl"
              aria-label="Close gallery"
            >
              ×
            </a>

            <a
              href={`#gallery-${gallery[index === 0 ? 6 : index - 1].id}`}
              className="border border-white px-3 py-1"
              aria-label="Previous image"
            >
              ‹
            </a>

            <div className="relative w-3/5 bg-[#101010]">
              <img
                src={`https://eksam-3-sem.onrender.com${photo.asset.url}`}
                alt={photo.asset.alt}
                className="max-h-[65vh] w-full object-contain"
              />

              <div className="p-5">
                <h3>NIGHT CLUB PARTY</h3>

                <p className="mt-2 text-sm text-gray-300">
                  There are many variations of passages of Lorem Ipsum
                  available, but the majority have suffered alteration in some
                  form, by injected humour, or randomised words which don't look
                  even slightly believable. If you are going to use a passage of
                  Lorem Ipsum, you need to be sure there isn't anything
                  embarrassing hidden in the middle of text. All the Lorem Ipsum
                  generators on the Internet tend to repeat: predefined chunks
                  as necessary, making this the first true generator on the
                  Internet.
                </p>

                <div className="mt-6 flex justify-end">
                  <a
                    href="/events"
                    className="group relative border-y border-gray-400 px-7 py-3 text-xs transition-colors duration-500 hover:text-[#ff2670]"
                  >
                    <span className="absolute -top-px right-0 h-px w-0 bg-[#ff2670] transition-all duration-500 group-hover:w-full" />
                    READ MORE
                    <span className="absolute -bottom-px left-0 h-px w-0 bg-[#ff2670] transition-all duration-500 group-hover:w-full" />
                  </a>
                </div>
              </div>

              <div className="absolute bottom-0 right-0 h-10 w-10 bg-[#ff2670] [clip-path:polygon(100%_0,100%_100%,0_100%)]" />
            </div>

            <a
              href={`#gallery-${gallery[index === 6 ? 0 : index + 1].id}`}
              className="border border-white px-3 py-1"
              aria-label="Next image"
            >
              ›
            </a>
          </div>
        ))}
      </section>

      <section className="bg-black py-16">
        <h2 className="text-center text-lg tracking-widest">
          NIGHT CLUB TRACK
        </h2>

        <div className="mx-auto mb-10 mt-3 h-[2px] w-64 max-w-full bg-gradient-to-r from-transparent via-[#ff2670] to-transparent" />

        <div className="mx-auto w-4/5 max-w-6xl">
          <div className="flex items-center">
            <img
              src="https://eksam-3-sem.onrender.com/file-bucket/gallery10_big.jpg"
              alt="Album cover"
              className="aspect-square w-[23%] object-cover"
            />

            <div className="flex-1 px-8">
              <h3 className="mb-6 text-sm">YOU BELONG WITH ME 2</h3>

              <input
                type="range"
                defaultValue="0"
                aria-label="Track progress"
                className="h-[2px] w-full cursor-pointer accent-[#ff2670]"
              />

              <div className="mt-5 flex items-center justify-between">
                <p className="text-xs">00:00 / 03:38</p>

                <div className="flex items-center gap-4">
                  <button type="button">⏮</button>

                  <button
                    type="button"
                    className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-white"
                  >
                    ▶
                  </button>

                  <button type="button">⏭</button>

                  <button type="button">⤨</button>
                </div>

                <div className="flex items-center gap-2">
                  <span>🔊</span>

                  <input
                    type="range"
                    defaultValue="80"
                    aria-label="Volume"
                    className="h-[2px] w-20 accent-[#ff2670]"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="relative">
            <button
              type="button"
              aria-label="Previous tracks"
              className="absolute -left-9 top-1/2 -translate-y-1/2 border border-white px-2 transition-colors hover:border-[#ff2670] hover:text-[#ff2670]"
            >
              ‹
            </button>

            <div className="flex snap-x snap-mandatory overflow-x-auto scroll-smooth [scrollbar-width:none]">
              {gallery.map((photo: any) => (
                <div
                  key={photo.id}
                  className="group relative aspect-square w-1/5 shrink-0 snap-start overflow-hidden"
                >
                  <img
                    src={`https://eksam-3-sem.onrender.com${photo.asset.url}`}
                    alt={photo.asset.alt}
                    className="h-full w-full object-cover transition duration-500 group-hover:brightness-50"
                  />

                  <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                    <div className="absolute left-0 top-0 h-10 w-10 bg-[#ff2670] [clip-path:polygon(0_0,100%_0,0_100%)]" />

                    <span className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#ff2670] text-[#ff2670]">
                      ▶
                    </span>

                    <p className="absolute bottom-3 text-xs">YOU BELONG...</p>

                    <div className="absolute bottom-0 right-0 h-10 w-10 bg-[#ff2670] [clip-path:polygon(100%_0,100%_100%,0_100%)]" />
                  </div>
                </div>
              ))}
            </div>

            <button
              type="button"
              aria-label="Next tracks"
              className="absolute -right-9 top-1/2 -translate-y-1/2 border border-white px-2 transition-colors hover:border-[#ff2670] hover:text-[#ff2670]"
            >
              ›
            </button>
          </div>
        </div>
      </section>

      <section className="mx-auto w-4/5 max-w-6xl py-16">
        <h2 className="text-center text-lg tracking-widest">LATEST VIDEO</h2>

        <div className="mx-auto mb-10 mt-3 h-[2px] w-64 max-w-full bg-gradient-to-r from-transparent via-[#ff2670] to-transparent" />

        <div className="relative">
          <video
            poster="https://eksam-3-sem.onrender.com/file-bucket/gallery12_big.jpg"
            className="aspect-[12/5] w-full object-cover"
          />

          <div className="pointer-events-none absolute left-0 top-0 h-12 w-12 bg-[#ff2670] [clip-path:polygon(0_0,100%_0,0_100%)]" />

          <div className="pointer-events-none absolute bottom-0 right-0 h-12 w-12 bg-[#ff2670] [clip-path:polygon(100%_0,100%_100%,0_100%)]" />
        </div>

        <div className="mt-6 flex justify-center gap-3">
          <button
            type="button"
            aria-label="Previous video"
            className="h-9 w-9 cursor-pointer border border-gray-500 transition-colors duration-300 hover:border-[#ff2670] hover:text-[#ff2670]"
          >
            ‹
          </button>

          <button
            type="button"
            aria-label="Next video"
            className="h-9 w-9 cursor-pointer border border-gray-500 transition-colors duration-300 hover:border-[#ff2670] hover:text-[#ff2670]"
          >
            ›
          </button>
        </div>
      </section>

      <section className="bg-black px-6 py-16 text-center">
        <h2 className="mb-3 text-sm tracking-widest">
          WANT THE LATEST NIGHT CLUB NEWS
        </h2>

        <p className="mb-8 text-xs text-gray-300">
          Subscribe to our newsletter and never miss an
          <span className="text-[#ff2670]"> Event</span>
        </p>

        <div className="mx-auto flex max-w-md gap-4">
          <input
            type="email"
            placeholder="Enter Your Email"
            aria-label="Email address"
            className="w-full min-w-0 border border-gray-500 bg-transparent p-3 text-xs"
          />

          <button
            type="button"
            className="border-y border-gray-500 px-5 text-xs hover:text-[#ff2670]"
          >
            SUBSCRIBE
          </button>
        </div>
      </section>
    </main>
  );
}
