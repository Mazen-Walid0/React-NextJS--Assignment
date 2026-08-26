"use client";

import { useEffect, useState } from "react";
import { Footer } from "./footer";
import { Header } from "./header";
import { Sidebar } from "./sidebar";

type AppShellProps = {
  children: React.ReactNode;
};

export function AppShell({ children }: AppShellProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  function toggleMenu() {
    setMenuOpen((prev) => !prev);
  }

  function closeMenu() {
    setMenuOpen(false);
  }

  useEffect(() => {
    function handleResize() {
      if (window.innerWidth >= 1350) {
        setMenuOpen(false);
      }
    }

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <div className="flex min-h-screen flex-col">
      <Header onMenuClick={toggleMenu} isMenuOpen={menuOpen} />

      <div
        className={`fixed inset-x-0 top-[84px] bottom-0 z-[999] bg-black/40 transition-opacity duration-[400ms] ease-soft max-md:top-[58px] min-[1350px]:hidden ${
          menuOpen
            ? "opacity-100 pointer-events-auto"
            : "pointer-events-none opacity-0"
        }`}
        onClick={closeMenu}
        aria-hidden={!menuOpen}
      />

      <div className="flex min-h-0 flex-1">
        <Sidebar isOpen={menuOpen} onClose={closeMenu} />
        <div className="flex min-h-0 min-w-0 flex-1 flex-col bg-[#f9f9f9]">
          <div className="flex min-h-0 flex-1 flex-col">{children}</div>
          <Footer />
        </div>
      </div>
    </div>
  );
}
