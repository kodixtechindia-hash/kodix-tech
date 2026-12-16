
import { getRequestConfig } from "next-intl/server";
import { hasLocale } from "next-intl";
import { notFound } from "next/navigation";
import * as rootParams from "next/root-params";

import { routing } from "./routing";

export default getRequestConfig(async ({ locale }) => {
  if (!locale) {
    const requestedLocale = await rootParams.locale();

    if (hasLocale(routing.locales, requestedLocale)) {
      locale = requestedLocale;
    } else {
      notFound();
    }
  }

  const messages = {
    en: (await import("../messages/en.json")).default,
    ta: (await import("../messages/ta.json")).default
  };

  return {
    locale,
    messages: messages[locale as "en" | "ta"]
  };
});
