
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { Link } from "../../../i18n/navigation";
import Navbar from "../components/Navbar";
import "./ChatbotPage.css";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("ChatbotPage");

  return {
    title: t("metaTitle"),
    description: t("metaDescription"),
  };
}

export default async function ChatbotPage() {
  const t = await getTranslations("ChatbotPage");

  const features = [
    { icon: "💬", key: "conversations" },
    { icon: "❓", key: "faqs" },
    { icon: "🔘", key: "buttons" },
    { icon: "📋", key: "leadForms" },
    { icon: "🛍️", key: "products" },
    { icon: "⚙️", key: "management" },
  ] as const;

  const steps = [
    "stepOne",
    "stepTwo",
    "stepThree",
    "stepFour",
  ] as const;

  const industries = t.raw("industries.items") as string[];

  return (
    <>
      <Navbar />

      <main className="chatbot-page">

        {/* Hero Section */}
        <section className="chatbot-hero">
          <div className="chatbot-container chatbot-hero-grid">

            <div className="chatbot-hero-content">
              <span className="chatbot-eyebrow">
                {t("hero.eyebrow")}
              </span>

              <h1>
                {t("hero.title")}
                <span>{t("hero.highlight")}</span>
              </h1>

              <p>{t("hero.description")}</p>

              <div className="chatbot-hero-actions">
                <Link href="/contact" className="chatbot-primary-btn">
                  {t("hero.demoButton")}
                  <span>↗</span>
                </Link>

                <a href="#chatbot-features" className="chatbot-secondary-btn">
                  {t("hero.exploreButton")}
                </a>
              </div>

              <div className="chatbot-hero-points">
                <span>✓ {t("hero.pointOne")}</span>
                <span>✓ {t("hero.pointTwo")}</span>
                <span>✓ {t("hero.pointThree")}</span>
              </div>
            </div>

            {/* Static rule-based chatbot preview */}
            <div className="chatbot-hero-visual">
              <div className="chatbot-window">

                <div className="chatbot-window-header">
                  <div className="chatbot-avatar">K</div>

                  <div>
                    <strong>{t("preview.botName")}</strong>
                    <small>
                      <span className="chatbot-online-dot" />
                      {t("preview.online")}
                    </small>
                  </div>

                  <span className="chatbot-header-menu">•••</span>
                </div>

                <div className="chatbot-window-body">
                  <div className="chatbot-date">
                    {t("preview.today")}
                  </div>

                  <div className="chatbot-message chatbot-message-bot">
                    {t("preview.greeting")}
                  </div>

                  <div className="chatbot-message chatbot-message-user">
                    {t("preview.userQuestion")}
                  </div>

                  <div className="chatbot-message chatbot-message-bot">
                    {t("preview.botAnswer")}
                  </div>

                  <div className="chatbot-options">
                    <span>{t("preview.optionOne")}</span>
                    <span>{t("preview.optionTwo")}</span>
                    <span>{t("preview.optionThree")}</span>
                  </div>
                </div>

                <div className="chatbot-window-footer">
                  <span>{t("preview.inputPlaceholder")}</span>
                  <button type="button" aria-label="Send message">➤</button>
                </div>

                <div className="chatbot-powered">
                  {t("preview.powered")}
                </div>
              </div>

              <div className="chatbot-floating-card">
                <span>⚡</span>
                <div>
                  <strong>{t("preview.automationTitle")}</strong>
                  <small>{t("preview.automationText")}</small>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* Introduction */}
        <section className="chatbot-intro">
          <div className="chatbot-container chatbot-intro-content">
            <span className="chatbot-section-label">
              {t("intro.eyebrow")}
            </span>

            <h2>{t("intro.title")}</h2>

            <p>{t("intro.description")}</p>
          </div>
        </section>

        {/* Features */}
        <section className="chatbot-features" id="chatbot-features">
          <div className="chatbot-container">

            <div className="chatbot-section-heading">
              <span className="chatbot-section-label">
                {t("features.eyebrow")}
              </span>

              <h2>{t("features.title")}</h2>
              <p>{t("features.description")}</p>
            </div>

            <div className="chatbot-feature-grid">
              {features.map((feature, index) => (
                <article className="chatbot-feature-card" key={feature.key}>
                  <div className="chatbot-feature-icon">
                    {feature.icon}
                  </div>

                  <span className="chatbot-feature-number">
                    0{index + 1}
                  </span>

                  <h3>{t(`features.items.${feature.key}.title`)}</h3>

                  <p>
                    {t(`features.items.${feature.key}.description`)}
                  </p>
                </article>
              ))}
            </div>

          </div>
        </section>

        {/* How it works */}
        <section className="chatbot-how">
          <div className="chatbot-container">

            <div className="chatbot-section-heading">
              <span className="chatbot-section-label">
                {t("howItWorks.eyebrow")}
              </span>

              <h2>{t("howItWorks.title")}</h2>
              <p>{t("howItWorks.description")}</p>
            </div>

            <div className="chatbot-steps">
              {steps.map((step, index) => (
                <article className="chatbot-step" key={step}>
                  <div className="chatbot-step-number">
                    0{index + 1}
                  </div>

                  <h3>{t(`howItWorks.${step}.title`)}</h3>
                  <p>{t(`howItWorks.${step}.description`)}</p>
                </article>
              ))}
            </div>

          </div>
        </section>

        {/* Business benefits */}
        <section className="chatbot-benefits">
          <div className="chatbot-container chatbot-benefits-grid">

            <div className="chatbot-benefits-content">
              <span className="chatbot-section-label">
                {t("benefits.eyebrow")}
              </span>

              <h2>{t("benefits.title")}</h2>

              <p>{t("benefits.description")}</p>

              <ul>
                {(t.raw("benefits.items") as string[]).map((item) => (
                  <li key={item}>
                    <span>✓</span>
                    {item}
                  </li>
                ))}
              </ul>

              <Link href="/contact" className="chatbot-primary-btn">
                {t("benefits.button")}
                <span>↗</span>
              </Link>
            </div>

            <div className="chatbot-benefits-visual">
              <div className="chatbot-benefit-box">
                <span>💬</span>
                <strong>{t("benefits.visualOne.title")}</strong>
                <p>{t("benefits.visualOne.description")}</p>
              </div>

              <div className="chatbot-benefit-box chatbot-benefit-box-highlight">
                <span>📈</span>
                <strong>{t("benefits.visualTwo.title")}</strong>
                <p>{t("benefits.visualTwo.description")}</p>
              </div>

              <div className="chatbot-benefit-box">
                <span>⏱️</span>
                <strong>{t("benefits.visualThree.title")}</strong>
                <p>{t("benefits.visualThree.description")}</p>
              </div>
            </div>

          </div>
        </section>

        {/* Industries */}
        <section className="chatbot-industries">
          <div className="chatbot-container">

            <div className="chatbot-section-heading">
              <span className="chatbot-section-label">
                {t("industries.eyebrow")}
              </span>

              <h2>{t("industries.title")}</h2>
              <p>{t("industries.description")}</p>
            </div>

            <div className="chatbot-industry-list">
              {industries.map((industry, index) => (
                <div className="chatbot-industry-item" key={industry}>
                  <span>0{index + 1}</span>
                  <strong>{industry}</strong>
                  <span className="chatbot-industry-arrow">↗</span>
                </div>
              ))}
            </div>

          </div>
        </section>

        {/* CTA */}
        <section className="chatbot-cta">
          <div className="chatbot-container chatbot-cta-content">
            <span>{t("cta.eyebrow")}</span>

            <h2>{t("cta.title")}</h2>

            <p>{t("cta.description")}</p>

            <Link href="/contact" className="chatbot-cta-button">
              {t("cta.button")}
              <span>↗</span>
            </Link>
          </div>
        </section>

      </main>
    </>
  );
}
