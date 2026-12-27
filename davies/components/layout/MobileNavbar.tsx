"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useState } from "react";

export type NavItem = {
  href: string;
  label: string;
};

type MobileNavbarProps = {
  items: NavItem[];
};

export function MobileNavbar({ items }: MobileNavbarProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="md:hidden">
      <button
        type="button"
        aria-label={isOpen ? "Close menu" : "Open menu"}
        aria-expanded={isOpen}
        aria-controls="mobile-navigation"
        onClick={() => setIsOpen((open) => !open)}
        className="flex h-10 items-center justify-center gap-2 px-2 font-medium"
      >
        <span className="text-lg font-normal">
          {isOpen ? "Close" : "Menu"}
        </span>
        {isOpen ? (
          <X aria-hidden="true" size={24} strokeWidth={1.5} />
        ) : (
          <Menu aria-hidden="true" size={24} strokeWidth={1.5} />
        )}
      </button>

      {isOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="absolute inset-x-0 top-full border-t border-gray-200 bg-white px-6 py-4 shadow-md"
        >
          <ul className="mx-auto max-w-6xl">
            {items.map((item) => (
              <li key={item.href} className="border-b border-gray-100 last:border-0">
                <Link
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className="block py-3"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </div>
  );
}
