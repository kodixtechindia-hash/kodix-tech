
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { Link } from "../../../i18n/navigation";
import Navbar from "../components/Navbar";
import "./HotelBookingPage.css";

type Feature = {
  number: string;
  icon: string;
  title: string;
  description: string;
};

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("HotelBookingPage");

  return {
    title: t("metaTitle"),
    description: t("metaDescription"),
  };
}

export default async function HotelBookingPage() {
  const t = await getTranslations("HotelBookingPage");

  const features: Feature[] = [
    {
      number: "01",
      icon: "🛏️",
      title: t("features.rooms.title"),
      description: t("features.rooms.description"),
    },
    {
      number: "02",
      icon: "📅",
      title: t("features.bookings.title"),
      description: t("features.bookings.description"),
    },
    {
      number: "03",
      icon: "💳",
      title: t("features.payments.title"),
      description: t("features.payments.description"),
    },
    {
      number: "04",
      icon: "👥",
      title: t("features.guests.title"),
      description: t("features.guests.description"),
    },
    {
      number: "05",
      icon: "📊",
      title: t("features.dashboard.title"),
      description: t("features.dashboard.description"),
    },
    {
      number: "06",
      icon: "📈",
      title: t("features.reports.title"),
      description: t("features.reports.description"),
    },
  ];

  const steps = [
    {
      number: "01",
      title: t("steps.one.title"),
      description: t("steps.one.description"),
    },
    {
      number: "02",
      title: t("steps.two.title"),
      description: t("steps.two.description"),
    },
    {
      number: "03",
      title: t("steps.three.title"),
      description: t("steps.three.description"),
    },
    {
      number: "04",
      title: t("steps.four.title"),
      description: t("steps.four.description"),
    },
  ];

  const industries = t.raw("industries.items") as string[];

  return (
    <>
      <Navbar />

      <main className="hotel-page">

        {/* HERO SECTION */}
        <section className="hotel-hero">
          <div className="hotel-container hotel-hero-grid">

            <div className="hotel-hero-content">
              <span className="hotel-eyebrow">
                <span className="hotel-eyebrow-dot" />
                {t("hero.eyebrow")}
              </span>

              <h1>
                {t("hero.title")}{" "}
                <span>{t("hero.highlight")}</span>
              </h1>

              <p className="hotel-hero-description">
                {t("hero.description")}
              </p>

              <div className="hotel-hero-actions">
                <Link href="/contact" className="hotel-btn hotel-btn-primary">
                  {t("bookFreeDemo")}
                  <span>↗</span>
                </Link>

                <a href="#hotel-features" className="hotel-btn hotel-btn-outline">
                  {t("hero.explore")}
                </a>
              </div>

              <div className="hotel-hero-points">
                <span>✓ {t("hero.pointOne")}</span>
                <span>✓ {t("hero.pointTwo")}</span>
                <span>✓ {t("hero.pointThree")}</span>
              </div>
            </div>

            {/* HOTEL BOOKING DASHBOARD PREVIEW */}
            <div className="hotel-dashboard-visual">
              <div className="hotel-dashboard-glow" />

              <div className="hotel-dashboard-window">
                <div className="hotel-dashboard-header">
                  <div className="hotel-dashboard-brand">
                    <span className="hotel-brand-icon">H</span>
                    <div>
                      <strong>{t("preview.brand")}</strong>
                      <small>{t("preview.subtitle")}</small>
                    </div>
                  </div>
                  <span className="hotel-dashboard-menu">•••</span>
                </div>

                <div className="hotel-dashboard-body">
                  <div className="hotel-dashboard-welcome">
                    <div>
                      <small>{t("preview.welcome")}</small>
                      <h3>{t("preview.dashboard")}</h3>
                    </div>
                    <span className="hotel-dashboard-date">Today</span>
                  </div>

                  <div className="hotel-stats-grid">
                    <div className="hotel-stat-card">
                      <span>🛏️</span>
                      <small>{t("preview.totalRooms")}</small>
                      <strong>48</strong>
                    </div>

                    <div className="hotel-stat-card">
                      <span>📅</span>
                      <small>{t("preview.bookings")}</small>
                      <strong>32</strong>
                    </div>

                    <div className="hotel-stat-card">
                      <span>👥</span>
                      <small>{t("preview.guests")}</small>
                      <strong>56</strong>
                    </div>

                    <div className="hotel-stat-card">
                      <span>✓</span>
                      <small>{t("preview.available")}</small>
                      <strong>16</strong>
                    </div>
                  </div>

                  <div className="hotel-booking-preview">
                    <div className="hotel-booking-preview-heading">
                      <strong>{t("preview.recentBookings")}</strong>
                      <span>{t("preview.viewAll")}</span>
                    </div>

                    <div className="hotel-booking-row">
                      <div className="hotel-guest-avatar">JD</div>
                      <div className="hotel-guest-info">
                        <strong>John David</strong>
                        <small>{t("preview.deluxeRoom")}</small>
                      </div>
                      <span className="hotel-status confirmed">
                        {t("preview.confirmed")}
                      </span>
                    </div>

                    <div className="hotel-booking-row">
                      <div className="hotel-guest-avatar">AS</div>
                      <div className="hotel-guest-info">
                        <strong>Alex Smith</strong>
                        <small>{t("preview.standardRoom")}</small>
                      </div>
                      <span className="hotel-status pending">
                        {t("preview.pending")}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="hotel-floating-card hotel-floating-top">
                <span>✓</span>
                {t("preview.bookingSuccess")}
              </div>

              <div className="hotel-floating-card hotel-floating-bottom">
                <span>↗</span>
                {t("preview.easyManagement")}
              </div>
            </div>

          </div>
        </section>

        {/* INTRO SECTION */}
        <section className="hotel-intro-section">
          <div className="hotel-container hotel-intro-grid">
            <div>
              <span className="hotel-section-eyebrow">
                {t("intro.eyebrow")}
              </span>

              <h2>
                {t("intro.title")}{" "}
                <span>{t("intro.highlight")}</span>
              </h2>
            </div>

            <p>{t("intro.description")}</p>
          </div>
        </section>

        {/* FEATURES SECTION */}
        <section className="hotel-features-section" id="hotel-features">
          <div className="hotel-container">

            <div className="hotel-section-heading">
              <span className="hotel-section-eyebrow">
                {t("features.eyebrow")}
              </span>

              <h2>
                {t("features.heading")}{" "}
                <span>{t("features.highlight")}</span>
              </h2>

              <p>{t("features.description")}</p>
            </div>

            <div className="hotel-features-grid">
              {features.map((feature) => (
                <article className="hotel-feature-card" key={feature.number}>
                  <div className="hotel-feature-top">
                    <span className="hotel-feature-icon">
                      {feature.icon}
                    </span>
                    <span className="hotel-feature-number">
                      {feature.number}
                    </span>
                  </div>

                  <h3>{feature.title}</h3>
                  <p>{feature.description}</p>

                  <span className="hotel-feature-arrow">↗</span>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* CUSTOMER AND ADMIN */}
        <section className="hotel-platform-section">
          <div className="hotel-container">
            <div className="hotel-section-heading">
              <span className="hotel-section-eyebrow">
                {t("platform.eyebrow")}
              </span>

              <h2>
                {t("platform.title")}{" "}
                <span>{t("platform.highlight")}</span>
              </h2>

              <p>{t("platform.description")}</p>
            </div>

            <div className="hotel-platform-grid">
              <article className="hotel-platform-card">
                <div className="hotel-platform-icon">🌐</div>
                <h3>{t("platform.customer.title")}</h3>
                <p>{t("platform.customer.description")}</p>

                <ul>
                  {(t.raw("platform.customer.items") as string[]).map(
                    (item, index) => (
                      <li key={index}>
                        <span>✓</span>
                        {item}
                      </li>
                    )
                  )}
                </ul>
              </article>

              <article className="hotel-platform-card hotel-platform-admin">
                <div className="hotel-platform-icon">📋</div>
                <h3>{t("platform.admin.title")}</h3>
                <p>{t("platform.admin.description")}</p>

                <ul>
                  {(t.raw("platform.admin.items") as string[]).map(
                    (item, index) => (
                      <li key={index}>
                        <span>✓</span>
                        {item}
                      </li>
                    )
                  )}
                </ul>
              </article>
            </div>
          </div>
        </section>

        {/* BUSINESS BENEFITS */}
        <section className="hotel-benefits-section">
          <div className="hotel-container hotel-benefits-grid">

            <div className="hotel-benefits-content">
              <span className="hotel-section-eyebrow">
                {t("benefits.eyebrow")}
              </span>

              <h2>
                {t("benefits.title")}{" "}
                <span>{t("benefits.highlight")}</span>
              </h2>

              <p>{t("benefits.description")}</p>

              <ul className="hotel-benefits-list">
                {(t.raw("benefits.items") as string[]).map((item, index) => (
                  <li key={index}>
                    <span>✓</span>
                    {item}
                  </li>
                ))}
              </ul>

              <Link href="/contact" className="hotel-btn hotel-btn-primary">
                {t("bookFreeDemo")} <span>↗</span>
              </Link>
            </div>

            <div className="hotel-benefits-visual">
              <div className="hotel-benefit-card">
                <span className="hotel-benefit-icon">🏨</span>
                <h3>{t("benefits.visualTitle")}</h3>
                <p>{t("benefits.visualDescription")}</p>

                <div className="hotel-benefit-stats">
                  <div>
                    <span>24/7</span>
                    <small>{t("benefits.statOne")}</small>
                  </div>
                  <div>
                    <span>100%</span>
                    <small>{t("benefits.statTwo")}</small>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* HOW IT WORKS */}
        <section className="hotel-steps-section">
          <div className="hotel-container">

            <div className="hotel-section-heading">
              <span className="hotel-section-eyebrow">
                {t("steps.eyebrow")}
              </span>

              <h2>
                {t("steps.heading")}{" "}
                <span>{t("steps.highlight")}</span>
              </h2>

              <p>{t("steps.description")}</p>
            </div>

            <div className="hotel-steps-grid">
              {steps.map((step) => (
                <article className="hotel-step-card" key={step.number}>
                  <span className="hotel-step-number">{step.number}</span>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* INDUSTRIES */}
        <section className="hotel-industries-section">
          <div className="hotel-container">

            <div className="hotel-section-heading">
              <span className="hotel-section-eyebrow">
                {t("industries.eyebrow")}
              </span>

              <h2>
                {t("industries.title")}{" "}
                <span>{t("industries.highlight")}</span>
              </h2>

              <p>{t("industries.description")}</p>
            </div>

            <div className="hotel-industries-list">
              {industries.map((industry, index) => (
                <div className="hotel-industry-item" key={industry}>
                  <span>0{index + 1}</span>
                  <h3>{industry}</h3>
                  <span className="hotel-industry-arrow">↗</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="hotel-cta-section">
          <div className="hotel-container">
            <div className="hotel-cta-content">
              <span className="hotel-section-eyebrow">
                {t("cta.eyebrow")}
              </span>

              <h2>
                {t("cta.title")}{" "}
                <span>{t("cta.highlight")}</span>
              </h2>

              <p>{t("cta.description")}</p>

              <div className="hotel-cta-actions">
                <Link href="/contact" className="hotel-btn hotel-btn-primary">
                  {t("bookFreeDemo")} <span>↗</span>
                </Link>

                <a
                  href="mailto:hello@kodix.co.in"
                  className="hotel-btn hotel-btn-outline"
                >
                  {t("cta.contact")}
                </a>
              </div>
            </div>
          </div>
        </section>

      </main>
    </>
  );
}
