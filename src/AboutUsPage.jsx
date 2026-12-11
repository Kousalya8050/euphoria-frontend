import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { FaBookOpen, FaComments, FaFlask, FaLink, FaHeart, FaLock, FaSeedling, FaArrowRight } from "react-icons/fa6";
import "./AboutUsPage.css";
import "./Disclaimer.css";
import "./AboutUsModern.css";
import Footer from "./Footer_page";

import aboutUsBanner from "./assets/aboutuspage/aboutUsBanner.png";

// Gallery images
import gridImg1 from "./assets/aboutuspage/gridImg101.png";
import gridImg2 from "./assets/aboutuspage/gridImg20.png";
import gridImg3 from "./assets/aboutuspage/gridImg301.png";
import gridImg4 from "./assets/aboutuspage/gridImg40.png";
import gridImg5 from "./assets/aboutuspage/gridImg501.png";
import gridImg6 from "./assets/aboutuspage/gridImg60.png";
import gridImg7 from "./assets/aboutuspage/gridImg70.png";
import gridImg8 from "./assets/aboutuspage/gridImg801.png";
import gridImg9 from "./assets/aboutuspage/gridImg901.png";
import gridImg10 from "./assets/aboutuspage/gridImg1000.png";
import gridImg11 from "./assets/aboutuspage/gridImg1100.png";
import gridImg12 from "./assets/aboutuspage/gridImg1200.png";
import gridImg13 from "./assets/aboutuspage/gridImg1300.png";
import gridImg14 from "./assets/aboutuspage/gridImg1400.png";
import gridImg15 from "./assets/aboutuspage/gridImg1500.png";
import infoImage1 from "./assets/aboutuspage/infoImage1.png"; // Woman with emoji cards
import infoImage2 from "./assets/aboutuspage/infoImage2.png"; // Meditating silhouette

const galleryImages = [
  gridImg1, gridImg2, gridImg3, gridImg4, gridImg5, gridImg6, gridImg7, gridImg8,
  gridImg9, gridImg10, gridImg11, gridImg12, gridImg13, gridImg14, gridImg15,
];

// Two gallery rows drifting in opposite directions
const galleryRows = [galleryImages.slice(0, 8), galleryImages.slice(7)];

const offerings = [
  {
    Icon: FaComments,
    title: "Forums",
    text: "A place to ask questions, share wins and setbacks, and connect with others who “get it.”",
  },
  {
    Icon: FaBookOpen,
    title: "Blogs",
    text: "Approachable, real-world guidance for stress, anxiety, burnout, communication and connection.",
  },
  {
    Icon: FaFlask,
    title: "Research summaries",
    text: "Papers and summaries that bridge the gap between clinical concepts and daily life.",
  },
  {
    Icon: FaLink,
    title: "Trusted resources",
    text: "Curated links to trusted resources so you can explore further with confidence.",
  },
];

const values = [
  { Icon: FaHeart, label: "Empathy" },
  { Icon: FaLock, label: "Privacy" },
  { Icon: FaComments, label: "Thoughtful discussion" },
  { Icon: FaSeedling, label: "Moving forward" },
];

