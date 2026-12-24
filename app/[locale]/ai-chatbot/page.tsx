import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { Link } from "../../../i18n/navigation";
import Navbar from "../components/Navbar";
import "./AIChatbotPage.css";

type Feature = {
  number: string;
  icon: string;
  title: string;
  description: string;
};

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("AIChatbotPage");

  return {
    title: t("metaTitle"),
    description: t("metaDescription"),
  };
}

export default async function AIChatbotPage() {
  const t = await getTranslations("AIChatbotPage");

  const features: Feature[] = [
    {
      number: "01",
      icon: "🧠",
      title: t("features.ai.title"),
      description: t("features.ai.description"),
    },
    {
      number: "02",
      icon: "🎯",
      title: t("features.leads.title"),
      description: t("features.leads.description"),
    },
    {
      number: "03",
      icon: "🛍️",
      title: t("features.products.title"),
      description: t("features.products.description"),
    },
    {
      number: "04",
      icon: "⚙️",
      title: t("features.services.title"),
      description: t("features.services.description"),
    },
    {
      number: "05",
      icon: "🏢",
      title: t("features.company.title"),
      description: t("features.company.description"),
    },
    {
      number: "06",
      icon: "📞",
      title: t("features.contact.title"),
      description: t("features.contact.description"),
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
    <main className="ai-chatbot-page">

      {/* HERO SECTION */}
      <section className="ai-hero">
        <div className="ai-container ai-hero-grid">

          <div className="ai-hero-content">
            <span className="ai-eyebrow">
              <span className="ai-eyebrow-dot" />
              {t("hero.eyebrow")}
            </span>

            <h1>
              {t("hero.title")}{" "}
              <span>{t("hero.highlight")}</span>
            </h1>

            <p className="ai-hero-description">
              {t("hero.description")}
            </p>

            <div className="ai-hero-actions">
              <Link href="/contact" className="ai-btn ai-btn-primary">
                {t("bookFreeDemo")}
                <span>↗</span>
              </Link>

              <a href="#ai-features" className="ai-btn ai-btn-outline">
                {t("hero.explore")}
              </a>
            </div>

            <div className="ai-hero-points">
              <span>✓ {t("hero.pointOne")}</span>
              <span>✓ {t("hero.pointTwo")}</span>
              <span>✓ {t("hero.pointThree")}</span>
            </div>
          </div>

          {/* CHATBOT PREVIEW */}
          <div className="ai-chat-visual">
            <div className="ai-glow ai-glow-one" />
            <div className="ai-glow ai-glow-two" />

            <div className="ai-chat-window">
              <div className="ai-chat-header">
                <div className="ai-chat-avatar">K</div>

                <div className="ai-chat-heading">
                  <h3>{t("preview.botName")}</h3>
                  <span>
                    <i />
                    {t("preview.online")}
                  </span>
                </div>

                <div className="ai-chat-menu">•••</div>
              </div>

              <div className="ai-chat-body">
                <div className="ai-chat-date">
                  {t("preview.today")}
                </div>

                <div className="ai-message ai-message-bot">
                  {t("preview.welcome")}
                </div>

                <div className="ai-message ai-message-user">
                  {t("preview.question")}
                </div>

                <div className="ai-message ai-message-bot">
                  {t("preview.answer")}
                </div>

                <div className="ai-chat-options">
                  <span>{t("preview.optionOne")}</span>
                  <span>{t("preview.optionTwo")}</span>
                  <span>{t("preview.optionThree")}</span>
                </div>
              </div>

              <div className="ai-chat-input">
                <span>{t("preview.input")}</span>
                <button type="button" aria-label="Send message">➤</button>
              </div>
            </div>

            <div className="ai-floating-label ai-floating-top">
              <span>✦</span>
              {t("preview.smartLabel")}
            </div>

            <div className="ai-floating-label ai-floating-bottom">
              <span>↗</span>
              {t("preview.leadLabel")}
            </div>
          </div>

        </div>
      </section>

      {/* INTRO SECTION */}
      <section className="ai-intro-section">
        <div className="ai-container ai-intro-grid">
          <div>
            <span className="ai-section-eyebrow">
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
      <section className="ai-features-section" id="ai-features">
        <div className="ai-container">

          <div className="ai-section-heading">
            <span className="ai-section-eyebrow">
              {t("features.eyebrow")}
            </span>

            <h2>
              {t("features.heading")}{" "}
              <span>{t("features.highlight")}</span>
            </h2>

            <p>{t("features.description")}</p>
          </div>

          <div className="ai-features-grid">
            {features.map((feature) => (
              <article className="ai-feature-card" key={feature.number}>
                <div className="ai-feature-top">
                  <span className="ai-feature-icon">{feature.icon}</span>
                  <span className="ai-feature-number">
                    {feature.number}
                  </span>
                </div>

                <h3>{feature.title}</h3>
                <p>{feature.description}</p>

                <span className="ai-feature-arrow">↗</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* BUSINESS BENEFITS */}
      <section className="ai-benefits-section">
        <div className="ai-container ai-benefits-grid">

          <div className="ai-benefits-content">
            <span className="ai-section-eyebrow">
              {t("benefits.eyebrow")}
            </span>

            <h2>
              {t("benefits.title")}{" "}
              <span>{t("benefits.highlight")}</span>
            </h2>

            <p>{t("benefits.description")}</p>

            <ul className="ai-benefits-list">
              {(t.raw("benefits.items") as string[]).map((item, index) => (
                <li key={index}>
                  <span>✓</span>
                  {item}
                </li>
              ))}
            </ul>

            <Link href="/contact" className="ai-btn ai-btn-primary">
              {t("bookFreeDemo")} <span>↗</span>
            </Link>
          </div>

          <div className="ai-benefits-visual">
            <div className="ai-benefit-card">
              <span className="ai-benefit-icon">🤖</span>
              <h3>{t("benefits.visualTitle")}</h3>
              <p>{t("benefits.visualDescription")}</p>

              <div className="ai-benefit-stat">
                <div>
                  <span>24/7</span>
                  <small>{t("benefits.statOne")}</small>
                </div>
                <div>
                  <span>AI</span>
                  <small>{t("benefits.statTwo")}</small>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="ai-steps-section">
        <div className="ai-container">
          <div className="ai-section-heading">
            <span className="ai-section-eyebrow">
              {t("steps.eyebrow")}
            </span>

            <h2>
              {t("steps.heading")}{" "}
              <span>{t("steps.highlight")}</span>
            </h2>

            <p>{t("steps.description")}</p>
          </div>

          <div className="ai-steps-grid">
            {steps.map((step) => (
              <article className="ai-step-card" key={step.number}>
                <span className="ai-step-number">{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* INDUSTRIES */}
      <section className="ai-industries-section">
        <div className="ai-container">
          <div className="ai-section-heading">
            <span className="ai-section-eyebrow">
              {t("industries.eyebrow")}
            </span>

            <h2>
              {t("industries.title")}{" "}
              <span>{t("industries.highlight")}</span>
            </h2>

            <p>{t("industries.description")}</p>
          </div>

          <div className="ai-industries-list">
            {industries.map((industry, index) => (
              <div className="ai-industry-item" key={industry}>
                <span>0{index + 1}</span>
                <h3>{industry}</h3>
                <span className="ai-industry-arrow">↗</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="ai-cta-section">
        <div className="ai-container">
          <div className="ai-cta-content">
            <span className="ai-section-eyebrow">
              {t("cta.eyebrow")}
            </span>

            <h2>
              {t("cta.title")}{" "}
              <span>{t("cta.highlight")}</span>
            </h2>

            <p>{t("cta.description")}</p>

            <div className="ai-cta-actions">
              <Link href="/contact" className="ai-btn ai-btn-primary">
                {t("bookFreeDemo")} <span>↗</span>
              </Link>

              <a
                href="mailto:hello@kodix.co.in"
                className="ai-btn ai-btn-outline"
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
