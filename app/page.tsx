
import type { Metadata } from "next";
import Link from "next/link";
import Image from 'next/image'

export const metadata: Metadata = {
  title: "KODIX Technologies | Web Development, AI & Digital Solutions",
  description:
    "KODIX Technologies helps businesses grow with professional website development, custom web applications, e-commerce solutions, AI automation and lead generation.",
  keywords: [
    "Web Development Company",
    "Website Design",
    "Web Application Development",
    "Ecommerce Development",
    "AI Chatbot Development",
    "Lead Generation",
    "KODIX Technologies",
  ],
  openGraph: {
    title: "KODIX Technologies | Innovate. Transform. Grow.",
    description:
      "Technology solutions designed to transform businesses and accelerate growth.",
    url: "https://kodix.co.in",
    siteName: "KODIX Technologies",
    type: "website",
  },
  alternates: {
    canonical: "https://kodix.co.in",
  },
};

const services = [
   {
    number: "01",
    icon: "◇",
    title: "E-Commerce Solutions",
    description:
      "Feature-rich online stores with secure payments, product management and seamless shopping experiences.",
    tags: ["E-Commerce", "Payments", "Admin"],
  },
  {
    number: "02",
    icon: "⌘",
    title: "Website Design & Development",
    description:
      "Modern, responsive and SEO-friendly websites that create a powerful digital presence for your business.",
    tags: ["Next.js", "TypeScript", "SEO"],
  },
  {
    number: "03",
    icon: "▣",
    title: "Web Application Development",
    description:
      "Scalable custom web applications designed to streamline operations and solve real business challenges.",
    tags: ["Node.js", "MySQL", "APIs"],
  },
 
  {
    number: "04",
    icon: "✳",
    title: "AI & Smart Automation",
    description:
      "Intelligent chatbots and automation solutions that improve customer engagement and business efficiency.",
    tags: ["AI Chatbots", "Automation", "RAG"],
  },
  {
    number: "05",
    icon: "↗",
    title: "Lead Generation",
    description:
      "Digital strategies and conversion-focused experiences that help businesses attract quality leads.",
    tags: ["Landing Pages", "CRM", "Analytics"],
  },
  {
    number: "06",
    icon: "◎",
    title: "Digital Transformation",
    description:
      "Technology consulting and digital solutions that help businesses modernize and grow.",
    tags: ["Strategy", "Integration", "Growth"],
  },
];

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

const stats = [
  { value: "01", label: "Understand your vision" },
  { value: "02", label: "Design the right solution" },
  { value: "03", label: "Develop with precision" },
  { value: "04", label: "Launch and grow" },
];

import Navbar from "./components/Navbar";
import EcommerceSection from "./components/EcommerceSection";

