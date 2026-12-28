
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { Link } from "../../../../i18n/navigation";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import "./WebApplicationPage.css";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("WebApplicationPage");

  return {
    title: t("metaTitle"),
    description: t("metaDescription"),
  };
}

export default async function WebApplicationPage() {
  const t = await getTranslations("WebApplicationPage");

  const features = [
    { key: "custom", icon: "⚙️", number: "01" },
    { key: "database", icon: "🗄️", number: "02" },
    { key: "authentication", icon: "🔐", number: "03" },
    { key: "api", icon: "🔗", number: "04" },
    { key: "responsive", icon: "📱", number: "05" },
    { key: "scalable", icon: "📈", number: "06" },
  ] as const;

  const process = [
    "discovery",
    "architecture",
    "design",
    "development",
    "testing",
    "deployment",
  ] as const;

  const applicationTypes = t.raw("types.items") as {
    icon: string;
    title: string;
    description: string;
  }[];

  const technologies = t.raw("technology.items") as string[];

  return (
    <>
      <Navbar />

      <main className="wa-page">
        {/* Hero */}
        <section className="wa-hero">
          <div className="wa-container wa-hero-grid">
            <div className="wa-hero-content">
              <span className="wa-eyebrow">{t("hero.eyebrow")}</span>

              <h1>
                {t("hero.title")}{" "}
                <span>{t("hero.highlight")}</span>
              </h1>

              <p>{t("hero.description")}</p>

              <div className="wa-hero-actions">
                <Link href="/contact" className="wa-btn wa-btn-primary">
                  {t("hero.button")} <span>↗</span>
                </Link>
                <a href="#wa-features" className="wa-btn wa-btn-outline">
                  {t("hero.explore")}
                </a>
              </div>

              <div className="wa-hero-points">
                <span>✓ {t("hero.pointOne")}</span>
                <span>✓ {t("hero.pointTwo")}</span>
                <span>✓ {t("hero.pointThree")}</span>
              </div>
            </div>

            {/* Illustrative application preview */}
            <div className="wa-hero-visual">
              <div className="wa-browser">
                <div className="wa-browser-top">
                  <div className="wa-browser-dots">
                    <i />
                    <i />
                    <i />
                  </div>
                  <span>kodix-app.com/dashboard</span>
                </div>

                <div className="wa-dashboard">
                  <aside className="wa-dashboard-sidebar">
                    <div className="wa-dashboard-logo">K</div>
                    <span className="active">▦</span>
                    <span>◫</span>
                    <span>▤</span>
                    <span>⚙</span>
                  </aside>

                  <div className="wa-dashboard-main">
                    <div className="wa-dashboard-heading">
                      <div>
                        <small>{t("preview.eyebrow")}</small>
                        <h3>{t("preview.title")}</h3>
                      </div>
                      <span className="wa-dashboard-avatar">K</span>
                    </div>

                    <p className="wa-dashboard-description">
                      {t("preview.description")}
                    </p>

                    <div className="wa-stat-grid">
                      <div className="wa-stat-card">
                        <small>{t("preview.cardOne")}</small>
                        <strong>1,248</strong>
                        <span>↗ 12.8%</span>
                      </div>
                      <div className="wa-stat-card">
                        <small>{t("preview.cardTwo")}</small>
                        <strong>856</strong>
                        <span>↗ 8.4%</span>
                      </div>
                    </div>

                    <div className="wa-dashboard-panel">
                      <div className="wa-panel-heading">
                        <strong>{t("preview.panelTitle")}</strong>
                        <span>•••</span>
                      </div>
                      <div className="wa-chart">
                        {[35, 55, 42, 75, 50, 88, 66, 96, 72, 84, 60, 100].map(
                          (height, index) => (
                            <i key={index} style={{ height: `${height}%` }} />
                          )
                        )}
                      </div>
                    </div>

                    <div className="wa-dashboard-footer">
                      <span>● {t("preview.status")}</span>
                      <span>{t("preview.note")}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="wa-floating-card">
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
        <section className="wa-intro">
          <div className="wa-container wa-intro-grid">
            <div>
              <span className="wa-eyebrow">{t("intro.eyebrow")}</span>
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

        {/* Features */}
        <section className="wa-features" id="wa-features">
          <div className="wa-container">
            <div className="wa-section-heading">
              <span className="wa-eyebrow">{t("features.eyebrow")}</span>
              <h2>
                {t("features.title")} <span>{t("features.highlight")}</span>
              </h2>
              <p>{t("features.description")}</p>
            </div>

            <div className="wa-feature-grid">
              {features.map((feature) => (
                <article className="wa-feature-card" key={feature.key}>
                  <div className="wa-feature-top">
                    <span>{feature.number}</span>
                    <span className="wa-feature-icon">{feature.icon}</span>
                  </div>
                  <h3>{t(`features.items.${feature.key}.title`)}</h3>
                  <p>{t(`features.items.${feature.key}.description`)}</p>
                  <span className="wa-feature-line" />
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Application types */}
        <section className="wa-types">
          <div className="wa-container">
            <div className="wa-section-heading">
              <span className="wa-eyebrow">{t("types.eyebrow")}</span>
              <h2>
                {t("types.title")} <span>{t("types.highlight")}</span>
              </h2>
              <p>{t("types.description")}</p>
            </div>

            <div className="wa-types-grid">
              {applicationTypes.map((item, index) => (
                <article className="wa-type-card" key={item.title}>
                  <span className="wa-type-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="wa-type-icon">{item.icon}</span>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Technology */}
        <section className="wa-technology">
          <div className="wa-container wa-tech-grid">
            <div>
              <span className="wa-eyebrow">{t("technology.eyebrow")}</span>
              <h2>
                {t("technology.title")} <span>{t("technology.highlight")}</span>
              </h2>
              <p>{t("technology.description")}</p>
              <Link href="/contact" className="wa-text-link">
                {t("technology.button")} ↗
              </Link>
            </div>

            <div className="wa-tech-list">
              {technologies.map((technology) => (
                <span key={technology}>{technology}</span>
              ))}
            </div>
          </div>
        </section>

        {/* Development process */}
        <section className="wa-process">
          <div className="wa-container">
            <div className="wa-section-heading">
              <span className="wa-eyebrow">{t("process.eyebrow")}</span>
              <h2>
                {t("process.title")} <span>{t("process.highlight")}</span>
              </h2>
              <p>{t("process.description")}</p>
            </div>

            <div className="wa-process-grid">
              {process.map((step, index) => (
                <article className="wa-process-card" key={step}>
                  <span className="wa-process-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div className="wa-process-marker" />
                  <h3>{t(`process.steps.${step}.title`)}</h3>
                  <p>{t(`process.steps.${step}.description`)}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="wa-cta">
          <div className="wa-container wa-cta-content">
            <span className="wa-eyebrow">{t("cta.eyebrow")}</span>
            <h2>
              {t("cta.title")} <span>{t("cta.highlight")}</span>
            </h2>
            <p>{t("cta.description")}</p>
            <Link href="/contact" className="wa-btn wa-btn-primary">
              {t("cta.button")} <span>↗</span>
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
