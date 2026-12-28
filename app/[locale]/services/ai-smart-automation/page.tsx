
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { Link } from "../../../../i18n/navigation";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import "./AISmartAutomationPage.css";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("AISmartAutomationPage");

  return {
    title: t("metaTitle"),
    description: t("metaDescription"),
  };
}

export default async function AISmartAutomationPage() {
  const t = await getTranslations("AISmartAutomationPage");

  const features = [
    { key: "chatbots", icon: "🤖", number: "01" },
    { key: "leadGeneration", icon: "🎯", number: "02" },
    { key: "workflow", icon: "⚙️", number: "03" },
    { key: "customerSupport", icon: "💬", number: "04" },
    { key: "integration", icon: "🔗", number: "05" },
    { key: "analytics", icon: "📊", number: "06" },
  ] as const;

  const process = [
    "discovery",
    "strategy",
    "development",
    "integration",
    "testing",
    "optimization",
  ] as const;

 const useCases = t.raw("useCases.items") as {
  icon: string;
  title: string;
  description: string;
}[];

  const technologies = t.raw("technology.items") as string[];

  return (
    <>
      <Navbar />

      <main className="ai-auto-page">
        {/* Hero */}
        <section className="aa-hero">
          <div className="aa-container aa-hero-grid">
            <div className="aa-hero-content">
              <span className="aa-eyebrow">{t("hero.eyebrow")}</span>

              <h1>
                {t("hero.title")} <span>{t("hero.highlight")}</span>
              </h1>

              <p>{t("hero.description")}</p>

              <div className="aa-hero-actions">
                <Link href="/contact" className="aa-btn aa-btn-primary">
                  {t("hero.button")} <span>↗</span>
                </Link>
                <a href="#aa-solutions" className="aa-btn aa-btn-outline">
                  {t("hero.explore")}
                </a>
              </div>

              <div className="aa-hero-points">
                <span>✓ {t("hero.pointOne")}</span>
                <span>✓ {t("hero.pointTwo")}</span>
                <span>✓ {t("hero.pointThree")}</span>
              </div>
            </div>

            {/* Illustrative AI automation preview */}
            <div className="aa-hero-visual">
              <div className="aa-ai-window">
                <div className="aa-window-header">
                  <div className="aa-window-dots">
                    <i />
                    <i />
                    <i />
                  </div>
                  <span>{t("preview.windowTitle")}</span>
                  <span className="aa-live-status">
                    <i /> {t("preview.live")}
                  </span>
                </div>

                <div className="aa-ai-content">
                  <div className="aa-ai-heading">
                    <div>
                      <small>{t("preview.eyebrow")}</small>
                      <h3>{t("preview.title")}</h3>
                    </div>
                    <span className="aa-ai-icon">✳</span>
                  </div>

                  <div className="aa-ai-message aa-ai-user">
                    <small>{t("preview.userLabel")}</small>
                    <p>{t("preview.userMessage")}</p>
                  </div>

                  <div className="aa-ai-message aa-ai-response">
                    <div className="aa-response-heading">
                      <span>✳</span>
                      <strong>{t("preview.assistantLabel")}</strong>
                    </div>
                    <p>{t("preview.response")}</p>
                    <div className="aa-response-tags">
                      <span>{t("preview.tagOne")}</span>
                      <span>{t("preview.tagTwo")}</span>
                    </div>
                  </div>

                  <div className="aa-ai-workflow">
                    <strong>{t("preview.workflowTitle")}</strong>
                    <div className="aa-workflow-steps">
                      <span>01</span>
                      <i />
                      <span>02</span>
                      <i />
                      <span>03</span>
                    </div>
                    <div className="aa-workflow-labels">
                      <small>{t("preview.stepOne")}</small>
                      <small>{t("preview.stepTwo")}</small>
                      <small>{t("preview.stepThree")}</small>
                    </div>
                  </div>
                </div>
              </div>

              <div className="aa-floating-card">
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
        <section className="aa-intro">
          <div className="aa-container aa-intro-grid">
            <div>
              <span className="aa-eyebrow">{t("intro.eyebrow")}</span>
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

        {/* Solutions */}
        <section className="aa-solutions" id="aa-solutions">
          <div className="aa-container">
            <div className="aa-section-heading">
              <span className="aa-eyebrow">{t("solutions.eyebrow")}</span>
              <h2>
                {t("solutions.title")} <span>{t("solutions.highlight")}</span>
              </h2>
              <p>{t("solutions.description")}</p>
            </div>

            <div className="aa-feature-grid">
              {features.map((feature) => (
                <article className="aa-feature-card" key={feature.key}>
                  <div className="aa-feature-top">
                    <span>{feature.number}</span>
                    <span className="aa-feature-icon">{feature.icon}</span>
                  </div>

                  <h3>{t(`solutions.items.${feature.key}.title`)}</h3>
                  <p>{t(`solutions.items.${feature.key}.description`)}</p>
                  <span className="aa-feature-line" />
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Use cases */}
        <section className="aa-usecases">
          <div className="aa-container">
            <div className="aa-section-heading">
              <span className="aa-eyebrow">{t("useCases.eyebrow")}</span>
              <h2>
                {t("useCases.title")} <span>{t("useCases.highlight")}</span>
              </h2>
              <p>{t("useCases.description")}</p>
            </div>

            <div className="aa-usecase-grid">
             {useCases.map((item, index) => (
  <article className="aa-usecase-card" key={item.title}>
    <span className="aa-usecase-number">
      {String(index + 1).padStart(2, "0")}
    </span>
    <span className="aa-usecase-icon">{item.icon}</span>
    <h3>{item.title}</h3>
    <p>{item.description}</p>
  </article>
))}
            </div>
          </div>
        </section>

        {/* Business benefits */}
        <section className="aa-benefits">
          <div className="aa-container aa-benefits-grid">
            <div className="aa-benefits-content">
              <span className="aa-eyebrow">{t("benefits.eyebrow")}</span>
              <h2>
                {t("benefits.title")} <span>{t("benefits.highlight")}</span>
              </h2>
              <p>{t("benefits.description")}</p>

              <ul>
                {(t.raw("benefits.items") as string[]).map((item) => (
                  <li key={item}>
                    <span>✓</span> {item}
                  </li>
                ))}
              </ul>

              <Link href="/contact" className="aa-btn aa-btn-primary">
                {t("benefits.button")} <span>↗</span>
              </Link>
            </div>

            <div className="aa-benefits-visual">
              <div className="aa-benefit-main">
                <span className="aa-benefit-symbol">✳</span>
                <h3>{t("benefits.visualTitle")}</h3>
                <p>{t("benefits.visualDescription")}</p>
              </div>

              <div className="aa-benefit-mini aa-mini-one">
                <span>🤖</span>
                <div>
                  <strong>{t("benefits.visualOne")}</strong>
                  <small>{t("benefits.visualOneDesc")}</small>
                </div>
              </div>

              <div className="aa-benefit-mini aa-mini-two">
                <span>⚙️</span>
                <div>
                  <strong>{t("benefits.visualTwo")}</strong>
                  <small>{t("benefits.visualTwoDesc")}</small>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Technology */}
        <section className="aa-technology">
          <div className="aa-container aa-tech-grid">
            <div>
              <span className="aa-eyebrow">{t("technology.eyebrow")}</span>
              <h2>
                {t("technology.title")} <span>{t("technology.highlight")}</span>
              </h2>
              <p>{t("technology.description")}</p>
              <Link href="/contact" className="aa-text-link">
                {t("technology.button")} ↗
              </Link>
            </div>

            <div className="aa-tech-list">
              {technologies.map((technology) => (
                <span key={technology}>{technology}</span>
              ))}
            </div>
          </div>
        </section>

        {/* Process */}
        <section className="aa-process">
          <div className="aa-container">
            <div className="aa-section-heading">
              <span className="aa-eyebrow">{t("process.eyebrow")}</span>
              <h2>
                {t("process.title")} <span>{t("process.highlight")}</span>
              </h2>
              <p>{t("process.description")}</p>
            </div>

            <div className="aa-process-grid">
              {process.map((step, index) => (
                <article className="aa-process-card" key={step}>
                  <span className="aa-process-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div className="aa-process-marker" />
                  <h3>{t(`process.steps.${step}.title`)}</h3>
                  <p>{t(`process.steps.${step}.description`)}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="aa-cta">
          <div className="aa-container aa-cta-content">
            <span className="aa-eyebrow">{t("cta.eyebrow")}</span>
            <h2>
              {t("cta.title")} <span>{t("cta.highlight")}</span>
            </h2>
            <p>{t("cta.description")}</p>
            <Link href="/contact" className="aa-btn aa-btn-primary">
              {t("cta.button")} <span>↗</span>
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
