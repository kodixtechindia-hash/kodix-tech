
import type { Metadata } from "next";
import Image from "next/image";
import { getTranslations } from "next-intl/server";

import { Link } from "../../i18n/navigation";

import Navbar from "./components/Navbar";
import EcommerceSection from "./components/EcommerceSection";

type HomePageProps = {
  params: Promise<{ locale: string }>;
};

// --------------------------------------------------
// SEO METADATA
// --------------------------------------------------

export async function generateMetadata({
  params,
}: HomePageProps): Promise<Metadata> {
  const { locale } = await params;

  const t = await getTranslations({
    locale,
    namespace: "Home",
  });

  const canonical = `https://kodix.co.in/${locale}`;

  return {
    metadataBase: new URL("https://kodix.co.in"),

    title: t("seoTitle"),

    description: t("seoDescription"),

    keywords: t("seoKeywords")
      .split(",")
      .map((keyword) => keyword.trim()),

    alternates: {
      canonical,
      languages: {
        "en-IN": "https://kodix.co.in/en",
        "ta-IN": "https://kodix.co.in/ta",
        "x-default": "https://kodix.co.in/en",
      },
    },

    openGraph: {
      title: t("seoTitle"),
      description: t("seoDescription"),
      url: canonical,
      siteName: "KODIX Technologies",
      type: "website",
      locale: locale === "ta" ? "ta_IN" : "en_IN",
    },
  };
}

// --------------------------------------------------
// HOMEPAGE
// --------------------------------------------------

