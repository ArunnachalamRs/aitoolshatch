
"use client";

import Image from "next/image";
import Link from "next/link";
import { LayoutGrid, Mail } from "lucide-react";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#eee9f6] bg-white/95 backdrop-blur-md">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex h-[68px] w-full max-w-[1600px] items-center justify-between gap-3 px-4 sm:h-[76px] sm:px-8 lg:px-12"
      >
        {/* LEFT: LOGO */}
        <Link
          href="/"
          aria-label="AIToolsHatch - AI Tools Directory Home"
          className="flex min-w-0 shrink items-center"
        >
          <Image
            src="/aitoolshatch-logo.png"
            alt="AIToolsHatch AI Tools Directory"
            width={240}
            height={75}
            priority
            sizes="(max-width: 640px) 165px, 240px"
            className="h-auto w-[155px] object-contain sm:w-[200px] lg:w-[240px]"
          />
        </Link>

        {/* CENTER: DASHBOARD - DESKTOP */}
        <Link
          href="/#dashboard"
          className="hidden h-full shrink-0 flex-col items-center justify-center gap-2 text-[#211833] transition-colors hover:text-violet-700 sm:flex"
        >
          <span className="flex items-center gap-2 text-sm font-bold lg:text-base">
            <LayoutGrid
              size={20}
              strokeWidth={2.3}
              className="text-violet-600"
              aria-hidden="true"
            />
            Dashboard
          </span>

          <span className="h-[3px] w-full rounded-full bg-gradient-to-r from-violet-500 to-purple-700" />
        </Link>

        {/* RIGHT: CONTACT */}
        <Link
          href="/#contact"
          aria-label="Contact AIToolsHatch"
          className="flex shrink-0 items-center gap-1.5 rounded-lg px-2 py-2 text-sm font-medium text-[#211833] transition-colors hover:bg-violet-50 hover:text-violet-700 sm:gap-2 sm:px-4 sm:text-base"
        >
          <Mail
            size={19}
            strokeWidth={1.9}
            aria-hidden="true"
          />
          <span>Contact</span>
        </Link>
      </nav>
    </header>
  );
}
