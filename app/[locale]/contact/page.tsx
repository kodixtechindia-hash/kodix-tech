
"use client";

import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import { useTranslations } from "next-intl";
import { Link } from "../../../i18n/navigation";
import Navbar from "../components/Navbar";
import "./ContactPage.css";

export default function ContactPage() {
  const t = useTranslations("ContactPage");

  const [formData, setFormData] = useState({
    name: "",
    business: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });

  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setLoading(true);
    setStatus("");

    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;

    if (!accessKey) {
      setStatus(t("form.configurationError"));
      setLoading(false);
      return;
    }

    try {
      const payload = {
        access_key: accessKey,
        subject: `New KODIX Enquiry - ${formData.service}`,
        from_name: "KODIX Website Contact Form",
        name: formData.name,
        business: formData.business,
        email: formData.email,
        phone: formData.phone,
        service: formData.service,
        message: formData.message,
        botcheck: "",
      };

      const response = await fetch(
        "https://api.web3forms.com/submit",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify(payload),
        }
      );

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.message || t("form.submitError")
        );
      }

      setStatus("success");

      setFormData({
        name: "",
        business: "",
        email: "",
        phone: "",
        service: "",
        message: "",
      });
    } catch (error) {
      setStatus(
        error instanceof Error
          ? error.message
          : t("form.generalError")
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />

      <main className="contact-page">
        {/* HERO */}
        <section className="contact-hero">
          <div className="contact-glow contact-glow-one" />
          <div className="contact-glow contact-glow-two" />

          <div className="contact-container contact-hero-content">
            <span className="contact-eyebrow">
              {t("hero.eyebrow")}
            </span>

            <h1>
              {t("hero.headingStart")}
              <br />
              {t("hero.headingMiddle")}
              <br />
              <span>{t("hero.headingHighlight")}</span>
            </h1>

            <p>{t("hero.description")}</p>

            <div className="contact-hero-links">
              <a href="#contact-form" className="contact-primary-btn">
                {t("hero.primaryButton")} ↗
              </a>

              <Link href="/ecommerce" className="contact-secondary-btn">
                {t("hero.secondaryButton")} →
              </Link>
            </div>
          </div>
        </section>

        {/* CONTACT CONTENT */}
        <section className="contact-main" id="contact-form">
          <div className="contact-container contact-grid">

            {/* LEFT INFORMATION */}
            <div className="contact-information">
              <span className="contact-label">
                {t("information.label")}
              </span>

              <h2>
                {t("information.headingStart")}
                <span>{t("information.headingHighlight")}</span>
              </h2>

              <p>{t("information.description")}</p>

              <div className="contact-info-list">
                <a
                  href="mailto:hello@kodix.co.in"
                  className="contact-info-card"
                >
                  <span className="contact-info-icon">@</span>
                  <div>
                    <small>{t("information.emailLabel")}</small>
                    <strong>hello@kodix.co.in</strong>
                  </div>
                  <span className="contact-info-arrow">↗</span>
                </a>

                <a
                  href="https://kodix.co.in"
                  target="_blank"
                  rel="noreferrer"
                  className="contact-info-card"
                >
                  <span className="contact-info-icon">⌘</span>
                  <div>
                    <small>{t("information.websiteLabel")}</small>
                    <strong>www.kodix.co.in</strong>
                  </div>
                  <span className="contact-info-arrow">↗</span>
                </a>
              </div>

              <div className="contact-services-box">
                <h3>{t("information.servicesHeading")}</h3>

                <ul>
                  <li>{t("services.website")}</li>
                  <li>{t("services.ecommerce")}</li>
                  <li>{t("services.webApplication")}</li>
                  <li>{t("services.seo")}</li>
                  <li>{t("services.ai")}</li>
                  <li>{t("services.leadGeneration")}</li>
                </ul>
              </div>
            </div>

            {/* ENQUIRY FORM */}
            <div className="contact-form-card">
              <div className="contact-form-heading">
                <span className="contact-label">
                  {t("form.label")}
                </span>
                <h2>{t("form.heading")}</h2>
                <p>{t("form.description")}</p>
              </div>

              {status === "success" && (
                <div className="contact-success" role="status">
                  <strong>
                    {t("form.successTitle")}
                  </strong>
                  <p>
                    {t("form.successDescription")}
                  </p>
                </div>
              )}

              {status && status !== "success" && (
                <div className="contact-error" role="alert">
                  {status}
                </div>
              )}

              <form onSubmit={handleSubmit}>
                {/* Honeypot field for spam protection */}
                <input
                  type="checkbox"
                  name="botcheck"
                  className="hidden"
                  style={{ display: "none" }}
                  tabIndex={-1}
                  autoComplete="off"
                />

                <div className="contact-form-row">
                  <div className="contact-field">
                    <label htmlFor="name">
                      {t("form.nameLabel")}
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      placeholder={t("form.namePlaceholder")}
                      value={formData.name}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="contact-field">
                    <label htmlFor="business">
                      {t("form.businessLabel")}
                    </label>
                    <input
                      id="business"
                      name="business"
                      type="text"
                      placeholder={t("form.businessPlaceholder")}
                      value={formData.business}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                <div className="contact-form-row">
                  <div className="contact-field">
                    <label htmlFor="email">
                      {t("form.emailLabel")}
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      placeholder={t("form.emailPlaceholder")}
                      value={formData.email}
                      onChange={handleChange}
                      required={!formData.phone}
                    />
                  </div>

                  <div className="contact-field">
                    <label htmlFor="phone">
                      {t("form.phoneLabel")}
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      placeholder={t("form.phonePlaceholder")}
                      value={formData.phone}
                      onChange={handleChange}
                      required={!formData.email}
                    />
                  </div>
                </div>

                <div className="contact-field">
                  <label htmlFor="service">
                    {t("form.serviceLabel")}
                  </label>

                  <select
                    id="service"
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    required
                  >
                    <option value="">
                      {t("form.servicePlaceholder")}
                    </option>
                    <option value="Website Design & Development">
                      {t("services.website")}
                    </option>
                    <option value="E-Commerce Development">
                      {t("services.ecommerce")}
                    </option>
                    <option value="Web Application Development">
                      {t("services.webApplication")}
                    </option>
                    <option value="SEO & Digital Growth">
                      {t("services.seo")}
                    </option>
                    <option value="AI Chatbot & Automation">
                      {t("services.ai")}
                    </option>
                    <option value="Lead Generation">
                      {t("services.leadGeneration")}
                    </option>
                    <option value="Other">
                      {t("services.other")}
                    </option>
                  </select>
                </div>

                <div className="contact-field">
                  <label htmlFor="message">
                    {t("form.messageLabel")}
                  </label>

                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    placeholder={t("form.messagePlaceholder")}
                    value={formData.message}
                    onChange={handleChange}
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="contact-submit-btn"
                  disabled={loading}
                >
                  {loading
                    ? t("form.submitting")
                    : t("form.submitButton")}
                  {!loading && <span>↗</span>}
                </button>

                <small className="contact-privacy">
                  {t("form.privacy")}
                </small>
              </form>
            </div>
          </div>
        </section>

        {/* BOTTOM CTA */}
        <section className="contact-bottom">
          <div className="contact-container">
            <h2>{t("bottomCta.heading")}</h2>
            <p>{t("bottomCta.description")}</p>
            <a href="mailto:hello@kodix.co.in">
              hello@kodix.co.in ↗
            </a>
          </div>
        </section>
      </main>
    </>
  );
}
