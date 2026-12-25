import React, { useRef } from "react";
import { useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
// Legacy global stylesheets: this page no longer uses them, but CRA bundles CSS in
// import order and other pages (e.g. LandingPage's .hero-section) depend on them.
import "./BlogPage.css";
import "./VideoLessonsPage.css";
import "./FAQPage.css";
import "./HomePageNew.css";
import Footer from "./Footer_page";
import {
  HomeHero,
  HomeSearch,
  QuoteGallery,
  SectionHeading,
  ArticleList,
  VideoGrid,
  FaqList,
  ArrowIcon,
  useRecentPosts,
  Marquee,
  Butterflies,
  useScrollReveal,
} from "./HomeShared";

// Pillar card images (placeholder — reusing existing fallback imagery until dedicated pillar photography is ready)
import mentalHealthImg from "./assets/rss-fallback-resized/mental-health/1.jpg";
import psychologyImg from "./assets/rss-fallback-resized/cognition/1.jpg";
import relationshipsImg from "./assets/rss-fallback-resized/sex-and-relationship/1.jpg";
import personalGrowthImg from "./assets/rss-fallback-resized/regulation/1.jpg";
import therapyImg from "./assets/rss-fallback-resized/therapy/1.jpg";
import healthLifestyleImg from "./assets/rss-fallback-resized/health/1.jpg";
// Ticker pictures: close-up, simple images that read well inside a small circle
import tkMental from "./assets/rss-fallback-resized/mental-health/10.jpg";
import tkPsych from "./assets/rss-fallback-resized/cognition/2.jpg";
import tkRel from "./assets/rss-fallback-resized/sex-and-relationship/10.jpg";
import tkGrowth from "./assets/video_lessonspage/video_lesson1.png";
import tkTherapy from "./assets/rss-fallback-resized/therapy/18.jpg";
import tkHealth from "./assets/rss-fallback-resized/diet-and-nutrition/9.jpg";
import tkEmotion from "./assets/rss-fallback-resized/mental-health/1.jpg";
import tkMindful from "./assets/rss-fallback-resized/mental-health/8.jpg";
import tkVideo from "./assets/rss-fallback-resized/mental-health/6.jpg";

const pillarsList = [
  { id: "mental-health", label: "Mental Health", imgSrc: mentalHealthImg, path: "/mental-health" },
  { id: "psychology", label: "Psychology", imgSrc: psychologyImg, path: "/psychology" },
  { id: "relationships", label: "Relationships", imgSrc: relationshipsImg, path: "/relationships" },
  { id: "personal-growth", label: "Personal Growth", imgSrc: personalGrowthImg, path: "/personal-growth" },
  { id: "therapy-self-help", label: "Therapy & Self-Help", imgSrc: therapyImg, path: "/therapy" },
  { id: "health-lifestyle", label: "Health & Lifestyle", imgSrc: healthLifestyleImg, path: "/health-lifestyle" },
];

// Moving ticker under the hero — each topic links to its page.
const topicTicker = [
  { label: "Mental Health", to: "/mental-health", img: tkMental },
  { label: "Psychology", to: "/psychology", img: tkPsych },
  { label: "Relationships", to: "/relationships", img: tkRel },
  { label: "Personal Growth", to: "/personal-growth", img: tkGrowth },
  { label: "Therapy & Self-Help", to: "/therapy", img: tkTherapy },
  { label: "Health & Lifestyle", to: "/health-lifestyle", img: tkHealth },
  { label: "Emotional Intelligence", to: "/blogs", img: tkEmotion },
  { label: "Mindfulness", to: "/blogs", img: tkMindful },
  { label: "Video Lessons", to: "/videolessons", img: tkVideo },
];

const questions = [
  "Why do I think this way?",
  "Why do relationships sometimes feel so complicated?",
  "Why do certain habits seem impossible to change?",
  "How can I become happier, calmer, or more confident?",
];

const homeFaqs = [
  {
    question: "What is MindWork360?",
    answer: "MindWork360 is an educational website that helps you understand psychology, mental health, relationships, personal growth, and healthy living through easy-to-understand articles and videos.",
  },
  {
    question: "Who is MindWork360 for?",
    answer: "MindWork360 is for anyone who wants to understand themselves better, build healthier relationships, improve their well-being, or learn more about how the mind works.",
  },
  {
    question: "What topics can I learn about on MindWork360?",
    answer: "You can explore topics related to mental health, psychology, relationships, personal growth, therapy and self-help, and health and lifestyle.",
  },
  {
    question: "Where does the information on MindWork360 come from?",
    answer: "Our content is created using reliable sources, psychological concepts, and evidence-informed information, presented in a simple and practical way for everyday readers.",
  },
  {
    question: "Does MindWork360 have videos?",
    answer: "Yes. Along with articles, we also create videos to make learning about psychology, mental health, relationships, and personal growth more engaging and accessible.",
  },
  {
    question: "Is MindWork360 a substitute for therapy?",
    answer: "No. Our articles and videos are for education and self-understanding, not diagnosis or treatment. If you are struggling, please reach out to a qualified mental health professional — our Resources page can help you find support.",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: homeFaqs.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: { "@type": "Answer", text: item.answer },
  })),
};

