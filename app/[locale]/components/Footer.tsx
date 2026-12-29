
"use client";

import Image from "next/image";
import { Link } from "../../../i18n/navigation";
import { useTranslations } from "next-intl";
import "./Footer.css";

export default function Footer() {
  const t = useTranslations();

  return (
    <footer className="site-footer">
      <div className="container footer-main">

        {/* Brand */}
        <div className="footer-brand">
          <Link href="/" className="brand footer-logo">
            <Image
              src="/images/kodix-logo1.png"
              alt="KODIX Technologies"
              width={190}
              height={65}
              priority
              className="kodix-logo"
            />
          </Link>

          <p>
            {t("footer.motto")}
            <br />
            {t("footer.description")}
          </p>
        </div>

        {/* Explore */}
        <div className="footer-column">
          <h4>{t("footer.explore")}</h4>

          <Link href="/#about">{t("footer.about")}</Link>
          <Link href="/#services">{t("footer.services")}</Link>
          <Link href="/#technology">{t("footer.technology")}</Link>
          <Link href="/#process">{t("footer.process")}</Link>
        </div>

        {/* Services */}
        <div className="footer-column">
          <h4>{t("footer.serviceTitle")}</h4>

          <Link href="/#services">
            {t("footer.webDevelopment")}
          </Link>

          <Link href="/#services">
            {t("footer.webApplications")}
          </Link>

          <Link href="/ecommerce">
            {t("footer.ecommerce")}
          </Link>

          <Link href="/ai-chatbot">
            {t("footer.aiSolutions")}
          </Link>

          <Link href="/hotel-booking">
            {t("footer.hotelBooking")}
          </Link>

          <Link href="/chatbot">
            {t("footer.chatbot")}
          </Link>
        </div>

        {/* Contact */}
        <div className="footer-column">
          <h4>{t("footer.contact")}</h4>

          <a href="mailto:hello@kodix.co.in">
            hello@kodix.co.in
          </a>

          <Link href="/contact">
            {t("footer.startProject")} ↗
          </Link>
        </div>

      </div>

      {/* Footer Bottom */}
      <div className="container footer-bottom">
        <p>
          © {new Date().getFullYear()} KODIX Technologies.{" "}
          {t("footer.copyright")}
        </p>

        <p>{t("footer.motto")}</p>
      </div>
    </footer>
  );
}
