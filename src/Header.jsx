import React, { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import "./Header.css";
import TherapistSearch from "./TherapistSearch";

import headerLogo from "./assets/header/320px90pxwithoutbackground.png";
import { SOCIAL_LINKS } from "./socialLinks";
import { Butterflies } from "./HomeShared";
import {
  FaHouse, FaCircleInfo, FaNewspaper, FaCirclePlay, FaBookOpen, FaRss,
  FaLayerGroup, FaLifeRing, FaCircleQuestion, FaEnvelope,
} from "react-icons/fa6";

// Desktop bar (≥1100px). Everything else lives in the slide-in menu.
const primaryLinks = [
  { name: "About Us", path: "/about" },
  { name: "Blogs", path: "/blogs" },
  { name: "Video Lessons", path: "/videolessons" },
  { name: "Psychotherapy Types", path: "/psychotherapy" },
  { name: "FAQ", path: "/faq" },
];

const topicLinks = [
  { name: "Mental Health", path: "/mental-health", text: "Anxiety, mood and everyday wellbeing" },
  { name: "Psychology", path: "/psychology", text: "How the mind thinks, learns and decides" },
  { name: "Relationships", path: "/relationships", text: "Love, family, friendship and conflict" },
  { name: "Personal Growth", path: "/personal-growth", text: "Habits, confidence and change" },
  { name: "Therapy & Self-Help", path: "/therapy", text: "Approaches that help you heal" },
  { name: "Health & Lifestyle", path: "/health-lifestyle", text: "Sleep, food, movement and the mind" },
];

const menuGroups = [
  {
    title: "Explore",
    links: [
      { name: "Home", path: "/", Icon: FaHouse },
      { name: "About Us", path: "/about", Icon: FaCircleInfo },
      { name: "Blogs", path: "/blogs", Icon: FaNewspaper },
      { name: "Video Lessons", path: "/videolessons", Icon: FaCirclePlay },
      { name: "Life Lessons", path: "/lifelessons", Icon: FaBookOpen },
      { name: "News", path: "/rss_feeds", Icon: FaRss },
    ],
  },
  {
    title: "Topics",
    chips: true,
    links: topicLinks,
  },
  {
    title: "Get help",
    links: [
      { name: "Psychotherapy Types", path: "/psychotherapy", Icon: FaLayerGroup },
      { name: "How To Get Help", path: "/resources", Icon: FaLifeRing },
      { name: "FAQ", path: "/faq", Icon: FaCircleQuestion },
      { name: "Contact Us", path: "/contactus", Icon: FaEnvelope },
    ],
  },
];

const Chevron = () => (
  <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M6 9l6 6 6-6" />
  </svg>
);

const Arrow = () => (
  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [topicsOpen, setTopicsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();
  const closeBtnRef = useRef(null);
  const menuBtnRef = useRef(null);
  const topicsRef = useRef(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const searchRef = useRef(null);

  const closeMenu = () => setIsMenuOpen(false);
  const topicActive = topicLinks.some((t) => pathname.startsWith(t.path));

  // Close menus on navigation
  useEffect(() => {
    setIsMenuOpen(false);
    setTopicsOpen(false);
    setSearchOpen(false);
  }, [pathname]);

  // Top-nav search popover: focus the field on open; close on outside click / Escape
  // (clicks inside the therapist popup, which renders in a portal, keep it open)
  useEffect(() => {
    if (!searchOpen) return undefined;
    const t = setTimeout(() => searchRef.current?.querySelector("input")?.focus(), 60);
    const onDown = (e) => {
      if (searchRef.current?.contains(e.target) || e.target.closest?.(".tsm-overlay")) return;
      setSearchOpen(false);
    };
    const onKey = (e) => e.key === "Escape" && !document.querySelector(".tsm-overlay") && setSearchOpen(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      clearTimeout(t);
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [searchOpen]);

  // Compact header once the page scrolls
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Topics dropdown: close on outside click / Escape
  useEffect(() => {
    if (!topicsOpen) return undefined;
    const onDown = (e) => {
      if (!topicsRef.current?.contains(e.target)) setTopicsOpen(false);
    };
    const onKey = (e) => e.key === "Escape" && setTopicsOpen(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [topicsOpen]);

  // Side menu: lock page scroll, close on Escape, move focus
  useEffect(() => {
    if (!isMenuOpen) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();
    const onKey = (e) => e.key === "Escape" && setIsMenuOpen(false);
    document.addEventListener("keydown", onKey);
    const menuBtn = menuBtnRef.current;
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKey);
      menuBtn?.focus();
    };
  }, [isMenuOpen]);

  return (
    <>
      {/* Slim top strip (scrolls away; the main bar below stays pinned) */}
      <div className="site-topbar">
        <div className="site-topbar__inner">
          <span className="site-topbar__text">
            <span className="site-topbar__dot" aria-hidden="true" />
            Evidence-informed psychology for everyday life
          </span>
          <div className="site-topbar__right">
            <Link to="/resources" className="site-topbar__link">How To Get Help</Link>
            <span className="site-topbar__divider" aria-hidden="true" />
            <div className="site-topbar__social">
              {SOCIAL_LINKS.map(({ name, path, Icon }) => (
                <a key={name} href={path} target="_blank" rel="noopener noreferrer" aria-label={name} title={name}>
                  <Icon />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
        <div className="site-header__inner">
          <Link to="/" className="site-header__logo" aria-label="MindWork360 home">
            <img
              src={headerLogo}
              alt="MindWork360 Logo"
              title="MindWork360 — Mental Health & Healing Community"
            />
          </Link>

          <nav className="site-header__nav" aria-label="Main">
            {primaryLinks.slice(0, 3).map((l) => (
              <NavLink key={l.path} to={l.path} className={({ isActive }) => (isActive ? "is-active" : "")}>
                {l.name}
              </NavLink>
            ))}

            <div
              className={`site-topics ${topicsOpen ? "is-open" : ""}`}
              ref={topicsRef}
              onMouseEnter={() => setTopicsOpen(true)}
              onMouseLeave={() => setTopicsOpen(false)}
            >
              <button
                type="button"
                className={`site-topics__btn ${topicActive ? "is-active" : ""}`}
                aria-expanded={topicsOpen}
                aria-haspopup="true"
                onClick={() => setTopicsOpen((o) => !o)}
              >
                Topics <Chevron />
              </button>
              <div className="site-topics__panel" role="menu">
                <div className="site-topics__grid">
                  {topicLinks.map((t) => (
                    <Link key={t.path} to={t.path} role="menuitem" className="site-topics__item">
                      <span className="site-topics__name">{t.name}</span>
                      <span className="site-topics__text">{t.text}</span>
                    </Link>
                  ))}
                </div>
                <div className="site-topics__foot">
                  <span>New articles and videos every week.</span>
                  <Link to="/blogs">Browse all articles <Arrow /></Link>
                </div>
              </div>
            </div>

            {primaryLinks.slice(3).map((l) => (
              <NavLink key={l.path} to={l.path} className={({ isActive }) => (isActive ? "is-active" : "")}>
                {l.name}
              </NavLink>
            ))}
          </nav>

          <div className="site-header__actions">
            <div className={"site-header__search" + (searchOpen ? " is-open" : "")} ref={searchRef}>
              <button
                type="button"
                className="site-header__search-btn"
                onClick={() => setSearchOpen((o) => !o)}
                aria-label="Find a therapist by zip code"
                aria-expanded={searchOpen}
                title="Find a therapist"
              >
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <circle cx="11" cy="11" r="7" />
                  <path d="M20 20l-3.5-3.5" />
                </svg>
              </button>
              <div className="site-header__search-pop" aria-hidden={!searchOpen}>
                <p className="site-header__search-label">Find a Therapist</p>
                <TherapistSearch variant="desktop" />
              </div>
            </div>
            <Link to="/contactus" className="site-header__cta">
              Contact Us <Arrow />
            </Link>
            <button
              ref={menuBtnRef}
              type="button"
              className="site-header__menu-btn"
              onClick={() => setIsMenuOpen(true)}
              aria-label="Open menu"
              aria-expanded={isMenuOpen}
              aria-controls="site-drawer"
            >
              <span className="site-header__menu-label">Menu</span>
              <span className="site-header__burger" aria-hidden="true">
                <span />
                <span />
                <span />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Slide-in side menu — a sibling of <header>: its backdrop-filter would otherwise trap position:fixed children */}
      <div className={`site-drawer-overlay ${isMenuOpen ? "is-open" : ""}`} onClick={closeMenu} aria-hidden="true" />
      <aside
        id="site-drawer"
        className={`site-drawer ${isMenuOpen ? "is-open" : ""}`}
        aria-label="Site menu"
        aria-hidden={!isMenuOpen}
      >
        <div className="site-drawer__top">
          {isMenuOpen && <Butterflies preset="menuTop" />}
          <Link to="/" onClick={closeMenu} className="site-drawer__logo">
            <img src={headerLogo} alt="MindWork360" />
          </Link>
          <button
            ref={closeBtnRef}
            type="button"
            className="site-drawer__close"
            onClick={closeMenu}
            aria-label="Close menu"
          >
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>

        <TherapistSearch variant="menu" />

        <div className="site-drawer__body">
          {menuGroups.map((group) => (
            <section className="site-drawer__group" key={group.title}>
              <h2 className="site-drawer__title">{group.title}</h2>
              <div className={group.chips ? "site-drawer__chips" : "site-drawer__links"}>
                {group.links.map((l) => (
                  <NavLink
                    key={l.path}
                    to={l.path}
                    end
                    onClick={closeMenu}
                    className={({ isActive }) => (isActive ? "is-active" : "")}
                  >
                    {group.chips ? (
                      <span className="site-drawer__dot" aria-hidden="true" />
                    ) : (
                      l.Icon && (
                        <span className="site-drawer__icon" aria-hidden="true">
                          <l.Icon />
                        </span>
                      )
                    )}
                    <span className="site-drawer__label">{l.name}</span>
                    {!group.chips && (
                      <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M9 6l6 6-6 6" />
                      </svg>
                    )}
                  </NavLink>
                ))}
              </div>
            </section>
          ))}
        </div>

        <div className="site-drawer__garden" aria-hidden="true">
          {isMenuOpen && <Butterflies preset="menuGarden" />}
          <p className="site-drawer__garden-text">
            Breathe. <em>You're in the right place.</em>
          </p>
        </div>

        <div className="site-drawer__footer">
          <div className="site-drawer__social">
            {SOCIAL_LINKS.map(({ name, path, Icon }) => (
              <a key={name} href={path} target="_blank" rel="noopener noreferrer" aria-label={name} title={name}>
                <Icon />
              </a>
            ))}
          </div>
          <div className="site-drawer__legal">
            <Link to="/privacy-policy" onClick={closeMenu}>Privacy Policy</Link>
            <span aria-hidden="true">·</span>
            <Link to="/terms-of-service" onClick={closeMenu}>Terms of Service</Link>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Header;
