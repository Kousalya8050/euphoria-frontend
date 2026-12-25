import React from "react";
import { Link } from "react-router-dom";
import "./Footer_page.css";
import footerLogo from "./assets/320x90(1).png";
import { SOCIAL_LINKS } from "./socialLinks";
import { Butterflies } from "./HomeShared";

const columns = [
  {
    title: "Explore",
    links: [
      { name: "Home", path: "/" },
      { name: "About Us", path: "/about" },
      { name: "Blogs", path: "/blogs" },
      { name: "Video Lessons", path: "/videolessons" },
      { name: "Life Lessons", path: "/lifelessons" },
      { name: "News", path: "/rss_feeds" },
    ],
  },
  {
    title: "Topics",
    links: [
      { name: "Mental Health", path: "/mental-health" },
      { name: "Psychology", path: "/psychology" },
      { name: "Relationships", path: "/relationships" },
      { name: "Personal Growth", path: "/personal-growth" },
      { name: "Therapy & Self-Help", path: "/therapy" },
      { name: "Health & Lifestyle", path: "/health-lifestyle" },
    ],
  },
  {
    title: "Support",
    links: [
      { name: "Psychotherapy Types", path: "/psychotherapy" },
      { name: "Resources", path: "/resources" },
      { name: "FAQ", path: "/faq" },
      { name: "Contact Us", path: "/contactus" },
      { name: "Partner With Us", path: "/partner" },
    ],
  },
];

const ArrowUp = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    style={{ transform: "rotate(-90deg)" }}
  >
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

const scrollToTop = () => {
  const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
};

const Footer = () => (
  <footer className="site-footer">
    <Butterflies preset="footer" />
    <div className="site-footer__inner">
      <div className="site-footer__brand">
        <Link to="/" aria-label="MindWork360 home">
          <img
            src={footerLogo}
            alt="MindWork360 Logo"
            title="MindWork360 — Mental Health & Healing Community"
            className="site-footer__logo"
          />
        </Link>
        <p className="site-footer__tagline">
          Evidence-informed articles and videos to help you understand how you think, feel and behave.
        </p>
        <div className="site-footer__social">
          {SOCIAL_LINKS.map(({ name, path, Icon }) => (
            <a key={name} href={path} target="_blank" rel="noopener noreferrer" aria-label={name} title={name}>
              <Icon />
            </a>
          ))}
        </div>
      </div>

      {columns.map((col) => (
        <nav className="site-footer__col" key={col.title} aria-label={col.title}>
          <h2 className="site-footer__heading">{col.title}</h2>
          <ul>
            {col.links.map((l) => (
              <li key={l.path}>
                <Link to={l.path}>{l.name}</Link>
              </li>
            ))}
          </ul>
        </nav>
      ))}
    </div>

    <div className="site-footer__bar">
      <div className="site-footer__bar-inner">
        <span>© {new Date().getFullYear()} MindWork360. All rights reserved.</span>
        <div className="site-footer__legal">
          <Link to="/privacy-policy">Privacy Policy</Link>
          <Link to="/terms-of-service">Terms of Service</Link>
          <button type="button" className="site-footer__top" onClick={scrollToTop}>
            Back to top <ArrowUp />
          </button>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
