"use client";

import Image from "next/image";
import Link from "next/link";
import { MobileNavbar, type NavItem } from "./MobileNavbar";

const navItems: NavItem[] = [
  { label: "About Me", href: "/" },
  { label: "Journal", href: "/journal" },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 shadow-md bg-white text-gray-800">
      <nav
        aria-label="Main navigation"
        className="relative mx-auto flex h-24 max-w-3xl items-center justify-between px-4 sm:px-6 lg:px-8"
      >
        <Link
          href="/"
          aria-label="Home"
          className="relative h-10 w-36 shrink-0 overflow-hidden"
        >
          <Image
            src="/images/logo-03.png"
            alt=""
            fill
            sizes="130px"
            className="object-cover opacity-80"
          />
        </Link>

        <div className="ml-auto hidden items-center gap-6 text-sm font-medium md:flex lg:gap-8">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="whitespace-nowrap transition-colors hover:text-gray-500"
            >
              {item.label}
            </Link>
          ))}
        </div>

        <MobileNavbar items={navItems} />
      </nav>
    </header>
  );
}
