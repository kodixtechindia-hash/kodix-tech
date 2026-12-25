
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { Link } from "../../../../i18n/navigation";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import "./EcommerceSolutionsPage.css";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("EcommerceSolutionsPage");

  return {
    title: t("metaTitle"),
    description: t("metaDescription"),
  };
}

export default async function EcommerceSolutionsPage() {
  const t = await getTranslations("EcommerceSolutionsPage");

  const features = [
    { key: "responsive", icon: "📱", number: "01" },
    { key: "productManagement", icon: "📦", number: "02" },
    { key: "cart", icon: "🛒", number: "03" },
    { key: "payments", icon: "💳", number: "04" },
    { key: "admin", icon: "📊", number: "05" },
    { key: "security", icon: "🔒", number: "06" },
  ] as const;

  const process = [
    "discovery",
    "design",
    "development",
    "launch",
  ] as const;

  return (
    <>
      <Navbar />

      <main className="ecommerce-solutions-page">

        {/* Hero */}
        <section className="es-hero">
          <div className="es-container es-hero-grid">
            <div className="es-hero-content">
              <span className="es-eyebrow">
                {t("hero.eyebrow")}
              </span>

              <h1>
                {t("hero.title")}
                <span>{t("hero.highlight")}</span>
              </h1>

              <p>{t("hero.description")}</p>

              <div className="es-hero-actions">
                <Link href="/contact" className="es-primary-btn">
                  {t("hero.demoButton")} <span>↗</span>
                </Link>

                <a href="#es-features" className="es-outline-btn">
                  {t("hero.exploreButton")}
                </a>
              </div>

              <div className="es-hero-points">
                <span>✓ {t("hero.pointOne")}</span>
                <span>✓ {t("hero.pointTwo")}</span>
                <span>✓ {t("hero.pointThree")}</span>
              </div>
            </div>

            {/* E-Commerce visual preview */}
            <div className="es-hero-visual">
              <div className="es-store-preview">
                <div className="es-store-topbar">
                  <strong>KODIX STORE</strong>
                  <span>☰</span>
                </div>

                <div className="es-store-banner">
                  <span>{t("preview.eyebrow")}</span>
                  <h3>{t("preview.title")}</h3>
                  <p>{t("preview.description")}</p>
                  <span className="es-store-shop">
                    {t("preview.shopNow")} ↗
                  </span>
                </div>

                <div className="es-store-products">
                  <div className="es-product-placeholder">
                    <span>👕</span>
                    <small>{t("preview.productOne")}</small>
                  </div>

                  <div className="es-product-placeholder">
                    <span>👟</span>
                    <small>{t("preview.productTwo")}</small>
                  </div>

                  <div className="es-product-placeholder">
                    <span>👜</span>
                    <small>{t("preview.productThree")}</small>
                  </div>
                </div>

                <div className="es-store-footer">
                  {t("preview.storeFooter")}
                </div>
              </div>

              <div className="es-floating-note">
                <span>📈</span>
                <div>
                  <strong>{t("preview.noteTitle")}</strong>
                  <small>{t("preview.noteDescription")}</small>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Introduction */}
        <section className="es-intro">
          <div className="es-container es-intro-content">
            <span className="es-section-label">
              {t("intro.eyebrow")}
            </span>

            <h2>{t("intro.title")}</h2>

            <p>{t("intro.description")}</p>
          </div>
        </section>

        {/* Features */}
        <section className="es-features" id="es-features">
          <div className="es-container">
            <div className="es-section-heading">
              <span className="es-section-label">
                {t("features.eyebrow")}
              </span>

              <h2>{t("features.title")}</h2>

              <p>{t("features.description")}</p>
            </div>

            <div className="es-feature-grid">
              {features.map((feature) => (
                <article className="es-feature-card" key={feature.key}>
                  <div className="es-feature-top">
                    <span className="es-feature-icon">
                      {feature.icon}
                    </span>
                    <span className="es-feature-number">
                      {feature.number}
                    </span>
                  </div>

                  <h3>{t(`features.items.${feature.key}.title`)}</h3>

                  <p>
                    {t(`features.items.${feature.key}.description`)}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Customer website and admin panel */}
        <section className="es-platform">
          <div className="es-container es-platform-grid">
            <div className="es-platform-content">
              <span className="es-section-label">
                {t("platform.eyebrow")}
              </span>

              <h2>{t("platform.title")}</h2>

              <p>{t("platform.description")}</p>

              <div className="es-platform-list">
                <div>
                  <span>01</span>
                  <section>
                    <h3>{t("platform.customer.title")}</h3>
                    <p>{t("platform.customer.description")}</p>
                  </section>
                </div>

                <div>
                  <span>02</span>
                  <section>
                    <h3>{t("platform.admin.title")}</h3>
                    <p>{t("platform.admin.description")}</p>
                  </section>
                </div>
              </div>
            </div>

            <div className="es-platform-visual">
              <div className="es-dashboard-card">
                <div className="es-dashboard-header">
                  <strong>{t("platform.previewTitle")}</strong>
                  <span>● {t("platform.previewStatus")}</span>
                </div>

                <div className="es-dashboard-stats">
                  <div>
                    <small>{t("platform.statOne")}</small>
                    <strong>128</strong>
                  </div>
                  <div>
                    <small>{t("platform.statTwo")}</small>
                    <strong>86</strong>
                  </div>
                  <div>
                    <small>{t("platform.statThree")}</small>
                    <strong>42</strong>
                  </div>
                </div>

                <div className="es-dashboard-chart">
                  <span>{t("platform.chartTitle")}</span>
                  <div className="es-chart-bars">
                    {[35, 55, 42, 75, 58, 90, 68].map((height, i) => (
                      <div
                        key={i}
                        style={{ height: `${height}%` }}
                      />
                    ))}
                  </div>
                </div>

                <div className="es-dashboard-bottom">
                  <span>✓ {t("platform.previewPointOne")}</span>
                  <span>✓ {t("platform.previewPointTwo")}</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Development process */}
        <section className="es-process">
          <div className="es-container">
            <div className="es-section-heading">
              <span className="es-section-label">
                {t("process.eyebrow")}
              </span>

              <h2>{t("process.title")}</h2>

              <p>{t("process.description")}</p>
            </div>

            <div className="es-process-grid">
              {process.map((step, index) => (
                <article className="es-process-card" key={step}>
                  <span>0{index + 1}</span>
                  <h3>{t(`process.steps.${step}.title`)}</h3>
                  <p>{t(`process.steps.${step}.description`)}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Existing KODIX E-Commerce product */}
        <section className="es-product">
          <div className="es-container es-product-grid">
            <div>
              <span className="es-section-label">
                {t("product.eyebrow")}
              </span>

              <h2>{t("product.title")}</h2>

              <p>{t("product.description")}</p>

              <ul>
                {(t.raw("product.points") as string[]).map((point) => (
                  <li key={point}>
                    <span>✓</span>
                    {point}
                  </li>
                ))}
              </ul>

              <Link href="/ecommerce" className="es-primary-btn">
                {t("product.button")} <span>↗</span>
              </Link>
            </div>

            <div className="es-product-visual">
              <div className="es-product-icon">🛍️</div>
              <span>{t("product.visualEyebrow")}</span>
              <h3>{t("product.visualTitle")}</h3>
              <p>{t("product.visualDescription")}</p>

              <Link href="/ecommerce" className="es-text-link">
                {t("product.learnMore")} ↗
              </Link>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="es-cta">
          <div className="es-container">
            <span>{t("cta.eyebrow")}</span>

            <h2>{t("cta.title")}</h2>

            <p>{t("cta.description")}</p>

            <Link href="/contact" className="es-primary-btn">
              {t("cta.button")} ↗
            </Link>
          </div>
        </section>

      </main>

      <Footer />
    </>
  );
}
