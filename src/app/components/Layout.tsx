"use client";

import { usePathname } from "next/navigation";
import Header from "./Header";
import Intro from "./Intro";
import Footer from "./Footer";

export default function LayoutContent({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const isHome = pathname === "/";

  return (
    <>
      {isHome && <Intro />}
      <Header />
      {children}
      <Footer />
    </>
  );
}
