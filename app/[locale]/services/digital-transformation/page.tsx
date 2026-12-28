
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { Link } from "../../../../i18n/navigation";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import "./DigitalTransformationPage.css";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("DigitalTransformationPage");

  return {
    title: t("metaTitle"),
    description: t("metaDescription"),
  };
}

export default async function DigitalTransformationPage() {
  const t = await getTranslations("DigitalTransformationPage");

  const features = [
    { key: "process", icon: "⚙️", number: "01" },
    { key: "platforms", icon: "💻", number: "02" },
    { key: "integration", icon: "🔗", number: "03" },
    { key: "cloud", icon: "☁️", number: "04" },
    { key: "data", icon: "📊", number: "05" },
    { key: "security", icon: "🔐", number: "06" },
  ] as const;

  const process = [
    "assessment",
    "strategy",
    "planning",
    "implementation",
    "adoption",
    "improvement",
  ] as const;

  const solutions = t.raw("solutions.items") as {
    icon: string;
    title: string;
    description: string;
  }[];

  const technologies = t.raw("technology.items") as string[];

  return (
    <>
      <Navbar />

      <main className="dt-page">
        {/* Hero */}
        <section className="dt-hero">
          <div className="dt-container dt-hero-grid">
            <div className="dt-hero-content">
              <span className="dt-eyebrow">{t("hero.eyebrow")}</span>

              <h1>
                {t("hero.title")} <span>{t("hero.highlight")}</span>
              </h1>

              <p>{t("hero.description")}</p>

              <div className="dt-hero-actions">
                <Link href="/contact" className="dt-btn dt-btn-primary">
                  {t("hero.button")} <span>↗</span>
                </Link>
                <a href="#dt-solutions" className="dt-btn dt-btn-outline">
                  {t("hero.explore")}
                </a>
              </div>

              <div className="dt-hero-points">
                <span>✓ {t("hero.pointOne")}</span>
                <span>✓ {t("hero.pointTwo")}</span>
                <span>✓ {t("hero.pointThree")}</span>
              </div>
            </div>

            {/* Illustrative digital transformation dashboard */}
            <div className="dt-hero-visual">
              <div className="dt-dashboard">
                <div className="dt-dashboard-header">
                  <div className="dt-window-dots">
                    <i />
                    <i />
                    <i />
                  </div>
                  <span>{t("preview.windowTitle")}</span>
                </div>

                <div className="dt-dashboard-content">
                  <div className="dt-dashboard-heading">
                    <div>
                      <small>{t("preview.eyebrow")}</small>
                      <h3>{t("preview.title")}</h3>
                    </div>
                    <span className="dt-dashboard-icon">✳</span>
                  </div>

                  <div className="dt-metric-grid">
                    <div className="dt-metric-card">
                      <small>{t("preview.metricOne")}</small>
                      <strong>08</strong>
                      <span>{t("preview.metricOneNote")}</span>
                    </div>
                    <div className="dt-metric-card">
                      <small>{t("preview.metricTwo")}</small>
                      <strong>24/7</strong>
                      <span>{t("preview.metricTwoNote")}</span>
                    </div>
                  </div>

                  <div className="dt-system-panel">
                    <div className="dt-panel-heading">
                      <strong>{t("preview.panelTitle")}</strong>
                      <span>{t("preview.panelLabel")}</span>
                    </div>

                    <div className="dt-system-row">
                      <span className="dt-system-icon">🌐</span>
                      <div>
                        <strong>{t("preview.systemOne")}</strong>
                        <small>{t("preview.systemOneDesc")}</small>
                      </div>
                      <span className="dt-system-status">{t("preview.connected")}</span>
                    </div>

                    <div className="dt-system-row">
                      <span className="dt-system-icon">📊</span>
                      <div>
                        <strong>{t("preview.systemTwo")}</strong>
                        <small>{t("preview.systemTwoDesc")}</small>
                      </div>
                      <span className="dt-system-status">{t("preview.connected")}</span>
                    </div>

                    <div className="dt-system-row">
                      <span className="dt-system-icon">⚙️</span>
                      <div>
                        <strong>{t("preview.systemThree")}</strong>
                        <small>{t("preview.systemThreeDesc")}</small>
                      </div>
                      <span className="dt-system-status">{t("preview.active")}</span>
                    </div>
                  </div>

                  <div className="dt-dashboard-footer">
                    <span>● {t("preview.footerStatus")}</span>
                    <span>{t("preview.footerNote")}</span>
                  </div>
                </div>
              </div>

              <div className="dt-floating-card">
                <span>⚡</span>
                <div>
                  <strong>{t("preview.floatingTitle")}</strong>
                  <small>{t("preview.floatingDescription")}</small>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Introduction */}
        <section className="dt-intro">
          <div className="dt-container dt-intro-grid">
            <div>
              <span className="dt-eyebrow">{t("intro.eyebrow")}</span>
              <h2>
                {t("intro.title")} <span>{t("intro.highlight")}</span>
              </h2>
            </div>

            <div>
              <p>{t("intro.description")}</p>
              <p>{t("intro.descriptionTwo")}</p>
            </div>
          </div>
        </section>

        {/* Capabilities */}
        <section className="dt-features" id="dt-solutions">
          <div className="dt-container">
            <div className="dt-section-heading">
              <span className="dt-eyebrow">{t("features.eyebrow")}</span>
              <h2>
                {t("features.title")} <span>{t("features.highlight")}</span>
              </h2>
              <p>{t("features.description")}</p>
            </div>

            <div className="dt-feature-grid">
              {features.map((feature) => (
                <article className="dt-feature-card" key={feature.key}>
                  <div className="dt-feature-top">
                    <span>{feature.number}</span>
                    <span className="dt-feature-icon">{feature.icon}</span>
                  </div>

                  <h3>{t(`features.items.${feature.key}.title`)}</h3>
                  <p>{t(`features.items.${feature.key}.description`)}</p>
                  <span className="dt-feature-line" />
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Solutions */}
        <section className="dt-solutions">
          <div className="dt-container">
            <div className="dt-section-heading">
              <span className="dt-eyebrow">{t("solutions.eyebrow")}</span>
              <h2>
                {t("solutions.title")} <span>{t("solutions.highlight")}</span>
              </h2>
              <p>{t("solutions.description")}</p>
            </div>

            <div className="dt-solution-grid">
              {solutions.map((item, index) => (
                <article className="dt-solution-card" key={item.title}>
                  <span className="dt-solution-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="dt-solution-icon">{item.icon}</span>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Transformation journey */}
        <section className="dt-journey">
          <div className="dt-container dt-journey-grid">
            <div className="dt-journey-content">
              <span className="dt-eyebrow">{t("journey.eyebrow")}</span>
              <h2>
                {t("journey.title")} <span>{t("journey.highlight")}</span>
              </h2>
              <p>{t("journey.description")}</p>

              <ul>
                {(t.raw("journey.items") as string[]).map((item) => (
                  <li key={item}>
                    <span>✓</span>
                    {item}
                  </li>
                ))}
              </ul>

              <Link href="/contact" className="dt-btn dt-btn-primary">
                {t("journey.button")} <span>↗</span>
              </Link>
            </div>

            <div className="dt-journey-visual">
              <div className="dt-journey-center">
                <span>✳</span>
                <h3>{t("journey.visualTitle")}</h3>
                <p>{t("journey.visualDescription")}</p>
              </div>

              <div className="dt-journey-float dt-journey-one">
                <span>💻</span>
                <div>
                  <strong>{t("journey.visualOne")}</strong>
                  <small>{t("journey.visualOneDesc")}</small>
                </div>
              </div>

              <div className="dt-journey-float dt-journey-two">
                <span>🔗</span>
                <div>
                  <strong>{t("journey.visualTwo")}</strong>
                  <small>{t("journey.visualTwoDesc")}</small>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Technology */}
        <section className="dt-technology">
          <div className="dt-container dt-tech-grid">
            <div>
              <span className="dt-eyebrow">{t("technology.eyebrow")}</span>
              <h2>
                {t("technology.title")} <span>{t("technology.highlight")}</span>
              </h2>
              <p>{t("technology.description")}</p>
              <Link href="/contact" className="dt-text-link">
                {t("technology.button")} ↗
              </Link>
            </div>

            <div className="dt-tech-list">
              {technologies.map((technology) => (
                <span key={technology}>{technology}</span>
              ))}
            </div>
          </div>
        </section>

        {/* Process */}
        <section className="dt-process">
          <div className="dt-container">
            <div className="dt-section-heading">
              <span className="dt-eyebrow">{t("process.eyebrow")}</span>
              <h2>
                {t("process.title")} <span>{t("process.highlight")}</span>
              </h2>
              <p>{t("process.description")}</p>
            </div>

            <div className="dt-process-grid">
              {process.map((step, index) => (
                <article className="dt-process-card" key={step}>
                  <span className="dt-process-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div className="dt-process-marker" />
                  <h3>{t(`process.steps.${step}.title`)}</h3>
                  <p>{t(`process.steps.${step}.description`)}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="dt-cta">
          <div className="dt-container dt-cta-content">
            <span className="dt-eyebrow">{t("cta.eyebrow")}</span>
            <h2>
              {t("cta.title")} <span>{t("cta.highlight")}</span>
            </h2>
            <p>{t("cta.description")}</p>
            <Link href="/contact" className="dt-btn dt-btn-primary">
              {t("cta.button")} <span>↗</span>
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
