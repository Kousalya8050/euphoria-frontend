import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
// Legacy global stylesheets: this page no longer uses them, but CRA bundles CSS in
// import order and the category pages share these class names.
import "./BlogPage.css";
import "./HomePage.css";
import Footer from "./Footer_page";
import {
  HomeHero,
  HomeSearch,
  QuoteGallery,
  SectionHeading,
  ArticleGrid,
  ArrowIcon,
  useRecentPosts,
  Marquee,
  Butterflies,
  useScrollReveal,
} from "./HomeShared";

import homepage5 from "./assets/homepage/homepage5.png";
import homepage6 from "./assets/homepage/homepage6.png";
import homepage7 from "./assets/homepage/homepage7.png";
import homepage8 from "./assets/homepage/homepage8.png";
import homepage9 from "./assets/homepage/homepage9.png";
import homepage10 from "./assets/homepage/homepage10.png";
import homepage11 from "./assets/homepage/homepage11.png";
import homepage12 from "./assets/homepage/homepage12.png";
import homepage13 from "./assets/homepage/homepage13.png";
import homepage14 from "./assets/homepage/homepage14.png";

const categoriesList = [
  { id: "abnormal-psychology", label: "Abnormal Psychology", imgSrc: homepage5 },
  { id: "abuse", label: "Abuse", imgSrc: homepage6 },
  { id: "addiction", label: "Addiction", imgSrc: homepage7 },
  { id: "ambiverts", label: "Ambiverts", imgSrc: homepage8 },
  { id: "autism", label: "Autism", imgSrc: homepage9 },
  { id: "depression", label: "Depression", imgSrc: homepage10 },
  { id: "eating-disorder", label: "Eating Disorder", imgSrc: homepage11 },
  { id: "family", label: "Family", imgSrc: homepage12 },
  { id: "happiness", label: "Happiness", imgSrc: homepage13 },
  { id: "entertainment", label: "Entertainment", imgSrc: homepage14 },
];

const Icon = ({ d }) => (
  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d={d} />
  </svg>
);

