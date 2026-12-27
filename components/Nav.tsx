"use client";

import { useState } from "react";
import { site } from "@/lib/data";

const links = [
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
  { href: site.resume, label: "Resume" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-3 top-3 z-40 mx-auto max-w-5xl rounded-[2rem] bg-sail sm:inset-x-6">
      <nav aria-label="Main" className="px-6">
        <div className="flex h-14 items-center justify-between">
          <a href="#main" className="sign-type text-lg">
            Abishkar Rai
          </a>
          <ul className="hidden gap-8 md:flex">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="font-semibold decoration-waratah decoration-4 underline-offset-8 hover:underline"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <button
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="-mr-3 px-3 py-3 font-bold md:hidden"
            onClick={() => setOpen(!open)}
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
        <ul id="mobile-menu" hidden={!open} className="pb-4 md:hidden">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={() => setOpen(false)}
                className="block py-3 text-lg font-semibold"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
