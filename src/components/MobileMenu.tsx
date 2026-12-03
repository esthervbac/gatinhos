"use client";

import { useEffect } from "react";
import { NAV_LINKS } from "@/data/cats";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }

    if (isOpen) {
      window.addEventListener("keydown", handleKeyDown);
    }

    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="lg:hidden">
      <div
        onClick={onClose}
        aria-hidden="true"
        className="fixed inset-0 top-17.25 z-40 bg-stone-900/30 backdrop-blur-[1px]"
      />

      <nav
        aria-label="Menu mobile e tablet"
        className="relative z-50 flex flex-col gap-2 border-t border-amber-100 bg-white px-6 py-5 shadow-lg"
      >
        {NAV_LINKS.map((link) => (
          <a
            key={link.href}
            href={link.href}
            onClick={onClose}
            className="rounded-xl px-3 py-2.5 text-base font-medium text-stone-700 transition hover:bg-amber-50 hover:text-amber-700"
          >
            {link.label}
          </a>
        ))}

        <a
          href="#contato"
          onClick={onClose}
          className="mt-3 rounded-full bg-amber-600 py-3 text-center text-sm font-semibold text-white transition hover:bg-amber-700"
        >
          Quero Adotar
        </a>
      </nav>
    </div>
  );
}