export default async function Home() {
  const t = await getTranslations("Home");

  // SERVICES
  const services = [
    {
      number: "01",
      icon: "◇",
      title: t("services.items.0.title"),
      description: t("services.items.0.description"),
      tags: t.raw("services.items.0.tags") as string[],
    },
    {
      number: "02",
      icon: "⌘",
      title: t("services.items.1.title"),
      description: t("services.items.1.description"),
      tags: t.raw("services.items.1.tags") as string[],
    },
    {
      number: "03",
      icon: "▣",
      title: t("services.items.2.title"),
      description: t("services.items.2.description"),
      tags: t.raw("services.items.2.tags") as string[],
    },
    {
      number: "04",
      icon: "✳",
      title: t("services.items.3.title"),
      description: t("services.items.3.description"),
      tags: t.raw("services.items.3.tags") as string[],
    },
    {
      number: "05",
      icon: "↗",
      title: t("services.items.4.title"),
      description: t("services.items.4.description"),
      tags: t.raw("services.items.4.tags") as string[],
    },
    {
      number: "06",
      icon: "◎",
      title: t("services.items.5.title"),
      description: t("services.items.5.description"),
      tags: t.raw("services.items.5.tags") as string[],
    },
  ];

  // TECHNOLOGIES
  const technologies = [
    "Next.js",
    "Angular",
    "React",
    "TypeScript",
    "Node.js",
    "PHP",
    "MySQL",
    "MongoDB",
    "Firebase",
    "Tailwind CSS",
  ];

  // PROCESS
  const stats = [
    { value: "01", label: t("process.steps.0") },
    { value: "02", label: t("process.steps.1") },
    { value: "03", label: t("process.steps.2") },
    { value: "04", label: t("process.steps.3") },
  ];

  // WHY KODIX
  const whyFeatures = [
    {
      number: "01",
      title: t("why.features.0.title"),
      description: t("why.features.0.description"),
    },
    {
      number: "02",
      title: t("why.features.1.title"),
      description: t("why.features.1.description"),
    },
    {
      number: "03",
      title: t("why.features.2.title"),
      description: t("why.features.2.description"),
    },
    {
      number: "04",
      title: t("why.features.3.title"),
      description: t("why.features.3.description"),
    },
  ];

  return (
    <main>
      {/* NAVBAR */}
      <Navbar />

      {/* HERO */}
      <section className="hero-section" id="home">
        <div className="hero-grid-pattern" />
        <div className="hero-glow hero-glow-one" />
        <div className="hero-glow hero-glow-two" />

        <div className="container hero-container">
          <div className="hero-content">
            <div className="eyebrow">
              <span className="eyebrow-dot" />
              {t("hero.eyebrow")}
            </div>

            <h1>
              {t("hero.titleLine1")}
              <br />
              {t("hero.titleLine2")}
              <br />
              <span className="gradient-text">
                {t("hero.titleHighlight")}
              </span>
            </h1>

            <p className="hero-description">
              {t("hero.description")}
            </p>

            <div className="hero-actions">
              <Link href="#contact" className="btn btn-primary">
                {t("hero.primaryButton")} <span>↗</span>
              </Link>

              <Link href="#services" className="btn btn-outline">
                {t("hero.secondaryButton")} <span>→</span>
              </Link>
            </div>

            <div className="hero-trust">
              <span className="trust-line" />
              <p>{t("hero.trust")}</p>
            </div>
          </div>

          <div
            className="hero-visual"
            aria-label="KODIX digital services illustration"
          >
            <div className="visual-orbit orbit-one" />
            <div className="visual-orbit orbit-two" />

            <div className="visual-center">
              <Image
                src="/images/kodix-logo.png"
                alt="KODIX Technologies"
                width={190}
                height={65}
                priority
                className="kodix-logo"
              />
            </div>

            {/* E-COMMERCE */}
            <div className="floating-card card-ai">
              <span className="floating-icon orange-icon">
                🛒
              </span>
              <div>
                <strong>{t("hero.cardEcommerce")}</strong>
                <small>{t("hero.cardEcommerceText")}</small>
              </div>
            </div>

            {/* WEBSITE DESIGN */}
            <div className="floating-card card-web">
              <span className="floating-icon navy-icon">
                ⌘
              </span>
              <div>
                <strong>{t("hero.cardWebsite")}</strong>
                <small>{t("hero.cardWebsiteText")}</small>
              </div>
            </div>

            {/* AI CHATBOT */}
            <div className="floating-card card-growth">
              <span className="growth-icon">✳</span>
              <div>
                <strong>{t("hero.cardAI")}</strong>
                <small>{t("hero.cardAIText")}</small>
              </div>
            </div>

            <div className="visual-spark spark-one">✦</div>
            <div className="visual-spark spark-two">✧</div>
          </div>
        </div>

        <div className="container hero-bottom">
          <span>{t("hero.bottom1")}</span>
          <i />
          <span>{t("hero.bottom2")}</span>
          <i />
          <span>{t("hero.bottom3")}</span>
        </div>
      </section>

      {/* ABOUT */}
      <section className="intro-section" id="about">
        <div className="container intro-grid">
          <div className="section-label">
            <span className="section-number">
              {t("about.label")}
            </span>
            <span className="label-line" />
          </div>

          <div className="intro-content">
            <h2>
              {t("about.title")}
              <span className="orange-text">
                {t("about.highlight")}
              </span>
            </h2>

            <p>{t("about.paragraph1")}</p>

            <p>{t("about.paragraph2")}</p>

            <Link href="#contact" className="text-link">
              {t("about.link")} <span>→</span>
            </Link>
          </div>

          <div className="intro-highlight">
            <Image
              src="/images/kodix-logo.png"
              alt="KODIX Technologies"
              width={190}
              height={65}
              priority
              className="kodix-logo"
            />

            <p>{t("about.motto1")}</p>
            <p>{t("about.motto2")}</p>
            <p className="orange-text">
              {t("about.motto3")}
            </p>
          </div>
        </div>
      </section>

      {/* E-COMMERCE SECTION */}
      <EcommerceSection />

      {/* SERVICES */}
      <section className="services-section" id="services">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="section-number">
                {t("services.label")}
              </span>

              <h2>
                {t("services.title")}
                <span className="orange-text">
                  {t("services.highlight")}
                </span>
              </h2>

              <p>{t("services.description")}</p>
            </div>

            <Link href="#contact" className="btn btn-outline-dark">
              {t("services.discuss")} <span>↗</span>
            </Link>
          </div>

          <div className="services-grid">
            {services.map((service) => (
              <article
                className="service-card"
                key={service.number}
              >
                <div className="service-top">
                  <span className="service-number">
                    {service.number}
                  </span>

                  <span className="service-icon">
                    {service.icon}
                  </span>
                </div>

                <h3>{service.title}</h3>

                <p>{service.description}</p>

                <div className="service-tags">
                  {service.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>

                <Link
                  href="#contact"
                  className="service-link"
                  aria-label={`${t("services.explore")}: ${service.title}`}
                >
                  <span>{t("services.explore")}</span>
                  <span>↗</span>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* WHY KODIX */}
      <section className="why-section">
        <div className="container why-grid">
          <div className="why-content">
            <span className="section-number">
              {t("why.label")}
            </span>

            <h2>
              {t("why.title1")}
              <br />
              {t("why.title2")}
              <br />
              <span className="gradient-text">
                {t("why.highlight")}
              </span>
            </h2>

            <p>{t("why.description")}</p>

            <div className="why-features">
              {whyFeatures.map((feature) => (
                <div key={feature.number}>
                  <span className="feature-check">
                    {feature.number}
                  </span>

                  <p>
                    <strong>{feature.title}</strong>
                    <small>{feature.description}</small>
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="why-visual">
            <div className="premium-orbit">
              <div className="premium-ring ring-outer" />
              <div className="premium-ring ring-middle" />
              <div className="premium-ring ring-inner" />

              <div className="premium-sphere">
                <Image
                  src="/images/k-logo.png"
                  alt="KODIX Technologies"
                  width={90}
                  height={65}
                />

                <small>KODIX TECHNOLOGIES</small>
              </div>

              <div className="orbit-label orbit-label-one">
                <span>01</span> {t("why.orbit1")}
              </div>

              <div className="orbit-label orbit-label-two">
                <span>02</span> {t("why.orbit2")}
              </div>

              <div className="orbit-label orbit-label-three">
                <span>03</span> {t("why.orbit3")}
              </div>
            </div>

            <div className="why-caption">
              <span className="caption-dot" />
              <span>{t("why.caption")}</span>
            </div>
          </div>
        </div>
      </section>

      {/* TECHNOLOGY */}
      <section className="technology-section" id="technology">
        <div className="container">
          <div className="technology-heading">
            <span className="section-number">
              {t("technology.label")}
            </span>

            <h2>
              {t("technology.title")}
              <span className="orange-text">
                {t("technology.highlight")}
              </span>
            </h2>

            <p>{t("technology.description")}</p>
          </div>

          <div className="technology-list">
            {technologies.map((technology, index) => (
              <div className="technology-item" key={technology}>
                <span className="technology-index">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <span>{technology}</span>

                <span className="technology-arrow">↗</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="process-section" id="process">
        <div className="container">
          <div className="process-heading">
            <span className="section-number">
              {t("process.label")}
            </span>

            <h2>
              {t("process.title")}
              <span className="orange-text">
                {t("process.highlight")}
              </span>
            </h2>
          </div>

          <div className="process-grid">
            {stats.map((item) => (
              <article className="process-card" key={item.value}>
                <span>{item.value}</span>
                <div className="process-line" />
                <h3>{item.label}</h3>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section" id="contact">
        <div className="container cta-container">
          <div className="cta-glow" />

          <span className="section-number">
            {t("cta.label")}
          </span>

          <h2>
            {t("cta.title1")}
            <br />
            {t("cta.title2")}{" "}
            <span className="gradient-text">
              {t("cta.highlight")}
            </span>
          </h2>

          <p>{t("cta.description")}</p>

          <Link href="/contact" className="btn btn-primary">
            {t("cta.button")} <span>↗</span>
          </Link>

          <span className="cta-watermark">KODIX</span>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="site-footer">
        <div className="container footer-main">
          <div className="footer-brand">
            <Link href="/" className="brand footer-logo">
              <Image
                src="/images/kodix-logo.png"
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

          <div className="footer-column">
            <h4>{t("footer.explore")}</h4>

            <Link href="#about">{t("footer.about")}</Link>
            <Link href="#services">{t("footer.services")}</Link>
            <Link href="#technology">{t("footer.technology")}</Link>
            <Link href="#process">{t("footer.process")}</Link>
          </div>

          <div className="footer-column">
            <h4>{t("footer.serviceTitle")}</h4>

            <Link href="#services">
              {t("footer.webDevelopment")}
            </Link>

            <Link href="#services">
              {t("footer.webApplications")}
            </Link>

            <Link href="/ecommerce">
              {t("footer.ecommerce")}
            </Link>

            <Link href="#services">
              {t("footer.aiSolutions")}
            </Link>
          </div>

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

        <div className="container footer-bottom">
          <p>
            © {new Date().getFullYear()} KODIX Technologies.{" "}
            {t("footer.copyright")}
          </p>

          <p>{t("footer.motto")}</p>
        </div>
      </footer>
    </main>
  );
}
