import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import "./HomePage.css";
import "./FAQPage.css";
import "./MentalHealthPage.css";
import "./TopicModern.css";
import Footer from "./Footer_page";
import { withLocalImage } from "./HomeShared";
import { TopicHero, TopicHead, TopicFaq, TopicCta } from "./TopicShared";
import {
  FaArrowRight,
  FaPhone,
  FaCloudRain,
  FaHandHoldingHeart,
  FaLightbulb,
  FaRoute,
  FaSeedling,
  FaShoePrints,
  FaSun,
  FaUsers,
} from "react-icons/fa6";
import mhBanner from "./assets/banner_images/11.jpeg";

const API_URL =
  window.location.hostname === "localhost"
    ? "http://localhost:3000"
    : "https://euphoria-backend-oii0.onrender.com";

const CATEGORY_NAME = "Mental Health";

const everydayLifeCards = [
  {
    title: "Mental Health Is for Everyone",
    text: "Everyone has mental health, and it changes throughout different stages of life.",
  },
  {
    title: "It Shapes Daily Life",
    text: "Mental health affects your thoughts, emotions, relationships, and everyday decisions.",
  },
  {
    title: "Healthy Habits Help",
    text: "Regular sleep, exercise, and simple mental health exercises can improve your emotional well-being.",
  },
  {
    title: "Challenges Are Common",
    text: "Stress, anxiety, and other mental health conditions can affect anyone at any stage of life.",
  },
  {
    title: "Support Is Available",
    text: "A mental health professional or mental health therapist can help when challenges become difficult to manage.",
  },
  {
    title: "Awareness Makes a Difference",
    text: "Mental health awareness helps reduce stigma and encourages people to seek support sooner.",
  },
  {
    title: "Small Steps Count",
    text: "Simple mental health tips, practiced consistently, can make a meaningful difference over time.",
  },
  {
    title: "Everyone's Journey Is Different",
    text: "Every person's mental health is unique, and seeking help is a sign of strength, not weakness.",
  },
];

const journeySteps = [
  {
    title: "Understand",
    text: "Mental health is more than the absence of illness. It influences how you think, feel, behave, and cope with everyday life. Learning the basics is the first step toward building greater mental health awareness and understanding what supports your well-being.",
  },
  {
    title: "Recognise",
    text: "Recognising early signs such as ongoing stress, anxiety, low mood, or emotional exhaustion can help you respond sooner. Learning about common mental health conditions and mental health disorders also makes it easier to understand what you or someone close to you may be experiencing.",
  },
  {
    title: "Support",
    text: "Supporting your mental health can be as simple as building healthier habits, practising mental health exercises, or seeking guidance from a mental health professional or mental health therapist when you need additional support.",
  },
  {
    title: "Grow",
    text: "Good mental health is an ongoing journey rather than a destination. By following practical mental health tips, building healthy routines, and continuing to improve your mental health awareness, you can strengthen your emotional well-being over time.",
  },
];

const feelingsTiles = [
  {
    quote: "Why do I worry about everything?",
    caption: "Sometimes even small situations can feel overwhelming and increase anxiety.",
  },
  {
    quote: "I can't stop overthinking.",
    caption: "Your mind keeps replaying conversations, decisions, or worst-case scenarios.",
  },
  {
    quote: "I'm tired... even after resting.",
    caption: "Emotional exhaustion is a common sign that your mental health may need attention.",
  },
  {
    quote: "Nothing feels exciting anymore.",
    caption: "Losing interest in everyday activities can sometimes be linked to common mental health conditions.",
  },
  {
    quote: "I feel lonely, even around people.",
    caption: "Feeling disconnected is more common than many people realise and deserves care, not judgment.",
  },
  {
    quote: "Stress never seems to switch off.",
    caption: "Learning practical mental health tips and healthy coping strategies can help you manage everyday stress.",
  },
  {
    quote: "I want to feel like myself again.",
    caption: "Simple habits, mindfulness, and regular mental health exercises can support emotional well-being over time.",
  },
  {
    quote: "Maybe I don't have to figure this out alone.",
    caption: "Talking to a mental health professional or mental health therapist can provide guidance, reassurance, and practical support when you need it.",
  },
];

