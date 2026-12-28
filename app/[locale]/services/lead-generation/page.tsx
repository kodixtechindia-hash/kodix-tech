
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { Link } from "../../../../i18n/navigation";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import "./LeadGenerationPage.css";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("LeadGenerationPage");

  return {
    title: t("metaTitle"),
    description: t("metaDescription"),
  };
}

export default async function LeadGenerationPage() {
  const t = await getTranslations("LeadGenerationPage");

  const features = [
    { key: "landingPages", icon: "🌐", number: "01" },
    { key: "forms", icon: "📝", number: "02" },
    { key: "qualification", icon: "🎯", number: "03" },
    { key: "crm", icon: "📊", number: "04" },
    { key: "followUps", icon: "📩", number: "05" },
    { key: "analytics", icon: "📈", number: "06" },
  ] as const;

  const process = [
    "discovery",
    "strategy",
    "campaign",
    "capture",
    "nurturing",
    "optimization",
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

      <main className="lg-page">
        {/* Hero */}
        <section className="lg-hero">
          <div className="lg-container lg-hero-grid">
            <div className="lg-hero-content">
              <span className="lg-eyebrow">{t("hero.eyebrow")}</span>

              <h1>
                {t("hero.title")} <span>{t("hero.highlight")}</span>
              </h1>

              <p>{t("hero.description")}</p>

              <div className="lg-hero-actions">
                <Link href="/contact" className="lg-btn lg-btn-primary">
                  {t("hero.button")} <span>↗</span>
                </Link>

                <a href="#lg-solutions" className="lg-btn lg-btn-outline">
                  {t("hero.explore")}
                </a>
              </div>

              <div className="lg-hero-points">
                <span>✓ {t("hero.pointOne")}</span>
                <span>✓ {t("hero.pointTwo")}</span>
                <span>✓ {t("hero.pointThree")}</span>
              </div>
            </div>

            {/* Illustrative lead management preview */}
            <div className="lg-hero-visual">
              <div className="lg-dashboard">
                <div className="lg-dashboard-header">
                  <div className="lg-dashboard-dots">
                    <i />
                    <i />
                    <i />
                  </div>
                  <span>{t("preview.windowTitle")}</span>
                </div>

                <div className="lg-dashboard-content">
                  <div className="lg-dashboard-heading">
                    <div>
                      <small>{t("preview.eyebrow")}</small>
                      <h3>{t("preview.title")}</h3>
                    </div>
                    <span className="lg-dashboard-icon">↗</span>
                  </div>

                  <div className="lg-metric-grid">
                    <div className="lg-metric-card">
                      <small>{t("preview.metricOne")}</small>
                      <strong>248</strong>
                      <span>↗ 12.5%</span>
                    </div>
                    <div className="lg-metric-card">
                      <small>{t("preview.metricTwo")}</small>
                      <strong>86</strong>
                      <span>↗ 8.2%</span>
                    </div>
                  </div>

                  <div className="lg-lead-panel">
                    <div className="lg-panel-heading">
                      <strong>{t("preview.panelTitle")}</strong>
                      <span>{t("preview.panelLabel")}</span>
                    </div>

                    <div className="lg-lead-row">
                      <span className="lg-avatar">AK</span>
                      <div>
                        <strong>{t("preview.leadOne")}</strong>
                        <small>{t("preview.sourceOne")}</small>
                      </div>
                      <span className="lg-status lg-status-new">
                        {t("preview.new")}
                      </span>
                    </div>

                    <div className="lg-lead-row">
                      <span className="lg-avatar">RS</span>
                      <div>
                        <strong>{t("preview.leadTwo")}</strong>
                        <small>{t("preview.sourceTwo")}</small>
                      </div>
                      <span className="lg-status lg-status-contacted">
                        {t("preview.contacted")}
                      </span>
                    </div>

                    <div className="lg-lead-row">
                      <span className="lg-avatar">MP</span>
                      <div>
                        <strong>{t("preview.leadThree")}</strong>
                        <small>{t("preview.sourceThree")}</small>
                      </div>
                      <span className="lg-status lg-status-qualified">
                        {t("preview.qualified")}
                      </span>
                    </div>
                  </div>

                  <div className="lg-dashboard-footer">
                    <span>● {t("preview.footerStatus")}</span>
                    <span>{t("preview.footerNote")}</span>
                  </div>
                </div>
              </div>

              <div className="lg-floating-card">
                <span>🎯</span>
                <div>
                  <strong>{t("preview.floatingTitle")}</strong>
                  <small>{t("preview.floatingDescription")}</small>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Introduction */}
        <section className="lg-intro">
          <div className="lg-container lg-intro-grid">
            <div>
              <span className="lg-eyebrow">{t("intro.eyebrow")}</span>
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
        <section className="lg-solutions" id="lg-solutions">
          <div className="lg-container">
            <div className="lg-section-heading">
              <span className="lg-eyebrow">{t("features.eyebrow")}</span>
              <h2>
                {t("features.title")} <span>{t("features.highlight")}</span>
              </h2>
              <p>{t("features.description")}</p>
            </div>

            <div className="lg-feature-grid">
              {features.map((feature) => (
                <article className="lg-feature-card" key={feature.key}>
                  <div className="lg-feature-top">
                    <span>{feature.number}</span>
                    <span className="lg-feature-icon">{feature.icon}</span>
                  </div>

                  <h3>{t(`features.items.${feature.key}.title`)}</h3>
                  <p>{t(`features.items.${feature.key}.description`)}</p>
                  <span className="lg-feature-line" />
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Lead generation solutions */}
        <section className="lg-usecases">
          <div className="lg-container">
            <div className="lg-section-heading">
              <span className="lg-eyebrow">{t("solutions.eyebrow")}</span>
              <h2>
                {t("solutions.title")} <span>{t("solutions.highlight")}</span>
              </h2>
              <p>{t("solutions.description")}</p>
            </div>

            <div className="lg-usecase-grid">
              {solutions.map((item, index) => (
                <article className="lg-usecase-card" key={item.title}>
                  <span className="lg-usecase-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="lg-usecase-icon">{item.icon}</span>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Lead generation workflow */}
        <section className="lg-workflow">
          <div className="lg-container">
            <div className="lg-section-heading">
              <span className="lg-eyebrow">{t("workflow.eyebrow")}</span>
              <h2>
                {t("workflow.title")} <span>{t("workflow.highlight")}</span>
              </h2>
              <p>{t("workflow.description")}</p>
            </div>

            <div className="lg-workflow-grid">
              <article className="lg-workflow-card">
                <span>01</span>
                <div className="lg-workflow-icon">🌐</div>
                <h3>{t("workflow.steps.capture.title")}</h3>
                <p>{t("workflow.steps.capture.description")}</p>
              </article>

              <article className="lg-workflow-card">
                <span>02</span>
                <div className="lg-workflow-icon">🎯</div>
                <h3>{t("workflow.steps.qualify.title")}</h3>
                <p>{t("workflow.steps.qualify.description")}</p>
              </article>

              <article className="lg-workflow-card">
                <span>03</span>
                <div className="lg-workflow-icon">📊</div>
                <h3>{t("workflow.steps.organize.title")}</h3>
                <p>{t("workflow.steps.organize.description")}</p>
              </article>

              <article className="lg-workflow-card">
                <span>04</span>
                <div className="lg-workflow-icon">📩</div>
                <h3>{t("workflow.steps.followUp.title")}</h3>
                <p>{t("workflow.steps.followUp.description")}</p>
              </article>
            </div>
          </div>
        </section>

        {/* Benefits */}
        <section className="lg-benefits">
          <div className="lg-container lg-benefits-grid">
            <div className="lg-benefits-content">
              <span className="lg-eyebrow">{t("benefits.eyebrow")}</span>
              <h2>
                {t("benefits.title")} <span>{t("benefits.highlight")}</span>
              </h2>
              <p>{t("benefits.description")}</p>

              <ul>
                {(t.raw("benefits.items") as string[]).map((item) => (
                  <li key={item}>
                    <span>✓</span>
                    {item}
                  </li>
                ))}
              </ul>

              <Link href="/contact" className="lg-btn lg-btn-primary">
                {t("benefits.button")} <span>↗</span>
              </Link>
            </div>

            <div className="lg-benefits-visual">
              <div className="lg-benefit-circle">
                <span>🎯</span>
                <h3>{t("benefits.visualTitle")}</h3>
                <p>{t("benefits.visualDescription")}</p>
              </div>

              <div className="lg-benefit-float lg-benefit-float-one">
                <span>📥</span>
                <div>
                  <strong>{t("benefits.visualOne")}</strong>
                  <small>{t("benefits.visualOneDesc")}</small>
                </div>
              </div>

              <div className="lg-benefit-float lg-benefit-float-two">
                <span>📈</span>
                <div>
                  <strong>{t("benefits.visualTwo")}</strong>
                  <small>{t("benefits.visualTwoDesc")}</small>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Technology */}
        <section className="lg-technology">
          <div className="lg-container lg-tech-grid">
            <div>
              <span className="lg-eyebrow">{t("technology.eyebrow")}</span>
              <h2>
                {t("technology.title")} <span>{t("technology.highlight")}</span>
              </h2>
              <p>{t("technology.description")}</p>
              <Link href="/contact" className="lg-text-link">
                {t("technology.button")} ↗
              </Link>
            </div>

            <div className="lg-tech-list">
              {technologies.map((technology) => (
                <span key={technology}>{technology}</span>
              ))}
            </div>
          </div>
        </section>

        {/* Process */}
        <section className="lg-process">
          <div className="lg-container">
            <div className="lg-section-heading">
              <span className="lg-eyebrow">{t("process.eyebrow")}</span>
              <h2>
                {t("process.title")} <span>{t("process.highlight")}</span>
              </h2>
              <p>{t("process.description")}</p>
            </div>

            <div className="lg-process-grid">
              {process.map((step, index) => (
                <article className="lg-process-card" key={step}>
                  <span className="lg-process-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div className="lg-process-marker" />
                  <h3>{t(`process.steps.${step}.title`)}</h3>
                  <p>{t(`process.steps.${step}.description`)}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="lg-cta">
          <div className="lg-container lg-cta-content">
            <span className="lg-eyebrow">{t("cta.eyebrow")}</span>
            <h2>
              {t("cta.title")} <span>{t("cta.highlight")}</span>
            </h2>
            <p>{t("cta.description")}</p>
            <Link href="/contact" className="lg-btn lg-btn-primary">
              {t("cta.button")} <span>↗</span>
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
