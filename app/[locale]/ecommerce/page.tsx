
import type { Metadata } from "next";
import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { Link } from "../../../i18n/navigation";
import Navbar from "../components/Navbar";
import "./EcommercePage.css";

type Props = {
  params: Promise<{ locale: string }>;
};

type Feature = {
  title: string;
  description: string;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "EcommercePage" });

  return {
    title: t("seo.title"),
    description: t("seo.description"),
    keywords: t.raw("seo.keywords") as string[],
    alternates: {
      canonical: `/${locale}/ecommerce`,
      languages: {
        en: "/en/ecommerce",
        ta: "/ta/ecommerce",
        "x-default": "/en/ecommerce",
      },
    },
    openGraph: {
      title: t("seo.title"),
      description: t("seo.description"),
      url: `https://kodix.co.in/${locale}/ecommerce`,
      siteName: "KODIX Technologies",
      type: "website",
      locale: locale === "ta" ? "ta_IN" : "en_IN",
    },
  };
}

export default async function EcommercePage() {
  const t = await getTranslations("EcommercePage");

  const customerFeatures = t.raw("customerFeatures") as Feature[];
  const adminFeatures = t.raw("adminFeatures") as Feature[];
  const technologies = (t.raw("technology.items") || []) as string[];
  const workflowSteps = t.raw("workflowSteps") as string[];

  return (
    <>
      <Navbar />

      <main className="ecom-page">

        {/* =====================================
            COLOURFUL E-COMMERCE HERO
        ====================================== */}

        <section className="ecom-hero">
          <div className="ecom-hero-bg-circle ecom-circle-one" />
          <div className="ecom-hero-bg-circle ecom-circle-two" />
          <div className="ecom-hero-grid-pattern" />

          <div className="ecom-shell ecom-hero-grid">

            <div className="ecom-hero-copy">

              <span className="ecom-kicker">
                <i />
                {t("hero.kicker")}
              </span>

              <h1>
                {t("hero.headingStart")}
                <br />
                {t("hero.headingMiddle")}
                <br />
                <span>{t("hero.headingHighlight")}</span>
              </h1>

              <p>{t("hero.description")}</p>

              <div className="ecom-hero-actions">

                <Link
                  href="/#contact"
                  className="ecom-btn ecom-btn-primary"
                >
                  {t("hero.primaryButton")}
                  <span>↗</span>
                </Link>

                <a
                  href="#yellow-boutique"
                  className="ecom-btn ecom-btn-secondary"
                >
                  {t("hero.secondaryButton")}
                  <span>↓</span>
                </a>

              </div>

              <div className="ecom-proof-line">
                <span>{t("hero.proof.onlineStores")}</span>
                <b />
                <span>{t("hero.proof.smartManagement")}</span>
                <b />
                <span>{t("hero.proof.secureCheckout")}</span>
              </div>

            </div>

            {/* HERO VISUAL */}

            <div className="ecom-hero-visual">

              <div className="ecom-visual-orbit ecom-orbit-one" />
              <div className="ecom-visual-orbit ecom-orbit-two" />

              <div className="ecom-visual-main">

                <div className="ecom-visual-header">
                  <div>
                    <span className="ecom-visual-label">
                      {t("hero.visual.platform")}
                    </span>
                    <h3>{t("hero.visual.dashboard")}</h3>
                  </div>

                  <span className="ecom-live-dot" />
                </div>

                <div className="ecom-store-preview">

                  <div className="ecom-store-top">
                    <span className="ecom-store-logo">K</span>
                    <strong>{t("hero.visual.storeName")}</strong>
                    <span className="ecom-store-menu">☰</span>
                  </div>

                  <div className="ecom-store-banner">
                    <span>{t("hero.visual.bannerLabel")}</span>
                    <h3>{t("hero.visual.bannerHeading")}</h3>
                    <div className="ecom-store-banner-button">
                      {t("hero.visual.bannerButton")} ↗
                    </div>
                  </div>

                  <div className="ecom-product-preview">

                    <div className="ecom-product-placeholder ecom-product-one">
                      <span>01</span>
                    </div>

                    <div className="ecom-product-placeholder ecom-product-two">
                      <span>02</span>
                    </div>

                    <div className="ecom-product-placeholder ecom-product-three">
                      <span>03</span>
                    </div>

                  </div>

                  <div className="ecom-store-footer">
                    <span>{t("hero.visual.products")}</span>
                    <span>{t("hero.visual.cart")}</span>
                    <span>{t("hero.visual.checkout")}</span>
                  </div>

                </div>

              </div>

              {/* FLOATING CARDS */}

              <div className="ecom-floating-info ecom-floating-orders">
                <span className="ecom-floating-icon orange-bg">▤</span>
                <div>
                  <strong>{t("hero.floating.ordersTitle")}</strong>
                  <small>{t("hero.floating.ordersDescription")}</small>
                </div>
              </div>

              <div className="ecom-floating-info ecom-floating-payment">
                <span className="ecom-floating-icon navy-bg">₹</span>
                <div>
                  <strong>{t("hero.floating.paymentTitle")}</strong>
                  <small>{t("hero.floating.paymentDescription")}</small>
                </div>
              </div>

              <div className="ecom-floating-info ecom-floating-products">
                <span className="ecom-floating-icon amber-bg">▦</span>
                <div>
                  <strong>{t("hero.floating.productsTitle")}</strong>
                  <small>{t("hero.floating.productsDescription")}</small>
                </div>
              </div>

              <span className="ecom-hero-spark ecom-spark-one">✦</span>
              <span className="ecom-hero-spark ecom-spark-two">✧</span>

            </div>

          </div>

          <div className="ecom-shell ecom-hero-bottom">
            <span>{t("hero.bottom.design")}</span>
            <i />
            <span>{t("hero.bottom.development")}</span>
            <i />
            <span>{t("hero.bottom.growth")}</span>
          </div>

        </section>

        {/* =====================================
            INTRO SECTION
        ====================================== */}

        <section className="ecom-intro ecom-shell">

          <span className="ecom-kicker">
            {t("intro.kicker")}
          </span>

          <h2>
            {t("intro.headingStart")}
            <span>{t("intro.headingHighlight")}</span>
          </h2>

          <p className="ecom-section-lead">
            {t("intro.description")}
          </p>

          <div className="ecom-capability-grid">

            <article>
              <span>01</span>
              <h3>{t("intro.capabilities.storefront.title")}</h3>
              <p>{t("intro.capabilities.storefront.description")}</p>
            </article>

            <article>
              <span>02</span>
              <h3>{t("intro.capabilities.admin.title")}</h3>
              <p>{t("intro.capabilities.admin.description")}</p>
            </article>

            <article>
              <span>03</span>
              <h3>{t("intro.capabilities.checkout.title")}</h3>
              <p>{t("intro.capabilities.checkout.description")}</p>
            </article>

          </div>
        </section>

        {/* =====================================
            YELLOW BOUTIQUE CASE STUDY
        ====================================== */}

        <section className="ecom-case" id="yellow-boutique">

          <div className="ecom-shell">

            <div className="ecom-case-heading">

              <div>
                <span className="ecom-kicker">
                  {t("caseStudy.kicker")}
                </span>

                <h2>Yellow Boutique</h2>

                <p>{t("caseStudy.description")}</p>
              </div>

              <a
                className="ecom-btn ecom-btn-secondary"
                href="https://yellowboutique.in/"
                target="_blank"
                rel="noreferrer"
              >
                {t("caseStudy.visitWebsite")} ↗
              </a>

            </div>

            <div className="ecom-screenshot-grid">

              <figure className="ecom-shot ecom-shot-wide">

                <Image
                  src="/images/yellow-boutique-admin-dashboard.webp"
                  alt={t("caseStudy.images.dashboardAlt")}
                  width={1897}
                  height={882}
                />

                <figcaption>
                  <strong>{t("caseStudy.images.dashboardTitle")}</strong>
                  <span>{t("caseStudy.images.dashboardDescription")}</span>
                </figcaption>

              </figure>

              <figure className="ecom-shot">

                <Image
                  src="/images/yellow-boutique-product-management.webp"
                  alt={t("caseStudy.images.productAlt")}
                  width={1897}
                  height={894}
                />

                <figcaption>
                  <strong>{t("caseStudy.images.productTitle")}</strong>
                  <span>{t("caseStudy.images.productDescription")}</span>
                </figcaption>

              </figure>

            </div>

            <p className="ecom-image-note">
              {t("caseStudy.imageNote")}
            </p>

          </div>
        </section>

        {/* =====================================
            FEATURES
        ====================================== */}

        <section className="ecom-features ecom-shell">

          <div className="ecom-feature-heading">

            <span className="ecom-kicker">
              {t("features.kicker")}
            </span>

            <h2>
              {t("features.headingStart")}
              <br />
              <span>{t("features.headingHighlight")}</span>
            </h2>

          </div>

          <div className="ecom-feature-columns">

            <div className="ecom-feature-column">

              <div className="ecom-feature-title">
                <span>01</span>

                <div>
                  <h3>{t("features.customerTitle")}</h3>
                  <p>{t("features.customerDescription")}</p>
                </div>
              </div>

              {customerFeatures.map((feature, index) => (
                <article className="ecom-feature-row" key={index}>
                  <span>✓</span>
                  <div>
                    <h4>{feature.title}</h4>
                    <p>{feature.description}</p>
                  </div>
                </article>
              ))}

            </div>

            <div className="ecom-feature-column">

              <div className="ecom-feature-title">
                <span>02</span>

                <div>
                  <h3>{t("features.adminTitle")}</h3>
                  <p>{t("features.adminDescription")}</p>
                </div>
              </div>

              {adminFeatures.map((feature, index) => (
                <article className="ecom-feature-row" key={index}>
                  <span>✓</span>
                  <div>
                    <h4>{feature.title}</h4>
                    <p>{feature.description}</p>
                  </div>
                </article>
              ))}

            </div>

          </div>
        </section>

        {/* =====================================
            ORDER WORKFLOW
        ====================================== */}

        <section className="ecom-workflow">

          <div className="ecom-shell">

            <span className="ecom-kicker">
              {t("workflow.kicker")}
            </span>

            <h2>
              {t("workflow.headingStart")}
              <span>{t("workflow.headingHighlight")}</span>
            </h2>

            <div className="ecom-steps">

              {workflowSteps.map((step, i) => (

                <div className="ecom-step" key={i}>
                  <span>{String(i + 1).padStart(2, "0")}</span>
                  <p>{step}</p>
                </div>

              ))}

            </div>
          </div>
        </section>

        {/* =====================================
            TECHNOLOGY STACK
        ====================================== */}

        <section className="ecom-tech ecom-shell">

          <span className="ecom-kicker">
            {t("technology.kicker")}
          </span>

          <h2>
            {t("technology.headingStart")}
            <span>{t("technology.headingHighlight")}</span>
          </h2>

          <div className="ecom-tech-list">
            {technologies.map((tech) => (
              <span key={tech}>{tech}</span>
            ))}
          </div>

          <p className="ecom-tech-note">
            {t("technology.note")}
          </p>

        </section>

        {/* =====================================
            AI VIRTUAL TRY-ON
        ====================================== */}

        <section className="ecom-tryon">

          <div className="ecom-shell ecom-tryon-inner">

            <div>
              <span className="ecom-kicker">
                {t("tryOn.kicker")}
              </span>

              <h2>
                {t("tryOn.headingStart")}
                <span>{t("tryOn.headingHighlight")}</span>
              </h2>

              <p>{t("tryOn.description")}</p>

              <small>{t("tryOn.disclaimer")}</small>
            </div>

            <div className="ecom-tryon-mark">
              AI<span>+</span>
            </div>

          </div>
        </section>

        {/* =====================================
            FINAL CTA
        ====================================== */}

        <section className="ecom-final-cta">

          <div className="ecom-shell">

            <span className="ecom-kicker">
              {t("finalCta.kicker")}
            </span>

            <h2>{t("finalCta.heading")}</h2>

            <p>{t("finalCta.description")}</p>

            <Link
              href="/#contact"
              className="ecom-btn ecom-btn-primary"
            >
              {t("finalCta.button")}
              <span>↗</span>
            </Link>

          </div>
        </section>

      </main>
    </>
  );
}
