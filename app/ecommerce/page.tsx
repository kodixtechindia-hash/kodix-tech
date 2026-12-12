
import Image from "next/image";
import Link from "next/link";
import Navbar from "../components/Navbar";
import "./EcommercePage.css";

const customerFeatures = [
  ["Home page", "Promotional banners, featured products, categories and special offers."],
  ["Product catalogue", "Product listings with category browsing, filters and sorting."],
  ["Product details", "Product photos, descriptions, pricing, sizes and availability."],
  ["Customer accounts", "Registration, login, Google login, forgot password and OTP verification."],
  ["Guest shopping", "Let customers browse and place orders without creating an account."],
  ["Cart and wishlist", "Add products, update quantities, remove items and save favourites."],
  ["Address management", "Add, edit, delete and select delivery addresses."],
  ["Checkout and payments", "Order summary, delivery charges, discounts, Razorpay and Cash on Delivery."],
  ["Orders and tracking", "Order history, order details, confirmation and shipment status."],
  ["Offers", "Discounted pricing, bulk discounts and special promotions."],
];

const adminFeatures = [
  ["Dashboard & analytics", "Sales overview, order statistics and revenue reporting."],
  ["Product management", "Add, edit, delete and view products."],
  ["Product images & status", "Upload multiple product images and enable or disable products."],
  ["Category management", "Create, update and remove product categories."],
  ["Order management", "View orders, customer details and update order status."],
  ["Payments & COD", "Review payment methods, payment status and Cash on Delivery orders."],
  ["Billing & invoices", "Manage order billing and invoice information."],
  ["Courier management", "Add courier details and shipment tracking numbers."],
  ["Revenue management", "Review revenue and sales information."],
  ["Offers & promotions", "Create, edit and remove bulk percentage discounts and special offers."],
];

const technologies = [
  "Angular",
  "Core PHP",
  "MySQL",
  "Razorpay",
  "JWT / OTP",
  "GoDaddy cPanel",
];

