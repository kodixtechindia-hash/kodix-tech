
"use client";

import { useState } from "react";
import Link from "next/link";
import "./Navbar.css";
import Image from "next/image";

const navItems = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Services", href: "#services" },
  { name: "Technology", href: "#technology" },
  { name: "Process", href: "#process" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="kodix-header">
      <div className="kodix-navbar-container">

        {/* LOGO */}
<Link
  href="/"
  className="kodix-brand"
  onClick={closeMenu}
  aria-label="KODIX Technologies Home"
>
  <Image
    src="/images/kodix-logo.png"
    alt="KODIX Technologies"
    width={190}
    height={65}
    priority
    className="kodix-logo"
  />
</Link>

        {/* DESKTOP NAVIGATION */}
        <nav id="kodix-navigation"
          className={`kodix-nav ${menuOpen ? "kodix-nav-open" : ""}`}
          aria-label="Main navigation"
        >
          {navItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className={`kodix-nav-link ${
                item.name === "Home" ? "kodix-active" : ""
              }`}
              onClick={closeMenu}
            >
              {item.name}
            </Link>
          ))}

          {/* MOBILE CONTACT BUTTON */}
          <Link
            href="#contact"
            className="kodix-mobile-cta"
            onClick={closeMenu}
          >
            Let's Talk <span>↗</span>
          </Link>
        </nav>

        {/* DESKTOP CTA */}
        <Link href="#contact" className="kodix-desktop-cta">
          Let's Talk <span>↗</span>
        </Link>

        {/* MOBILE HAMBURGER */}
        <button
          type="button"
          className={`kodix-menu-toggle ${
            menuOpen ? "kodix-menu-active" : ""
          }`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="kodix-navigation"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

      </div>
    </header>
  );
}
