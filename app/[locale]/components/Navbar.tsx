
"use client";

import { useState } from "react";
import Image from "next/image";
import "./Navbar.css";

import { useTranslations } from "next-intl";
import { Link, usePathname } from "../../../i18n/navigation";
import LanguageSwitcher from "./LanguageSwitcher";

const navItems = [
  { key: "home", href: "/#home", section: "home" },
  { key: "about", href: "/#about", section: "about" },
  { key: "services", href: "/#services", section: "services" },
  { key: "ecommerce", href: "/ecommerce", section: "ecommerce" },
  { key: "Products", href: "/products", section: "Products" },
  // { key: "process", href: "/#process", section: "process" },
  { key: "contact", href: "/contact", section: "contact" },
] as const;

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const t = useTranslations("Navbar");
  const pathname = usePathname();

  const closeMenu = () => setMenuOpen(false);

const isActive = (item: (typeof navItems)[number]) => {
  if (item.section === "home") {
    return pathname === "/";
  }

  if (item.section === "products") {
    return pathname === "/products";
  }

  if (item.section === "ecommerce") {
    return pathname === "/ecommerce";
  }

  return pathname === item.href;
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
              key={item.key}
              href={item.href}
              className={`kodix-nav-link ${
                isActive(item) ? "kodix-active" : ""
              }`}
              onClick={closeMenu}
              aria-current={(item) ? "page" : undefined}
            >
              {t(item.key)}
            </Link>
          ))}

          {/* MOBILE LANGUAGE SWITCHER */}
          <LanguageSwitcher />

          {/* MOBILE CTA */}
          <Link
            href="/contact"
            className="kodix-mobile-cta"
            onClick={closeMenu}
          >
            {t("cta")} <span>↗</span>
          </Link>
        </nav>

        {/* DESKTOP LANGUAGE SWITCHER */}
        <div className="kodix-language-desktop">
          <LanguageSwitcher />
        </div>

        {/* DESKTOP CTA */}
        <Link href="/contact" className="kodix-desktop-cta">
          {t("cta")} <span>↗</span>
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