export default function Home() {
  return (
    <main>
      {/* NAVBAR */}
      <Navbar/>

      {/* HERO */}
     
<section className="hero-section" id="home">
  <div className="hero-grid-pattern" />
  <div className="hero-glow hero-glow-one" />
  <div className="hero-glow hero-glow-two" />

  <div className="container hero-container">
    <div className="hero-content">
      <div className="eyebrow">
        <span className="eyebrow-dot" />
        DIGITAL SOLUTIONS FOR SMALL BUSINESSES
      </div>

      <h1>
        Online Stores &
        <br />
        Websites for
        <br />
        <span className="gradient-text">
          Small Businesses.
        </span>
      </h1>

      <p className="hero-description">
        Take your business online with professional website design,
        powerful e-commerce stores and intelligent AI chatbots.
        We build digital solutions that help small businesses
        grow, reach more customers and increase sales.
      </p>

      <div className="hero-actions">
        <Link href="#contact" className="btn btn-primary">
          Book a Free Demo <span>↗</span>
        </Link>

        <Link href="#services" className="btn btn-outline">
          Explore Services <span>→</span>
        </Link>
      </div>

      <div className="hero-trust">
        <span className="trust-line" />
        <p>Websites. Online Stores. AI Automation.</p>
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
        <span className="floating-icon orange-icon">🛒</span>
        <div>
          <strong>E-Commerce Stores</strong>
          <small>Sell products online</small>
        </div>
      </div>

      {/* WEBSITE DESIGN */}
      <div className="floating-card card-web">
        <span className="floating-icon navy-icon">⌘</span>
        <div>
          <strong>Website Design</strong>
          <small>Modern & responsive websites</small>
        </div>
      </div>

      {/* AI CHATBOT */}
      <div className="floating-card card-growth">
        <span className="growth-icon">✳</span>
        <div>
          <strong>AI Chatbots</strong>
          <small>Smart customer automation</small>
        </div>
      </div>

      <div className="visual-spark spark-one">✦</div>
      <div className="visual-spark spark-two">✧</div>
    </div>
  </div>

  <div className="container hero-bottom">
    <span>ONLINE STORES</span>
    <i />
    <span>WEB DESIGN</span>
    <i />
    <span>AI CHATBOTS</span>
  </div>
</section>


      {/* INTRO */}
      <section className="intro-section" id="about">
        <div className="container intro-grid">
          <div className="section-label">
            <span className="section-number">01 / ABOUT US</span>
            <span className="label-line" />
          </div>

          <div className="intro-content">
            <h2>
              Technology that moves
              <span className="orange-text"> your business forward.</span>
            </h2>
            <p>
              At KODIX Technologies, we believe technology should do
              more than look good. It should solve problems, simplify
              processes and create opportunities for growth.
            </p>
            <p>
              We combine creative thinking, modern development
              practices and smart technology to build digital
              experiences that make a difference.
            </p>
            <Link href="#contact" className="text-link">
              Discover KODIX <span>→</span>
            </Link>
          </div>

          <div className="intro-highlight">
            {/* <span className="highlight-mark">K.</span> */}
             <Image
    src="/images/kodix-logo.png"
    alt="KODIX Technologies"
    width={190}
    height={65}
    priority
    className="kodix-logo"
  />
            <p>Innovate.</p>
            <p>Transform.</p>
            <p className="orange-text">Grow.</p>
          </div>
        </div>
      </section>

      <EcommerceSection />


      {/* SERVICES */}
      <section className="services-section" id="services">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="section-number">02 / WHAT WE DO</span>
              <h2>Solutions built for <span className="orange-text">what's next.</span></h2>
              <p>
                Everything your business needs to build, connect and grow
                in a digital-first world.
              </p>
            </div>
            <Link href="#contact" className="btn btn-outline-dark">
              Discuss Your Project <span>↗</span>
            </Link>
          </div>

          <div className="services-grid">
            {services.map((service) => (
              <article className="service-card" key={service.number}>
                <div className="service-top">
                  <span className="service-number">{service.number}</span>
                  <span className="service-icon">{service.icon}</span>
                </div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <div className="service-tags">
                  {service.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
                <Link href="#contact" className="service-link" aria-label={`Enquire about ${service.title}`}>
                  <span>Explore solution</span> <span>↗</span>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

    

<section className="why-section">
  <div className="container why-grid">

    <div className="why-content">
      <span className="section-number">03 / WHY KODIX</span>

      <h2>
        We don't just build
        <br />
        technology.
        <br />
        <span className="gradient-text">
          We build possibilities.
        </span>
      </h2>

      <p>
        Great technology starts with understanding your vision.
        We combine creativity, engineering and strategy to create
        digital solutions that move businesses forward.
      </p>

      <div className="why-features">

        <div>
          <span className="feature-check">01</span>
          <p>
            <strong>Strategic Thinking</strong>
            <small>Every solution begins with your business goals.</small>
          </p>
        </div>

        <div>
          <span className="feature-check">02</span>
          <p>
            <strong>Future-Ready Technology</strong>
            <small>Modern architecture built for scalability.</small>
          </p>
        </div>

        <div>
          <span className="feature-check">03</span>
          <p>
            <strong>Performance Driven</strong>
            <small>Speed, usability and SEO at the core.</small>
          </p>
        </div>

        <div>
          <span className="feature-check">04</span>
          <p>
            <strong>Long-Term Partnership</strong>
            <small>Technology that evolves with your business.</small>
          </p>
        </div>

      </div>
    </div>

    <div className="why-visual">

      <div className="premium-orbit">

        <div className="premium-ring ring-outer"></div>
        <div className="premium-ring ring-middle"></div>
        <div className="premium-ring ring-inner"></div>

        <div className="premium-sphere">
          {/* <span>K</span> */}
          <Image
    src="/images/k-logo.png"
    alt="KODIX Technologies"
    width={90}
    height={65}

  />
          <small>KODIX TECHNOLOGIES</small>
        </div>

        <div className="orbit-label orbit-label-one">
          <span>01</span> INNOVATION
        </div>

        <div className="orbit-label orbit-label-two">
          <span>02</span> TECHNOLOGY
        </div>

        <div className="orbit-label orbit-label-three">
          <span>03</span> GROWTH
        </div>

      </div>

      <div className="why-caption">
        <span className="caption-dot"></span>
        <span>Engineering tomorrow, today.</span>
      </div>

    </div>

  </div>
</section>


      {/* TECHNOLOGY */}
      <section className="technology-section" id="technology">
        <div className="container">
          <div className="technology-heading">
            <span className="section-number">04 / OUR TECHNOLOGY</span>
            <h2>Powered by the <span className="orange-text">right technology.</span></h2>
            <p>
              We select modern, proven technologies to create
              reliable and future-ready digital products.
            </p>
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
            <span className="section-number">05 / HOW WE WORK</span>
            <h2>A clear process. <span className="orange-text">Better outcomes.</span></h2>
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
          <span className="section-number">06 / LET'S BUILD SOMETHING</span>
          <h2>
            Have an idea?
            <br />
            Let's make it <span className="gradient-text">happen.</span>
          </h2>
          <p>
            Let's discuss how KODIX Technologies can help transform
            your ideas into meaningful digital solutions.
          </p>
          <a href="mailto:hello@kodix.co.in" className="btn btn-primary">
            Start a Conversation <span>↗</span>
          </a>
          <span className="cta-watermark">KODIX</span>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="site-footer">
        <div className="container footer-main">
          <div className="footer-brand">
            <Link href="/" className="brand footer-logo">
              {/* <span className="brand-symbol">K</span> */}
              {/* <span className="brand-text">
                KODIX
                <small>TECHNOLOGIES</small>
              </span> */}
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
              Innovate. Transform. Grow.
              <br />
              Building digital experiences for tomorrow.
            </p>
          </div>

          <div className="footer-column">
            <h4>Explore</h4>
            <Link href="#about">About Us</Link>
            <Link href="#services">Our Services</Link>
            <Link href="#technology">Technology</Link>
            <Link href="#process">Our Process</Link>
          </div>

          <div className="footer-column">
            <h4>Services</h4>
            <Link href="#services">Web Development</Link>
            <Link href="#services">Web Applications</Link>
            <Link href="#services">E-Commerce</Link>
            <Link href="#services">AI Solutions</Link>
          </div>

          <div className="footer-column">
            <h4>Get in Touch</h4>
            <a href="mailto:hello@kodix.co.in">hello@kodix.co.in</a>
            <Link href="#contact">Start a Project ↗</Link>
          </div>
        </div>

        <div className="container footer-bottom">
          <p>© {new Date().getFullYear()} KODIX Technologies. All rights reserved.</p>
          <p>Innovate. Transform. Grow.</p>
        </div>
      </footer>
    </main>
  );
}