const HomePageNew = () => {
  const navigate = useNavigate();
  const { posts, loading } = useRecentPosts(5);
  const rootRef = useRef(null);
  useScrollReveal(rootRef);

  return (
    <div className="mw-home" ref={rootRef}>
      <Helmet>
        <title>MindWork360 | Understand How You Think, Feel and Behave</title>
        <meta name="description" content="MindWork360 helps you understand the psychology behind everyday life through evidence-informed articles and practical insights on mental health, relationships, and personal growth." />
        <link rel="canonical" href="https://mindwork360.com/" />
        <script type="application/ld+json">{JSON.stringify(faqJsonLd)}</script>
      </Helmet>

      {/* Hero */}
      <HomeHero
        eyebrow="Psychology for everyday life"
        title={<>Understand Why You <em>Think, Feel</em> and Behave the Way You Do.</>}
        search={<HomeSearch />}
        actions={
          <>
            <button type="button" className="mw-btn mw-btn--light" onClick={() => navigate("/blogs")}>
              Explore Articles <ArrowIcon />
            </button>
            <button type="button" className="mw-btn mw-btn--ghost" onClick={() => navigate("/videolessons")}>
              Watch Videos
            </button>
          </>
        }
      >
        <p>
          How can I improve my relationships? Why do I feel the way I do? Why do some arguments stay with us long after they're over? Why are some habits so hard to break?
          Why do I feel empty all the time? MindWork360 helps you understand the psychology behind everyday life through evidence-informed
          articles and practical insights you can actually relate to.
        </p>
      </HomeHero>

      <Marquee items={topicTicker} />

      <QuoteGallery />

      {/* Every Journey Begins With a Question */}
      <section className="mw-section mw-has-flutter">
        <Butterflies preset="light" />
        <div className="mw-container mw-split">
          <div>
            <SectionHeading align="left" eyebrow="Start here" title="Every Journey Begins With a Question" />
            <div className="mw-prose">
              <p>Questions like these are something we all ask at different stages of life.</p>
              <p>
                At MindWork360, you'll find practical, evidence-informed insights that help you understand your
                thoughts, emotions, relationships, and everyday experiences. Whether you're looking for answers, a
                fresh perspective, or practical ways to improve your everyday life, we're here to help you explore,
                learn, and grow.
              </p>
            </div>
          </div>
          <ul className="mw-questions">
            {questions.map((q) => (
              <li className="mw-question" key={q}>
                <span className="mw-question__mark" aria-hidden="true">?</span>
                {q}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Find the Answers You're Looking For — categories */}
      <section className="mw-section mw-section--tint">
        <div className="mw-container">
          <SectionHeading
            eyebrow="Categories"
            title="Find the Answers You're Looking For"
            subtitle="Understanding yourself is a journey that grows with every question you ask. Choose a topic that interests you and explore practical, easy-to-understand content designed to help you learn, reflect, and grow."
          />
          <div className="mw-topics">
            {pillarsList.map((pillar) => (
              <button type="button" key={pillar.id} className="mw-topic" onClick={() => navigate(pillar.path)}>
                <img src={pillar.imgSrc} alt={`${pillar.label} — MindWork360`} title={pillar.label} loading="lazy" />
                <span className="mw-topic__label">
                  {pillar.label}
                  <span className="mw-topic__arrow"><ArrowIcon /></span>
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Latest articles + videos, side by side */}
      <section className="mw-section mw-section--articles mw-duo">
        <div className="mw-container mw-container--wide mw-duo__grid">
          <div className="mw-duo__articles">
            <SectionHeading
              align="left"
              eyebrow="Blog"
              title="Explore Our Latest Articles"
              subtitle="Discover practical insights on mental health, psychology, relationships, personal growth, and healthy living."
            />
            <ArticleList posts={posts} loading={loading} />
            <div className="mw-duo__more">
              <button type="button" className="mw-btn mw-btn--outline" onClick={() => navigate("/blogs")}>
                View All Articles <ArrowIcon />
              </button>
            </div>
          </div>

          <div className="mw-duo__videos">
            <SectionHeading
              align="left"
              eyebrow="Video lessons"
              title="Learn Through Videos"
              subtitle="Explore videos that simplify psychology, mental health, relationships, and personal growth into practical insights you can understand and apply in everyday life."
            />
            <VideoGrid limit={4} layout="stack" />
            <div className="mw-duo__more">
              <button type="button" className="mw-btn mw-btn--outline" onClick={() => navigate("/videolessons")}>
                View All Videos <ArrowIcon />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Keep Exploring What Makes Us Human */}
      <section className="mw-section">
        <div className="mw-container">
          <div className="mw-callout">
            <Butterflies preset="gold" />
            <h2>Keep Exploring What Makes Us Human</h2>
            <p>Every experience has something to teach us about ourselves.</p>
            <p>
              Whether it's understanding our emotions, building stronger relationships, changing old habits, or
              finding new ways to grow, every topic offers an opportunity to learn, reflect, and see life from a
              different perspective.
            </p>
            <p>Wherever your curiosity takes you next, we're here to help you explore it.</p>
            <div className="mw-hero__actions">
              <button type="button" className="mw-btn mw-btn--light" onClick={() => navigate("/about")}>
                About MindWork360 <ArrowIcon />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="mw-section mw-section--faq">
        <div className="mw-container mw-container--wide">
          <SectionHeading eyebrow="FAQ" title="Frequently Asked Questions" />
          <FaqList items={homeFaqs} columns={2} />
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default HomePageNew;