// Drawn from the intro copy: what members find inside MindWork360.
const features = [
  { title: "Member forums", text: "Open, supportive discussion with people who understand.", icon: <Icon d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z" /> },
  { title: "Practical blogs", text: "Clear, everyday insights on mind, mood and relationships.", icon: <Icon d="M4 5h11a3 3 0 0 1 3 3v11H7a3 3 0 0 1-3-3V5zM8 9h6M8 13h6" /> },
  { title: "Research papers", text: "Go deeper with the science behind mental health.", icon: <Icon d="M9 3v6L4 18a2 2 0 0 0 1.8 3h12.4A2 2 0 0 0 20 18l-5-9V3M8 3h8" /> },
  { title: "Trusted resources", text: "Curated links to help when you need it most.", icon: <Icon d="M12 3l8 4v5c0 5-3.5 8-8 9-4.5-1-8-4-8-9V7l8-4zM9 12l2 2 4-4" /> },
];

// How many categories fit one row at the current width (matches the .mw-cats breakpoints).
const rowCount = () => {
  const w = window.innerWidth;
  if (w > 1100) return 5;
  if (w > 992) return 4;
  if (w > 576) return 3;
  return 4; // two rows of two on phones
};

const HomePage = () => {
  const navigate = useNavigate();
  const { posts, loading } = useRecentPosts(5);
  const rootRef = useRef(null);
  useScrollReveal(rootRef);
  const [showAll, setShowAll] = useState(false);
  const [initialVisibleCount, setInitialVisibleCount] = useState(rowCount);

  useEffect(() => {
    const onResize = () => setInitialVisibleCount(rowCount());
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const visibleCategories = showAll ? categoriesList : categoriesList.slice(0, initialVisibleCount);

  const handleCategoryClick = (label) => {
    // src=category tells the results page to change its title
    navigate(`/search?query=${encodeURIComponent(label)}&src=category`);
  };

  return (
    <div className="mw-home" ref={rootRef}>
      <Helmet>
        <title>MindWork360 | Virtual Assistant & Healthcare Support Services</title>
        <meta name="description" content="Partner with MindWork360 for professional virtual assistant, healthcare administration, and business support services designed to increase productivity and growth." />
        <link rel="canonical" href="https://mindwork360.com/" />
      </Helmet>

      {/* Hero */}
      <HomeHero
        eyebrow="Mental health & healing community"
        title={<>A Place to <em>Heal</em>, Learn and Improve Your Life.</>}
        search={<HomeSearch />}
        actions={
          <>
            <button type="button" className="mw-btn mw-btn--light" onClick={() => navigate("/blogs")}>
              Explore Articles <ArrowIcon />
            </button>
            <button type="button" className="mw-btn mw-btn--ghost" onClick={() => navigate("/about")}>
              About Us
            </button>
          </>
        }
      >
        <p>A Mental Health and Healing Community for Those Looking to Heal, Learn and Improve Their Lives.</p>
        <p>We want you to live your best life. Share with someone who you think may benefit from our work.</p>
      </HomeHero>

      <Marquee
        title="Categories"
        items={categoriesList.map((c) => ({
          label: c.label,
          to: `/search?query=${encodeURIComponent(c.label)}&src=category`,
          img: c.imgSrc,
        }))}
      />

      <QuoteGallery />

      {/* Intro */}
      <section className="mw-section mw-has-flutter">
        <Butterflies preset="light" />
        <div className="mw-container mw-split">
          <div>
          <SectionHeading align="left" eyebrow="Welcome" title="A Place To Have Fun, Learn and Heal" />
          <div className="mw-prose">
            <p>
              Welcome to MindWork360—a supportive community for mental health, personal growth, and stronger
              relationships. Whether you’re navigating stress, anxiety, burnout, life transitions, or simply working
              to improve how you feel and function, you’re welcome here.
            </p>
            <p>
              Inside MindWork360, you’ll find member forums for open discussion, blogs with practical insights,
              research papers to deepen understanding, and curated links to trusted resources. Over time, we also
              plan to add access to therapists who may be able to help with mental health concerns, psychotherapy,
              and improving human performance and relationships.
            </p>
          </div>
          <div className="mw-actions">
            <button type="button" className="mw-btn mw-btn--primary" onClick={() => navigate("/about")}>
              Read More <ArrowIcon />
            </button>
          </div>
          </div>
          <div className="mw-features">
            {features.map((f) => (
              <div className="mw-feature" key={f.title}>
                <span className="mw-feature__icon" aria-hidden="true">{f.icon}</span>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="mw-section mw-section--tint">
        <div className="mw-container">
          <SectionHeading
            as="h3"
            eyebrow="Browse by topic"
            title="Categories"
            subtitle="Pick a topic to see related articles and videos."
          />
          <div className="mw-cats">
            {visibleCategories.map((category) => (
              <button
                type="button"
                key={category.id}
                className="mw-cat"
                onClick={() => handleCategoryClick(category.label)}
              >
                <span className="mw-cat__media">
                  <img
                    src={category.imgSrc}
                    alt={`${category.label} — mental health category`}
                    title={`${category.label} — MindWork360`}
                    loading="lazy"
                  />
                </span>
                <span className="mw-cat__label">
                  {category.label}
                  <ArrowIcon />
                </span>
              </button>
            ))}
          </div>
          {categoriesList.length > initialVisibleCount && (
            <div className="mw-center">
              <button type="button" className="mw-btn mw-btn--outline" onClick={() => setShowAll(!showAll)}>
                {showAll ? "View less" : "View all categories"}
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Latest articles */}
      <section className="mw-section mw-section--articles">
        <div className="mw-container mw-container--wide">
          <SectionHeading
            eyebrow="Blog"
            title="Latest Articles"
            subtitle="Practical insights on mental health, relationships and personal growth."
          />
          <ArticleGrid posts={posts} loading={loading} featured />
          <div className="mw-center">
            <button type="button" className="mw-btn mw-btn--outline" onClick={() => navigate("/blogs")}>
              Load More <ArrowIcon />
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default HomePage;
