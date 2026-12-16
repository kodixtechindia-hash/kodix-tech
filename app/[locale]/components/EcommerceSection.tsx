
"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { Link } from "../../../i18n/navigation";
import "./EcommerceSection.css";

const bars = [35, 55, 42, 70, 50, 85, 62, 95, 72, 100, 78, 90];

const orders = [
  {
    initials: "JD",
    name: "John David",
    id: "#ORD-1024",
    status: "paid",
    type: "normal",
  },
  {
    initials: "AM",
    name: "Anna Martin",
    id: "#ORD-1025",
    status: "pending",
    type: "orange",
  },
  {
    initials: "RK",
    name: "Robert King",
    id: "#ORD-1026",
    status: "paid",
    type: "purple",
  },
];

const stats = [
  { value: 124850 },
  { value: 1248 },
  { value: 856 },
];

export default function EcommerceSection() {
  const t = useTranslations("EcommerceSection");

  const dashboardRef = useRef<HTMLDivElement>(null);

  const [revenue, setRevenue] = useState(0);
  const [totalOrders, setTotalOrders] = useState(0);
  const [customers, setCustomers] = useState(0);
  const [visible, setVisible] = useState(false);

  // Trigger dashboard animations when section enters viewport
  useEffect(() => {
    const element = dashboardRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  // Animate dashboard counters
  useEffect(() => {
    if (!visible) return;

    const duration = 1800;
    const start = performance.now();

    let frame = 0;

    const animate = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);

      setRevenue(Math.floor(stats[0].value * eased));
      setTotalOrders(Math.floor(stats[1].value * eased));
      setCustomers(Math.floor(stats[2].value * eased));

      if (progress < 1) {
        frame = requestAnimationFrame(animate);
      }
    };

    frame = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(frame);
  }, [visible]);

  // Subtle mouse-follow 3D tilt
  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    const card = dashboardRef.current;

    if (
      !card ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const rect = card.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;

    const rotateY = (x - 0.5) * 5;
    const rotateX = (0.5 - y) * 5;

    card.style.setProperty("--tilt-x", `${rotateX}deg`);
    card.style.setProperty("--tilt-y", `${rotateY}deg`);
  };

  const handleMouseLeave = () => {
    const card = dashboardRef.current;
    if (!card) return;

    card.style.setProperty("--tilt-x", "0deg");
    card.style.setProperty("--tilt-y", "0deg");
  };

  return (
    <section className="ecommerce-section" id="ecommerce">
      <div className="ecommerce-container">

        {/* LEFT CONTENT */}

        <div className="ecommerce-content">
          <span className="ecommerce-label">
            <span className="ecommerce-label-dot" />
            {t("label")}
          </span>

          <h2>
            {t("headingStart")}
            <span>{t("headingHighlight")}</span>
          </h2>

          <p className="ecommerce-description">
            {t("description")}
          </p>

          <div className="ecommerce-features">
            <div>
              <span>✓</span>
              {t("features.inventory")}
            </div>

            <div>
              <span>✓</span>
              {t("features.payment")}
            </div>

            <div>
              <span>✓</span>
              {t("features.orders")}
            </div>

            <div>
              <span>✓</span>
              {t("features.analytics")}
            </div>
          </div>

          <div className="ecommerce-actions">
            <Link href="/contact" className="ecommerce-primary-btn">
              {t("primaryButton")} <span>↗</span>
            </Link>

            <Link href="/ecommerce" className="ecommerce-secondary-btn">
              {t("secondaryButton")}
            </Link>
          </div>

          <div className="ecommerce-trust">
            <span className="trust-line" />
            <span>{t("trustText")}</span>
          </div>
        </div>

        {/* RIGHT DASHBOARD */}

        <div className="ecommerce-dashboard-wrap">
          <div className="dashboard-glow" />

          <div
            ref={dashboardRef}
            className={`ecommerce-dashboard ${
              visible ? "dashboard-visible" : ""
            }`}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
          >

            {/* TOP BAR */}

            <div className="dashboard-topbar">
              <div className="dashboard-brand">
                <span className="dashboard-brand-icon">K</span>

                <div>
                  <strong>KODIX COMMERCE</strong>
                  <small>{t("dashboard.storeOverview")}</small>
                </div>
              </div>

              <span className="dashboard-live">
                <i /> {t("dashboard.livePreview")}
              </span>
            </div>

            {/* WELCOME */}

            <div className="dashboard-welcome">
              <div>
                <h3>{t("dashboard.overview")}</h3>
                <p>{t("dashboard.welcome")}</p>
              </div>

              <span className="dashboard-date">
                {t("dashboard.last30Days")}⌄
              </span>
            </div>

            {/* STATISTICS */}

            <div className="dashboard-stats">
              <div className="dashboard-stat">
                <small>{t("dashboard.totalRevenue")}</small>
                <strong>₹{revenue.toLocaleString("en-IN")}</strong>
                <span className="stat-growth">↗ 12.8%</span>
              </div>

              <div className="dashboard-stat">
                <small>{t("dashboard.totalOrders")}</small>
                <strong>{totalOrders.toLocaleString("en-IN")}</strong>
                <span className="stat-growth">↗ 8.4%</span>
              </div>

              <div className="dashboard-stat">
                <small>{t("dashboard.customers")}</small>
                <strong>{customers.toLocaleString("en-IN")}</strong>
                <span className="stat-growth">↗ 15.2%</span>
              </div>
            </div>

            {/* SALES CHART */}

            <div className="dashboard-chart-card">
              <div className="chart-heading">
                <div>
                  <strong>{t("dashboard.salesPerformance")}</strong>
                  <small>{t("dashboard.revenueOverview")}</small>
                </div>

                <span>{t("dashboard.monthly")}⌄</span>
              </div>

              <div className="dashboard-chart">
                <div className="chart-y-labels">
                  <span>₹50k</span>
                  <span>₹30k</span>
                  <span>₹10k</span>
                  <span>₹0</span>
                </div>

                <div className="chart-bars">
                  {bars.map((height, index) => (
                    <div className="chart-bar-wrap" key={index}>
                      <div
                        className="chart-bar"
                        style={
                          {
                            "--bar-height": `${height}%`,
                            "--bar-delay": `${1.1 + index * 0.1}s`,
                          } as React.CSSProperties
                        }
                      />
                    </div>
                  ))}
                </div>
              </div>

              <div className="chart-months">
                <span>{t("months.jan")}</span>
                <span>{t("months.feb")}</span>
                <span>{t("months.mar")}</span>
                <span>{t("months.apr")}</span>
                <span>{t("months.may")}</span>
                <span>{t("months.jun")}</span>
              </div>
            </div>

            {/* ORDERS AND INVENTORY */}

            <div className="dashboard-bottom">
              <div className="dashboard-orders">
                <strong>{t("dashboard.recentOrders")}</strong>

                {orders.map((order, index) => (
                  <div
                    className="order-row"
                    key={order.id}
                    style={
                      {
                        "--order-delay": `${1.6 + index * 0.15}s`,
                      } as React.CSSProperties
                    }
                  >
                    <span className={`order-avatar ${order.type}`}>
                      {order.initials}
                    </span>

                    <div>
                      <b>{order.name}</b>
                      <small>{order.id}</small>
                    </div>

                    <span
                      className={`order-status ${
                        order.status === "pending" ? "pending" : ""
                      }`}
                    >
                      {t(`dashboard.orderStatus.${order.status}`)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="dashboard-inventory">
                <strong>{t("dashboard.inventory")}</strong>

                <div className="inventory-number">
                  248 <small>{t("dashboard.products")}</small>
                </div>

                <div className="inventory-progress">
                  <span />
                </div>

                <small>{t("dashboard.stockAvailability")}</small>

                <div className="inventory-alert">
                  <span>!</span> {t("dashboard.lowStock")}
                </div>
              </div>
            </div>
          </div>

          {/* FLOATING NOTIFICATION */}

          <div
            className={`dashboard-float-card ${
              visible ? "float-visible" : ""
            }`}
          >
            <span className="float-icon">↗</span>

            <div>
              <strong>{t("dashboard.salesGrowing")}</strong>
              <small>{t("dashboard.storePerforming")}</small>
            </div>
          </div>

          <div className="dashboard-orbit-dot orbit-dot-one" />
          <div className="dashboard-orbit-dot orbit-dot-two" />
        </div>
      </div>
    </section>
  );
}
