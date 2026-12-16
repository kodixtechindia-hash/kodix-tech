
"use client";

import { useLocale } from "next-intl";
import { usePathname, useRouter } from "../../../i18n/navigation";

export default function LanguageSwitcher() {
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();

  const changeLanguage = (nextLocale: "en" | "ta") => {
    if (nextLocale === locale) return;

    router.replace(pathname, { locale: nextLocale });
  };

  return (
    <div className="language-switcher">
      <button
        type="button"
        onClick={() => changeLanguage("en")}
        className={locale === "en" ? "language-active" : ""}
        aria-label="Switch to English"
        aria-pressed={locale === "en"}
      >
        EN
      </button>

      <span>|</span>

      <button
        type="button"
        onClick={() => changeLanguage("ta")}
        className={locale === "ta" ? "language-active" : ""}
        aria-label="தமிழுக்கு மாற்றவும்"
        aria-pressed={locale === "ta"}
      >
        தமிழ்
      </button>
    </div>
  );
}
