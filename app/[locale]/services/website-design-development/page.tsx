
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { Link } from "../../../../i18n/navigation";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import "./WebsiteDevelopmentPage.css";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("WebsiteDevelopmentPage");

  return {
    title: t("metaTitle"),
    description: t("metaDescription"),
  };
}

export default async function WebsiteDevelopmentPage() {
  const t = await getTranslations("WebsiteDevelopmentPage");

  const features = [
    { key: "responsive", icon: "📱", number: "01" },
    { key: "uiux", icon: "🎨", number: "02" },
    { key: "seo", icon: "🔍", number: "03" },
    { key: "performance", icon: "⚡", number: "04" },
    { key: "cms", icon: "📝", number: "05" },
    { key: "maintenance", icon: "🛠️", number: "06" },
  ] as const;

  const process = [
    "discovery",
    "planning",
    "design",
    "development",
    "testing",
    "launch",
  ] as const;

  return (
    <>
      <Navbar />

      <main className="wd-page">

        {/* Hero */}
        <section className="wd-hero">
          <div className="wd-container wd-hero-grid">

            <div className="wd-hero-content">
              <span className="wd-eyebrow">
                {t("hero.eyebrow")}
              </span>

              <h1>
                {t("hero.title")}
                <span>{t("hero.highlight")}</span>
              </h1>

              <p>{t("hero.description")}</p>

              <div className="wd-hero-actions">
                <Link href="/contact" className="wd-primary-btn">
                  {t("hero.button")} ↗
                </Link>

                <a href="#wd-features" className="wd-outline-btn">
                  {t("hero.explore")}
                </a>
              </div>

              <div className="wd-hero-points">
                <span>✓ {t("hero.pointOne")}</span>
                <span>✓ {t("hero.pointTwo")}</span>
                <span>✓ {t("hero.pointThree")}</span>
              </div>
            </div>

            {/* Website preview */}
            <div className="wd-hero-visual">
              <div className="wd-browser">
                <div className="wd-browser-top">
                  <div className="wd-browser-dots">
                    <span />
                    <span />
                    <span />
                  </div>
                  <div className="wd-browser-address">
                    www.yourbusiness.com
                  </div>
                </div>

                <div className="wd-website-preview">
                  <div className="wd-preview-nav">
                    <strong>YOUR BRAND</strong>
                    <span>☰</span>
                  </div>

                  <div className="wd-preview-hero">
                    <span>{t("preview.eyebrow")}</span>
                    <h3>{t("preview.title")}</h3>
                    <p>{t("preview.description")}</p>
                    <div className="wd-preview-button">
                      {t("preview.button")}
                    </div>
                  </div>

                  <div className="wd-preview-cards">
                    <div>
                      <span>◇</span>
                      <small>{t("preview.cardOne")}</small>
                    </div>
                    <div>
                      <span>⌘</span>
                      <small>{t("preview.cardTwo")}</small>
                    </div>
                    <div>
                      <span>◎</span>
                      <small>{t("preview.cardThree")}</small>
                    </div>
                  </div>
                </div>
              </div>

              <div className="wd-floating-card">
                <span>⚡</span>
                <div>
                  <strong>{t("preview.noteTitle")}</strong>
                  <small>{t("preview.noteDescription")}</small>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* Introduction */}
        <section className="wd-intro">
          <div className="wd-container wd-intro-content">
            <span className="wd-label">
              {t("intro.eyebrow")}
            </span>

            <h2>{t("intro.title")}</h2>

            <p>{t("intro.description")}</p>
          </div>
        </section>

        {/* Features */}
        <section className="wd-features" id="wd-features">
          <div className="wd-container">

            <div className="wd-section-heading">
              <span className="wd-label">
                {t("features.eyebrow")}
              </span>

              <h2>{t("features.title")}</h2>

              <p>{t("features.description")}</p>
            </div>

            <div className="wd-feature-grid">
              {features.map((feature) => (
                <article className="wd-feature-card" key={feature.key}>
                  <div className="wd-feature-top">
                    <span className="wd-feature-icon">
                      {feature.icon}
                    </span>

                    <span className="wd-feature-number">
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

        {/* Website types */}
        <section className="wd-types">
          <div className="wd-container">

            <div className="wd-section-heading">
              <span className="wd-label">
                {t("types.eyebrow")}
              </span>

              <h2>{t("types.title")}</h2>

              <p>{t("types.description")}</p>
            </div>

            <div className="wd-types-grid">
              {(t.raw("types.items") as {
                title: string;
                description: string;
                icon: string;
              }[]).map((item, index) => (
                <article className="wd-type-card" key={item.title}>
                  <span className="wd-type-number">
                    0{index + 1}
                  </span>

                  <span className="wd-type-icon">
                    {item.icon}
                  </span>

                  <h3>{item.title}</h3>

                  <p>{item.description}</p>
                </article>
              ))}
            </div>

          </div>
        </section>

        {/* Technologies */}
        <section className="wd-technologies">
          <div className="wd-container wd-tech-grid">

            <div>
              <span className="wd-label">
                {t("technology.eyebrow")}
              </span>

              <h2>{t("technology.title")}</h2>

              <p>{t("technology.description")}</p>
            </div>

            <div className="wd-tech-list">
              {(t.raw("technology.items") as string[]).map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>

          </div>
        </section>

        {/* Development process */}
        <section className="wd-process">
          <div className="wd-container">

            <div className="wd-section-heading">
              <span className="wd-label">
                {t("process.eyebrow")}
              </span>

              <h2>{t("process.title")}</h2>

              <p>{t("process.description")}</p>
            </div>

            <div className="wd-process-grid">
              {process.map((step, index) => (
                <article className="wd-process-card" key={step}>
                  <span>0{index + 1}</span>

                  <h3>{t(`process.steps.${step}.title`)}</h3>

                  <p>{t(`process.steps.${step}.description`)}</p>
                </article>
              ))}
            </div>

          </div>
        </section>

        {/* CTA */}
        <section className="wd-cta">
          <div className="wd-container">
            <span>{t("cta.eyebrow")}</span>

            <h2>{t("cta.title")}</h2>

            <p>{t("cta.description")}</p>

            <Link href="/contact" className="wd-primary-btn">
              {t("cta.button")} ↗
            </Link>
          </div>
        </section>

      </main>

      <Footer />
    </>
  );
}
