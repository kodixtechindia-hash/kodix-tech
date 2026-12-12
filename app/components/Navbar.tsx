
"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import "./Navbar.css";

const navItems = [
  { name: "Home", href: "/#home", section: "home" },
  { name: "About", href: "/#about", section: "about" },
  { name: "Services", href: "/#services", section: "services" },
  { name: "E-Commerce", href: "/ecommerce", section: "ecommerce" },
  { name: "Technology", href: "/#technology", section: "technology" },
  { name: "Process", href: "/#process", section: "process" },
  { name: "Contact", href: "/#contact", section: "contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  const closeMenu = () => setMenuOpen(false);

  // On the homepage, use section anchors.
  // On other pages, navigate back to the homepage section.
  const getHref = (href: string) => {
    if (href.startsWith("/#") && pathname === "/") {
      return href.replace("/", "");
    }

    return href;
  };

  const isActive = (item: (typeof navItems)[number]) => {
    if (item.section === "ecommerce") {
      return pathname === "/ecommerce";
    }

    if (item.section === "home") {
      return pathname === "/";
    }

    return false;
  };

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

        {/* NAVIGATION */}
        <nav
          id="kodix-navigation"
          className={`kodix-nav ${menuOpen ? "kodix-nav-open" : ""}`}
          aria-label="Main navigation"
        >
          {navItems.map((item) => (
            <Link
              key={item.name}
              href={getHref(item.href)}
              className={`kodix-nav-link ${
                isActive(item) ? "kodix-active" : ""
              }`}
              onClick={closeMenu}
              aria-current={isActive(item) ? "page" : undefined}
            >
              {item.name}
            </Link>
          ))}

          {/* MOBILE CTA */}
          <Link
            href={getHref("/#contact")}
            className="kodix-mobile-cta"
            onClick={closeMenu}
          >
            Book a Free Demo <span>↗</span>
          </Link>
        </nav>

        {/* DESKTOP CTA */}
        <Link
          href={getHref("/#contact")}
          className="kodix-desktop-cta"
        >
          Book a Free Demo <span>↗</span>
        </Link>

        {/* MOBILE MENU BUTTON */}
        <button
          type="button"
          className={`kodix-menu-toggle ${
            menuOpen ? "kodix-menu-active" : ""
          }`}
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="kodix-navigation"
        >
          <span />
          <span />
          <span />
        </button>

      </div>
    </header>
  );
}