const AboutUsPage = () => {
  const paragraphText = `We’re committed to keeping MindWork360 supportive, respectful, and constructive. That means we encourage empathy, privacy, and thoughtful discussion—and we prioritize content that helps people move forward (not feel judged, dismissed, or overwhelmed). If you’re sharing, you’ll be met with compassion. If you’re looking for ideas, you’ll find tools and perspectives. And if you’re not ready to post, you’re welcome to simply read and learn at your own pace.`;
  const paragraphTextB = `MindWork360 is for anyone who wants to improve well-being and performance in a healthy way—whether you’re dealing with a specific mental health challenge, trying to build better habits, seeking stronger relationships, or working toward personal or professional growth.`;
  const paragraphText1 = `Over time, we also plan to add access to therapists who may be able to help with mental health concerns, psychotherapy, and improving human performance and relationships, so members can more easily find additional support when they want it.`;
  const paragraphText1b = `MindWork360 is a community and educational platform and does not provide medical advice, diagnosis, or emergency services. If you’re in immediate danger or think you may harm yourself or someone else, please contact your local emergency number right now or reach out to a crisis hotline in your country.`;

  return (
    <div className="about-us-page-container ab-page">
      <Helmet>
        <title>About MindWork360 | Mental Health & Healing Community</title>
        <meta
          name="description"
          content="Learn about MindWork360, a mental health and healing community providing educational articles and videos to help people understand psychology, relationships, and personal growth."
        />
        <link rel="canonical" href="https://mindwork360.com/about" />
      </Helmet>

      <main className="ab-main">
        <h1 className="seo-only">About Us | MindWork360 — Mental Health & Healing Community</h1>
        <h2 className="seo-only">About MindWork360 — Our Mission & Mental Health Community</h2>

        {/* Hero */}
        <section className="ab-hero">
          <div className="ab-hero__text">
            <span className="ab-eyebrow">About us</span>
            <h2 className="ab-hero__title mw-exact-case">
              A Community To Learn, Heal and <em>Grow</em>
            </h2>
            <p className="ab-lead">
              MindWork360 is a community built for people who want to better understand their mental health,
              strengthen their relationships, and improve how they show up in everyday life. We believe meaningful
              change happens when support is practical, honest, and grounded in both lived experience and credible
              information—so you can take the next step with more clarity and less isolation.
            </p>
            <div className="ab-actions">
              <Link to="/blogs" className="ab-btn ab-btn--primary">
                Read the Articles <FaArrowRight aria-hidden="true" />
              </Link>
              <Link to="/videolessons" className="ab-btn ab-btn--ghost">
                Watch Video Lessons
              </Link>
            </div>
          </div>
          <div className="ab-hero__art">
            <div className="ab-hero__disc" aria-hidden="true" />
            <img
              src={aboutUsBanner}
              width="376"
              height="207"
              alt="Team holding emoji faces"
              title="MindWork360 Team"
              className="ab-hero__img"
            />
            <span className="ab-float ab-float--a">Practical</span>
            <span className="ab-float ab-float--b">Honest</span>
            <span className="ab-float ab-float--c">Evidence-informed</span>
          </div>
        </section>

        {/* Moving gallery */}
        <section className="ab-gallery" aria-label="MindWork360 community gallery">
          {galleryRows.map((row, r) => (
            <div className={`ab-gallery__row ${r % 2 ? "ab-gallery__row--reverse" : ""}`} key={r}>
              <div className="ab-gallery__track">
                {[0, 1].map((copy) =>
                  row.map((src, i) => (
                    <figure className="ab-gallery__item" key={`${copy}-${i}`} aria-hidden={copy ? "true" : undefined}>
                      <img
                        src={src}
                        alt={copy ? "" : `MindWork360 mental health community — ${r * 8 + i + 1}`}
                        title={copy ? undefined : `MindWork360 Community — photo ${r * 8 + i + 1}`}
                        loading="lazy"
                      />
                    </figure>
                  ))
                )}
              </div>
            </div>
          ))}
        </section>

        {/* What you'll find */}
        <section className="ab-section">
          <div className="ab-heading">
            <span className="ab-eyebrow">What you’ll find</span>
            <h2 className="ab-title">Many ways to engage, whatever you need today</h2>
            <p className="ab-sub">
              At MindWork360, you’ll find multiple ways to engage depending on what you need today—whether you’re
              managing stress, navigating anxiety, recovering from burnout, or working on communication and connection.
            </p>
          </div>
          <div className="ab-offer">
            {offerings.map(({ Icon, title, text }, i) => (
              <article className="ab-offer__card" key={title} style={{ "--i": i }}>
                <span className="ab-offer__icon">
                  <Icon aria-hidden="true" />
                </span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </section>

        {/* Commitment */}
        <section className="ab-section ab-section--tint">
          <div className="ab-split">
            <div className="ab-split__media">
              <img
                src={infoImage1}
                width="516"
                height="445"
                alt="Woman expressing emotions with cards"
                title="Expressing emotions — mental health awareness"
              />
            </div>
            <div className="ab-split__text">
              <span className="ab-eyebrow">Our commitment</span>
              <h2 className="ab-title">Supportive, respectful and constructive</h2>
              <p>{paragraphText}</p>
              <ul className="ab-values">
                {values.map(({ Icon, label }) => (
                  <li key={label}>
                    <Icon aria-hidden="true" /> {label}
                  </li>
                ))}
              </ul>
              <p className="ab-note">{paragraphTextB}</p>
            </div>
          </div>
        </section>

        {/* Looking ahead */}
        <section className="ab-section">
          <div className="ab-split ab-split--reverse">
            <div className="ab-split__media">
              <img
                src={infoImage2}
                width="516"
                height="467"
                alt="Silhouette of a person meditating at sunset"
                title="Meditation and mindfulness — MindWork360"
              />
            </div>
            <div className="ab-split__text">
              <span className="ab-eyebrow">Looking ahead</span>
              <h2 className="ab-title">More ways to find support</h2>
              <p>{paragraphText1}</p>
              <p className="ab-care">{paragraphText1b}</p>
            </div>
          </div>
        </section>

        {/* Call to action */}
        <section className="ab-cta">
          <div className="ab-cta__inner">
            <div>
              <span className="ab-eyebrow ab-eyebrow--light">Start exploring</span>
              <h2 className="ab-cta__title">
                Understand yourself, <em>one question</em> at a time.
              </h2>
            </div>
            <div className="ab-actions">
              <Link to="/blogs" className="ab-btn ab-btn--gold">
                Browse Articles <FaArrowRight aria-hidden="true" />
              </Link>
              <Link to="/contactus" className="ab-btn ab-btn--light">
                Contact Us
              </Link>
            </div>
          </div>
        </section>

        <div className="disclaimer-section">
          <h2 className="disclaimer-heading">Disclaimer</h2>
          <p className="disclaimer-text">
            MindWork360 is a community and educational platform and does not provide medical advice, diagnosis, or
            emergency services. If you're in immediate danger or think you may harm yourself or someone else, please
            contact your local mental health emergency number right now or reach out to a crisis hotline in your
            country of residence. You can find such resources on our website at{" "}
            <a href="https://www.mindwork360.com" target="_blank" rel="noopener noreferrer">
              www.mindwork360.com
            </a>
          </p>
        </div>
        <Footer />
      </main>
    </div>
  );
};

export default AboutUsPage;
