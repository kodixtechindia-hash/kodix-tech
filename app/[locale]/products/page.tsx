
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { Link } from "../../../i18n/navigation";
import Navbar from "../components/Navbar";
import "./ProductsPage.css";

type Product = {
  number: string;
  icon: string;
  title: string;
  description: string;
  features: string[];
  href: string;
  button: string;
  featured?: boolean;
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({
    locale,
    namespace: "ProductsPage",
  });

  return {
    title: t("metaTitle"),
    description: t("metaDescription"),
    alternates: {
      canonical: `https://kodix.co.in/${locale}/products`,
      languages: {
        en: "https://kodix.co.in/en/products",
        ta: "https://kodix.co.in/ta/products",
      },
    },
  };
}

export default async function ProductsPage() {
  const t = await getTranslations("ProductsPage");

  const products: Product[] = [
    {
      number: "01",
      icon: "🛒",
      title: t("ecommerce.title"),
      description: t("ecommerce.description"),
      features: t.raw("ecommerce.features"),
      href: "/ecommerce",
      button: t("learnMore"),
      featured: true,
    },
    {
      number: "02",
      icon: "🏨",
      title: t("hotel.title"),
      description: t("hotel.description"),
      features: t.raw("hotel.features"),
      href: "/hotel-booking",
      button: t("learnMore"),
    },
    {
      number: "03",
      icon: "🤖",
      title: t("aiChatbot.title"),
      description: t("aiChatbot.description"),
      features: t.raw("aiChatbot.features"),
      href: "/ai-chatbot",
      button: t("learnMore"),
    },
    {
      number: "04",
      icon: "💬",
      title: t("Chatbot.title"),
      description: t("Chatbot.description"),
      features: t.raw("Chatbot.features"),
      href: "/chatbot",
      button: t("learnMore"),
    },
  ];

  return (
    <>
      <Navbar />

      <main className="kodix-products-page">

        {/* HERO SECTION */}
        <section className="kodix-products-hero">
          <div className="kodix-products-hero-content">

            <span className="kodix-products-eyebrow">
              {t("eyebrow")}
            </span>

            <h1>
              {t("heroTitle")}
              <span>{t("heroHighlight")}</span>
            </h1>

            <p>{t("heroDescription")}</p>

            <div className="kodix-products-hero-actions">
              <a href="#all-products" className="kodix-products-primary-btn">
                {t("exploreProducts")} <span>↗</span>
              </a>

              <Link
                href="/contact"
                className="kodix-products-secondary-btn"
              >
                {t("getInTouch")}
              </Link>
            </div>

          </div>

          <div className="kodix-products-hero-visual">
            <div className="kodix-products-orbit kodix-products-orbit-one" />
            <div className="kodix-products-orbit kodix-products-orbit-two" />

            <div className="kodix-products-hero-center">
              <span> K </span>
              <strong>KODIX</strong>
              <small>{t("heroVisualLabel")}</small>
            </div>

            <div className="kodix-floating-product kodix-floating-one">
              🛒
            </div>

            <div className="kodix-floating-product kodix-floating-two">
              🏨
            </div>

            <div className="kodix-floating-product kodix-floating-three">
              🤖
            </div>

            <div className="kodix-floating-product kodix-floating-four">
              💬
            </div>
          </div>
        </section>

        {/* PRODUCTS SECTION */}
        <section
          className="kodix-products-list-section"
          id="all-products"
        >
          <div className="kodix-products-section-heading">
            <span>{t("sectionEyebrow")}</span>

            <h2>
              {t("sectionTitle")}
              <span>{t("sectionHighlight")}</span>
            </h2>

            <p>{t("sectionDescription")}</p>
          </div>

          <div className="kodix-products-grid">

            {products.map((product) => (
              <article
                className={`kodix-product-card ${
                  product.featured ? "kodix-product-featured" : ""
                }`}
                key={product.number}
              >
                <div className="kodix-product-card-top">
                  <span className="kodix-product-number">
                    {product.number}
                  </span>

                  <span className="kodix-product-icon">
                    {product.icon}
                  </span>
                </div>

                <h3>{product.title}</h3>

                <p className="kodix-product-description">
                  {product.description}
                </p>

                <div className="kodix-product-divider" />

                <h4>{t("featuresTitle")}</h4>

                <ul>
                  {product.features.map((feature, index) => (
                    <li key={index}>
                      <span className="kodix-feature-check">✓</span>
                      {feature}
                    </li>
                  ))}
                </ul>

                <Link
                  href={product.href}
                  className="kodix-product-learn-btn"
                >
                  {product.button}
                  <span>↗</span>
                </Link>
              </article>
            ))}

          </div>
        </section>

        {/* CTA SECTION */}
        <section className="kodix-products-cta">
          <div>
            <span>{t("ctaEyebrow")}</span>

            <h2>{t("ctaTitle")}</h2>

            <p>{t("ctaDescription")}</p>
          </div>

          <Link href="/contact" className="kodix-products-cta-btn">
            {t("ctaButton")} <span>↗</span>
          </Link>
        </section>

      </main>
    </>
  );
}
