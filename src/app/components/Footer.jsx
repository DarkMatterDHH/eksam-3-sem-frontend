"use client";

import { useEffect, useState } from "react";
import Socials from "./Socials";

export default function Footer() {
  const [images, setImages] = useState([]);

  const API_URL =
    process.env.NEXT_PUBLIC_API_URL ?? "https://eksam-3-sem.onrender.com";

  useEffect(() => {
    fetch(`${API_URL}/gallery`)
      .then((res) => res.json())
      .then((data) => setImages(data))
      .catch((error) => console.error(error));
  }, []);

  const newsImages = [10, 7]
    .map((id) => images.find((image) => image.id === id))
    .filter(Boolean);
  return (
    <footer
      className="bg-black bg-cover bg-center text-white px-6 pt-10 pb-4 lg:pt-8"
      style={{ backgroundImage: "url('/Rectangle%2031.svg')" }}
    >
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 lg:gap-16 text-center lg:text-left">
          <div>
            <div className="mb-10 lg:mb-6">
              <img
                src="/Logo_main (1).svg"
                alt="Night Club Logo"
                className="h-8 w-auto sm:h-10 md:h-12 mx-auto lg:mx-0"
              />
            </div>

            <div className="mb-6">
              <h3 className="text-pink-600 font-semibold text-sm mb-2">
                LOCATION
              </h3>

              <p className="text-xs leading-5">Kompagnistræde 278</p>

              <p className="text-xs leading-5">1265 København K</p>
            </div>

            <div className="mb-8">
              <h3 className="text-pink-600 font-semibold text-sm mb-2">
                OPENING HOURS
              </h3>

              <p className="text-xs leading-5">WED - THU 10:30 PM TO 3 AM</p>

              <p className="text-xs leading-5">SAT - SUN: 11 PM TO 5 AM</p>
            </div>
          </div>

          <div className="hidden lg:block">
            <h3 className="text-pink-600 font-semibold text-sm mb-6">NEWS</h3>

            {newsImages.map((image) => (
              <article key={image.id} className="flex gap-4 mb-6">
                <img
                  src={`${API_URL}${image.asset.url}`}
                  alt={image.asset.alt}
                  className="w-20 h-20 object-cover shrink-0"
                  loading="lazy"
                />

                <div className="text-xs leading-5">
                  <p>
                    Lorem Ipsum is simply dummy text of the printing and
                    typesetting.
                  </p>

                  <p className="text-pink-600 mt-1">April 17, 2026</p>
                </div>
              </article>
            ))}
          </div>

          <div className="hidden lg:block">
            <h3 className="text-pink-600 font-semibold text-sm mb-6">
              RECENT POSTS
            </h3>

            {[1, 2].map((item) => (
              <article key={item} className="flex gap-3 mb-6">
                <span className="text-pink-600 text-lg">𝕏</span>

                <div className="text-xs leading-5">
                  <p>
                    It is a long established fact that a reader will be
                    distracted by the readable...
                  </p>

                  <p className="text-pink-600 mt-1">5 hours ago</p>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 items-end text-center gap-8 lg:gap-4 mt-4 lg:mt-12">
          <div className="order-1 lg:order-2">
            <h3 className="mb-3 text-xs">Stay Connected With Us</h3>
            <Socials />
          </div>

          <div className="order-2 lg:order-1 text-gray-400 text-xs lg:text-left">
            <span className="block lg:inline">Night Club</span>

            <span className="hidden lg:inline"> - </span>

            <span className="block lg:inline mt-2 lg:mt-0">
              All Rights Reserved
            </span>
          </div>

          <div className="order-3 text-gray-400 text-xs lg:text-right">
            Copyright © {new Date().getFullYear()} NightClub
          </div>
        </div>
      </div>
    </footer>
  );
}