const simpleWaysCards = [
  {
    title: "Prioritize Good Sleep",
    text: "Quality sleep helps your mind recharge and supports better emotional well-being.",
  },
  {
    title: "Stay Physically Active",
    text: "Walking, yoga, and other best exercises for mental health can improve mood and reduce stress.",
  },
  {
    title: "Slow Down and Recharge",
    text: "Mindfulness, breathing exercises, and journaling are simple mental health exercises that help you stay present.",
  },
  {
    title: "Stay Connected",
    text: "Talking to people you trust can make difficult moments easier to navigate.",
  },
  {
    title: "Build Healthy Habits",
    text: "Small mental health tips, like taking breaks, spending time outdoors, and limiting screen time, can support long-term well-being.",
  },
  {
    title: "Seek Support When Needed",
    text: "A mental health professional or mental health therapist can help when you're finding it difficult to cope.",
  },
];

const mentalHealthFaqs = [
  {
    question: "What are the 5 signs of mental health problems?",
    answer: "Common signs include feeling anxious or sad for long periods, losing interest in activities you once enjoyed, changes in sleep or appetite, difficulty concentrating, and withdrawing from family or friends. These signs can vary from person to person.",
  },
  {
    question: "How does social media affect mental health?",
    answer: "Social media can help people stay connected, but excessive use may increase stress, anxiety, loneliness, poor sleep, or unhealthy comparisons. Setting healthy boundaries and taking regular breaks can support better mental well-being.",
  },
  {
    question: "What mental health disorders are considered the hardest to live with?",
    answer: "Every mental health disorder affects people differently. Conditions such as major depression, bipolar disorder, schizophrenia, borderline personality disorder, obsessive-compulsive disorder (OCD), and severe anxiety disorders can significantly impact daily life. With the right treatment and support, many people learn to manage these conditions effectively.",
  },
  {
    question: "What has helped with your mental health the most?",
    answer: "There isn't one solution that works for everyone. Many people find that regular exercise, quality sleep, supportive relationships, mindfulness, therapy, and healthy daily routines all contribute to better mental health over time.",
  },
  {
    question: "What massively improved your mental health?",
    answer: "The biggest improvements often come from consistent lifestyle changes rather than one single solution. Building healthy habits, reducing stress, staying connected with others, and seeking help when needed can make a meaningful difference.",
  },
  {
    question: "Do people without any mental health issues actually exist?",
    answer: "Everyone has mental health, just as everyone has physical health. People may experience emotional ups and downs throughout life, even if they never develop a diagnosed mental health condition.",
  },
  {
    question: "When should you see a mental health professional?",
    answer: "If your thoughts, emotions, or behaviours begin affecting your relationships, work, studies, sleep, or daily life, it's a good idea to speak with a mental health professional. Seeking support early can make it easier to manage challenges before they become more difficult.",
  },
  {
    question: "Is mental health the same as mental illness?",
    answer: "No. Mental health refers to your overall emotional, psychological, and social well-being. Mental illness refers to diagnosed conditions that affect how a person thinks, feels, or behaves. Everyone has mental health, but not everyone experiences a mental illness.",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": mentalHealthFaqs.map((item) => ({
    "@type": "Question",
    "name": item.question,
    "acceptedAnswer": {
      "@type": "Answer",
      "text": item.answer,
    },
  })),
};