export default function EcommercePage() {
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
                E-COMMERCE DEVELOPMENT
              </span>

              <h1>
                Build Your
                <br />
                Online Store.
                <br />
                <span>Sell More. Grow Faster.</span>
              </h1>

              <p>
                Launch a powerful online store with custom design,
                smart product management, secure payments and
                seamless order management. Everything your
                business needs to sell online.
              </p>

              <div className="ecom-hero-actions">

                <Link
                  href="/#contact"
                  className="ecom-btn ecom-btn-primary"
                >
                  Book a Free Demo
                  <span>↗</span>
                </Link>

                <a
                  href="#yellow-boutique"
                  className="ecom-btn ecom-btn-secondary"
                >
                  View Our Work
                  <span>↓</span>
                </a>

              </div>

              <div className="ecom-proof-line">
                <span>ONLINE STORES</span>
                <b />
                <span>SMART MANAGEMENT</span>
                <b />
                <span>SECURE CHECKOUT</span>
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
                      E-COMMERCE PLATFORM
                    </span>
                    <h3>Your Store Dashboard</h3>
                  </div>

                  <span className="ecom-live-dot" />
                </div>

                <div className="ecom-store-preview">

                  <div className="ecom-store-top">
                    <span className="ecom-store-logo">K</span>
                    <strong>YOUR STORE</strong>
                    <span className="ecom-store-menu">☰</span>
                  </div>

                  <div className="ecom-store-banner">
                    <span>DISCOVER SOMETHING NEW</span>
                    <h3>Everything you love, in one place.</h3>
                    <div className="ecom-store-banner-button">
                      EXPLORE STORE ↗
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
                    <span>PRODUCTS</span>
                    <span>CART</span>
                    <span>CHECKOUT</span>
                  </div>

                </div>

              </div>

              {/* FLOATING CARDS */}

              <div className="ecom-floating-info ecom-floating-orders">
                <span className="ecom-floating-icon orange-bg">▤</span>
                <div>
                  <strong>Order Management</strong>
                  <small>Manage orders easily</small>
                </div>
              </div>

              <div className="ecom-floating-info ecom-floating-payment">
                <span className="ecom-floating-icon navy-bg">₹</span>
                <div>
                  <strong>Secure Payments</strong>
                  <small>Online payments & COD</small>
                </div>
              </div>

              <div className="ecom-floating-info ecom-floating-products">
                <span className="ecom-floating-icon amber-bg">▦</span>
                <div>
                  <strong>Product Management</strong>
                  <small>Products, stock & offers</small>
                </div>
              </div>

              <span className="ecom-hero-spark ecom-spark-one">✦</span>
              <span className="ecom-hero-spark ecom-spark-two">✧</span>

            </div>

          </div>

          <div className="ecom-shell ecom-hero-bottom">
            <span>DESIGN</span>
            <i />
            <span>DEVELOPMENT</span>
            <i />
            <span>GROWTH</span>
          </div>

        </section>

        {/* =====================================
            INTRO SECTION
        ====================================== */}

        <section className="ecom-intro ecom-shell">

          <span className="ecom-kicker">
            A COMPLETE E-COMMERCE SOLUTION
          </span>

          <h2>
            Everything you need to
            <span> sell online.</span>
          </h2>

          <p className="ecom-section-lead">
            From product discovery to order fulfilment, create a smooth
            experience for customers and a manageable workflow for your team.
          </p>

          <div className="ecom-capability-grid">

            <article>
              <span>01</span>
              <h3>Customer storefront</h3>
              <p>
                A responsive shopping experience that helps customers
                discover products and complete purchases.
              </p>
            </article>

            <article>
              <span>02</span>
              <h3>Admin management</h3>
              <p>
                Manage products, categories, stock, orders, billing
                and promotions from one place.
              </p>
            </article>

            <article>
              <span>03</span>
              <h3>Checkout & payments</h3>
              <p>
                Support online payment and Cash on Delivery with
                clear order confirmation steps.
              </p>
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
                  SELECTED E-COMMERCE PROJECT
                </span>

                <h2>Yellow Boutique</h2>

                <p>
                  A live fashion e-commerce application with a
                  customer shopping experience and an administration panel.
                </p>
              </div>

              <a
                className="ecom-btn ecom-btn-secondary"
                href="https://yellowboutique.in/"
                target="_blank"
                rel="noreferrer"
              >
                Visit Live Website ↗
              </a>

            </div>

            <div className="ecom-screenshot-grid">

              <figure className="ecom-shot ecom-shot-wide">

                <Image
                  src="/images/yellow-boutique-admin-dashboard.webp"
                  alt="Yellow Boutique fashion admin sales analytics dashboard"
                  width={1897}
                  height={882}
                />

                <figcaption>
                  <strong>Admin dashboard & sales analytics</strong>
                  <span>
                    Revenue overview, order statistics and reporting interface.
                  </span>
                </figcaption>

              </figure>

              <figure className="ecom-shot">

                <Image
                  src="/images/yellow-boutique-product-management.webp"
                  alt="Yellow Boutique admin product management screen"
                  width={1897}
                  height={894}
                />

                <figcaption>
                  <strong>Product management</strong>
                  <span>
                    Product catalogue with pricing, offers, stock,
                    status and admin actions.
                  </span>
                </figcaption>

              </figure>

            </div>

            <p className="ecom-image-note">
              Project screenshots supplied by KODIX. Dashboard figures
              are project data, not KODIX-wide performance results.
            </p>

          </div>
        </section>

        {/* =====================================
            FEATURES
        ====================================== */}

        <section className="ecom-features ecom-shell">

          <div className="ecom-feature-heading">

            <span className="ecom-kicker">
              FEATURES & FUNCTIONALITY
            </span>

            <h2>
              Designed for customers.
              <br />
              <span>Controlled by your team.</span>
            </h2>

          </div>

          <div className="ecom-feature-columns">

            <div className="ecom-feature-column">

              <div className="ecom-feature-title">
                <span>01</span>

                <div>
                  <h3>Customer features</h3>
                  <p>
                    A convenient shopping journey from browsing to delivery.
                  </p>
                </div>
              </div>

              {customerFeatures.map(([title, description]) => (
                <article className="ecom-feature-row" key={title}>
                  <span>✓</span>
                  <div>
                    <h4>{title}</h4>
                    <p>{description}</p>
                  </div>
                </article>
              ))}

            </div>

            <div className="ecom-feature-column">

              <div className="ecom-feature-title">
                <span>02</span>

                <div>
                  <h3>Admin features</h3>
                  <p>
                    Tools to operate and manage the online store.
                  </p>
                </div>
              </div>

              {adminFeatures.map(([title, description]) => (
                <article className="ecom-feature-row" key={title}>
                  <span>✓</span>
                  <div>
                    <h4>{title}</h4>
                    <p>{description}</p>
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
              ORDER WORKFLOW
            </span>

            <h2>
              From product browsing to
              <span> order confirmation.</span>
            </h2>

            <div className="ecom-steps">

              {[
                "Browse products",
                "Add to cart or Buy Now",
                "Choose delivery address",
                "Review order & discounts",
                "Pay online or choose COD",
                "Verify payment & place order",
                "Receive confirmation",
                "Track order status",
              ].map((step, i) => (

                <div className="ecom-step" key={step}>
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
            TECHNOLOGY STACK
          </span>

          <h2>
            Built with proven
            <span> technologies.</span>
          </h2>

          <div className="ecom-tech-list">
            {technologies.map((tech) => (
              <span key={tech}>{tech}</span>
            ))}
          </div>

          <p className="ecom-tech-note">
            The technology stack can be tailored to your project requirements.
          </p>

        </section>

        {/* =====================================
            AI VIRTUAL TRY-ON
        ====================================== */}

        <section className="ecom-tryon">

          <div className="ecom-shell ecom-tryon-inner">

            <div>
              <span className="ecom-kicker">
                FUTURE-READY IDEAS
              </span>

              <h2>
                Explore AI-powered
                <span> shopping experiences.</span>
              </h2>

              <p>
                An AI virtual try-on experience has been discussed as
                a potential enhancement for fashion stores. Customers
                could upload a photo, select an item and preview an
                AI-generated look.
              </p>

              <small>
                Virtual try-on is a planned concept, not a confirmed
                live feature of Yellow Boutique.
              </small>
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
              LET'S BUILD YOUR STORE
            </span>

            <h2>
              Ready to take your business online?
            </h2>

            <p>
              Tell us about your products and business.
              We'll help you plan the right e-commerce solution.
            </p>

            <Link
              href="/#contact"
              className="ecom-btn ecom-btn-primary"
            >
              Book a Free Demo
              <span>↗</span>
            </Link>

          </div>
        </section>

      </main>
    </>
  );
}