const MentalHealthPage = () => {
  const navigate = useNavigate();
  const [articles, setArticles] = useState([]);

  useEffect(() => {
    fetch(`${API_URL}/api/blogs_listing?status=approved`)
      .then((res) => res.json())
      .then((data) => {
        let blogs = [];
        if (Array.isArray(data)) {
          blogs = data;
        } else if (data?.data) {
          blogs = data.data;
        } else if (data?.rows) {
          blogs = data.rows;
        }

        // Few blogs are loaded yet, so every topic page shows all of them, this topic's own first.
        const isTopic = (post) =>
          String(post.category).trim().toLowerCase() === CATEGORY_NAME.toLowerCase();
        const filtered = [...blogs.filter(isTopic), ...blogs.filter((post) => !isTopic(post))];

        setArticles(filtered.slice(0, 6).map(withLocalImage));
      })
      .catch((err) => console.error("Failed to load mental health articles:", err));
  }, []);

  const everydayIcons = [FaUsers, FaSun, FaSeedling, FaCloudRain, FaHandHoldingHeart, FaLightbulb, FaShoePrints, FaRoute];

  return (
    <div className="tp-page tp-page--mh">
      <Helmet>
        <title>Mental Health: Practical Ways to Support Your Well-Being</title>
        <meta
          name="description"
          content="Discover practical mental health tips, common conditions, self-care strategies, and expert-backed guidance to support your emotional well-being every day."
        />
        <link rel="canonical" href="https://mindwork360.com/mental-health" />
        <script type="application/ld+json">{JSON.stringify(faqJsonLd)}</script>
      </Helmet>

      {/* Hero */}
      <TopicHero
        eyebrow="Topic · Mental Health"
        title={<>Mental <em>Health</em></>}
        image={mhBanner}
        jumps={[
          { id: "everyday", label: "Everyday life" },
          { id: "journey", label: "Your journey" },
          { id: "feelings", label: "Real feelings" },
          { id: "simple-ways", label: "Simple ways" },
          { id: "articles", label: "Articles" },
          { id: "hotlines", label: "Crisis hotlines" },
          { id: "faq", label: "FAQ" },
        ]}
      >
        Mental health is part of everyone's life. It influences how we handle stress, build
        relationships, make decisions, and cope with life's ups and downs. Whether you're
        looking to understand your emotions, improve your well-being, or simply learn more about
        how the mind works, this is a place to begin.
      </TopicHero>

      {/* Mental Health in Everyday Life */}
      <section className="tp-section" id="everyday">
        <TopicHead eyebrow="The basics" title="Mental Health in Everyday Life">
          <p className="tp-lead">
            Mental health influences how we think, feel, and respond to everyday life. Knowing the
            basics can help you recognize challenges, build healthier habits, and know when to seek
            support.
          </p>
        </TopicHead>

        <div className="tp-cards">
          {everydayLifeCards.map((card, idx) => {
            const Icon = everydayIcons[idx % everydayIcons.length];
            return (
              <div className="tp-card tp-tint" key={card.title}>
                <span className="tp-card__icon" aria-hidden="true"><Icon /></span>
                <span className="tp-card__num">{String(idx + 1).padStart(2, "0")}</span>
                <h3 className="tp-card__title">{card.title}</h3>
                <p className="tp-card__text">{card.text}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Your Mental Health Journey */}
      <section className="tp-section tp-section--tint" id="journey">
        <TopicHead eyebrow="Step by step" title="Your Mental Health Journey">
          <p className="tp-lead">
            Taking care of your mental health doesn't happen overnight. It begins with understanding
            yourself, recognising what you're experiencing, finding the right support, and building
            habits that help you feel your best over time.
          </p>
        </TopicHead>

        <ol className="tp-steps">
          {journeySteps.map((step, idx) => (
            <li className="tp-step tp-tint" key={step.title}>
              <span className="tp-step__marker">{idx + 1}</span>
              <div className="tp-step__body">
                <h3 className="tp-step__title">{step.title}</h3>
                <p className="tp-step__text">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* Everyday Thoughts. Real Feelings. */}
      <section className="tp-section" id="feelings">
        <TopicHead eyebrow="You're not alone" title="Everyday Thoughts. Real Feelings.">
          <p className="tp-lead">
            Mental health challenges don't always look the same. Sometimes they show up as racing
            thoughts, emotional exhaustion, self-doubt, or feeling disconnected. If any of these
            experiences feel familiar, you're not alone. Understanding them is the first step toward
            improving your mental health and knowing when to seek the right support.
          </p>
        </TopicHead>

        <div className="tp-quotes">
          {feelingsTiles.map((tile) => (
            <div className="tp-quote tp-tint" key={tile.quote}>
              <span className="tp-quote__mark" aria-hidden="true">&ldquo;</span>
              <p className="tp-quote__text">{tile.quote}</p>
              <p className="tp-quote__caption">{tile.caption}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Simple Ways to Support Your Mental Health */}
      <section className="tp-section tp-section--white" id="simple-ways">
        <TopicHead eyebrow="Try this" title="Simple Ways to Support Your Mental Health" />

        <div className="tp-cards tp-cards--3">
          {simpleWaysCards.map((card, idx) => (
            <div className="tp-card tp-tint" key={card.title}>
              <span className="tp-card__icon tp-card__icon--num">{idx + 1}</span>
              <h3 className="tp-card__title">{card.title}</h3>
              <p className="tp-card__text">{card.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Article */}
      <section className="tp-section" id="articles">
        <TopicHead eyebrow="Read next" title="Featured Article">
          <p className="tp-lead">
            Explore our complete collection of mental health articles covering anxiety, stress,
            emotional well-being, self-care, resilience, and more.
          </p>
        </TopicHead>

        {articles.length === 0 ? (
          <p className="tp-empty">
            No blogs available for this category.
          </p>
        ) : (
        <div className="tp-articles">
          {articles.map((post) => (
            <div className="tp-article" key={post.id}>
              <div className="tp-article__media">
                <img
                  src={post.image}
                  alt={post.title || "Mental health article"}
                  title={post.title || "MindWork360 Article"}
                  loading="lazy"
                />
              </div>
              <div className="tp-article__body">
                <h3 className="tp-article__title">{post.title || "Untitled Article"}</h3>
                <p
                  className="tp-article__excerpt"
                  dangerouslySetInnerHTML={{ __html: post.excerpt || "" }}
                />
                <div className="tp-article__meta">
                  <a
                    href={`/blogs/${post.slug}`}
                    className="tp-article__link"
                    onClick={(e) => {
                      e.preventDefault();
                      if (post.slug) navigate(`/blogs/${post.slug}`);
                    }}
                  >
                    Read More <FaArrowRight aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
        )}

        <div className="tp-more">
          <button
            className="tp-btn"
            onClick={() => navigate("/blogs")}
          >
            View All Articles <FaArrowRight aria-hidden="true" />
          </button>
        </div>
      </section>

      {/* Crisis hotlines: full table lives on the How To Get Help page */}
      <section className="tp-section tp-section--white" id="hotlines">
        <div className="tp-helpcard">
          <span className="tp-helpcard__icon" aria-hidden="true">
            <FaPhone />
          </span>
          <div className="tp-helpcard__text">
            <span className="tp-helpcard__eyebrow">Get help now</span>
            <h2 className="tp-helpcard__title mw-exact-case">Crisis Hotlines Around the World</h2>
            <p>
              If you or someone you know is struggling or thinking about suicide, you don't have to face it
              alone. Find a free, confidential hotline in your country.
            </p>
          </div>
          <button
            type="button"
            className="tp-btn"
            onClick={() => navigate("/resources#crisis-hotlines")}
          >
            Find a Hotline <FaArrowRight aria-hidden="true" />
          </button>
        </div>
      </section>

      {/* FAQ */}
      <section className="tp-section tp-section--tint" id="faq">
        <TopicHead eyebrow="Questions" title="Frequently Asked Questions" />
        <TopicFaq items={mentalHealthFaqs} />
      </section>

      <TopicCta />

      <Footer />
    </div>
  );
};

export default MentalHealthPage;
