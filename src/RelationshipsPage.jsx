import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import "./HomePage.css";
import "./FAQPage.css";
import "./RelationshipsPage.css";
import "./TopicModern.css";
import Footer from "./Footer_page";
import { withLocalImage } from "./HomeShared";
import { TopicHero, TopicHead, TopicFaq, TopicCta } from "./TopicShared";
import {
  FaArrowRight,
  FaComments,
  FaHandshake,
  FaHeart,
  FaPeopleArrows,
  FaShieldHeart,
  FaUserGroup,
} from "react-icons/fa6";
import relBanner from "./assets/banner_images/relationship.jpeg";

const API_URL =
  window.location.hostname === "localhost"
    ? "http://localhost:3000"
    : "https://euphoria-backend-oii0.onrender.com";

const CATEGORY_NAME = "Relationships";

const everydayLifeCards = [
  { title: "Communication Matters", text: "Open and honest communication helps people understand each other's needs and feelings." },
  { title: "Trust Takes Time", text: "Trust grows through honesty, consistency, reliability, and mutual respect." },
  { title: "Boundaries Are Healthy", text: "Healthy boundaries help protect your needs while respecting the needs of others." },
  { title: "Conflict Is Normal", text: "Disagreements happen in every relationship. How you handle them can make a difference." },
  { title: "Connection Needs Effort", text: "Strong relationships grow through time, attention, shared experiences, and emotional support." },
  { title: "Every Relationship Is Different", text: "There is no single formula for a healthy relationship. Different connections have different needs and expectations." },
];

const relationshipTypesTiles = [
  { title: "Romantic Relationships", text: "Love, intimacy, communication, and commitment." },
  { title: "Family Relationships", text: "Connection, support, family dynamics, and boundaries." },
  { title: "Friendships", text: "Trust, companionship, shared experiences, and mutual support." },
  { title: "Workplace Relationships", text: "Communication, teamwork, collaboration, and professional boundaries." },
  { title: "Parent-Child Relationships", text: "Attachment, guidance, trust, and emotional connection." },
  { title: "Relationship With Yourself", text: "Self-worth, self-compassion, personal boundaries, and understanding your own needs." },
];

const whatMakesHealthyCards = [
  { title: "Trust", text: "Being honest, reliable, and feeling safe with each other." },
  { title: "Respect", text: "Valuing each other's feelings, choices, needs, and individuality." },
  { title: "Communication", text: "Expressing thoughts and feelings openly while listening to each other." },
  { title: "Healthy Boundaries", text: "Knowing your limits and respecting the other person's boundaries." },
  { title: "Emotional Support", text: "Being able to offer care, understanding, and support during difficult times." },
  { title: "Independence", text: "Maintaining your own identity, interests, friendships, and personal space." },
];

const challengesTiles = [
  { quote: "We keep having the same argument.", caption: "Recurring conflict can make it difficult to feel heard or understood." },
  { quote: "I don't feel understood.", caption: "Poor communication can leave people feeling unheard, dismissed, or disconnected." },
  { quote: "How do I set boundaries without feeling guilty?", caption: "Healthy boundaries can protect your needs while maintaining respect and connection." },
  { quote: "I feel lonely in my relationship.", caption: "You can feel emotionally disconnected even when you're physically close to someone." },
  { quote: "We've grown apart.", caption: "Changes in priorities, interests, or life circumstances can affect emotional connection." },
  { quote: "I don't trust them anymore.", caption: "Broken trust can create insecurity and make rebuilding a relationship difficult." },
  { quote: "Why do I keep choosing unhealthy relationships?", caption: "Past experiences, attachment patterns, self-worth, and learned behaviours can influence relationship choices." },
  { quote: "How do we stay connected in a long distance relationship?", caption: "Distance can make communication and emotional connection more challenging, but intentional communication can help couples stay connected." },
  { quote: "Is this a toxic relationship?", caption: "Repeated manipulation, control, disrespect, or emotional harm can signal an unhealthy or toxic relationship." },
];

const buildHealthierSteps = [
  { title: "Listen", text: "Give the other person your attention and try to understand before responding." },
  { title: "Communicate", text: "Express your thoughts, feelings, and needs honestly and respectfully." },
  { title: "Respect", text: "Value each other's feelings, choices, differences, and boundaries." },
  { title: "Set Boundaries", text: "Be clear about your needs while respecting the limits of others." },
  { title: "Repair", text: "Acknowledge hurt, apologise when needed, and work together to rebuild trust." },
  { title: "Grow Together", text: "Make time for connection, support each other's growth, and keep learning from your experiences." },
];

const relationshipsFaqs = [
  { question: "What Makes a Healthy Relationship?", answer: "A healthy relationship is built on trust, respect, honest communication, emotional support, mutual boundaries, and the freedom for each person to maintain their own identity and interests." },
  { question: "What Are the Signs of a Healthy Relationship?", answer: "Signs of a healthy relationship include feeling respected and heard, communicating openly, trusting each other, handling disagreements respectfully, supporting each other's goals, and feeling comfortable expressing your needs." },
  { question: "What Are the Signs of an Unhealthy Relationship?", answer: "Frequent disrespect, controlling behaviour, manipulation, constant criticism, broken trust, poor communication, or feeling afraid to express yourself can be signs of an unhealthy relationship." },
  { question: "How Can You Improve Communication in a Relationship?", answer: "Start by listening without interrupting, expressing your feelings clearly, avoiding blame, and discussing problems when both people are calm. Honest communication works best when both people feel heard and respected." },
  { question: "How Do You Set Healthy Boundaries in a Relationship?", answer: "Identify what you are comfortable with, communicate your limits clearly, and be consistent about them. Healthy boundaries protect your needs while allowing the other person to have their own needs and boundaries." },
  { question: "Why Do Couples Keep Having the Same Arguments?", answer: "Recurring arguments can happen when the underlying issue isn't resolved, communication patterns become repetitive, or both people feel unheard. Understanding the pattern and addressing the root concern can help break the cycle." },
  { question: "How Do You Rebuild Trust in a Relationship?", answer: "Rebuilding trust usually takes time. Honest communication, consistent actions, accountability, keeping promises, and giving the other person space to process what happened can gradually restore trust." },
  { question: "Why Do I Feel Lonely in My Relationship?", answer: "Feeling lonely in a relationship can happen when emotional needs aren't being met or when communication and connection have declined. Spending meaningful time together and talking openly about your needs can help." },
  { question: "How Do You Know If a Relationship Is Worth Saving?", answer: "Consider whether both people are willing to communicate, take responsibility, respect boundaries, and work on the relationship. A difficult period doesn't necessarily mean a relationship cannot improve." },
  { question: "What Is Emotional Intimacy?", answer: "Emotional intimacy is the sense of closeness that develops when people feel safe sharing their thoughts, feelings, vulnerabilities, and experiences with each other." },
  { question: "Why Do People Keep Choosing Unhealthy Relationships?", answer: "Past experiences, attachment patterns, self-esteem, learned behaviours, and beliefs about relationships can influence our choices. Recognising these patterns can be an important first step toward healthier relationships." },
  { question: "How Do Relationships Affect Mental Health?", answer: "Supportive relationships can provide connection, belonging, and emotional support, while persistent conflict, isolation, or unhealthy relationship patterns can negatively affect mental well-being." },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": relationshipsFaqs.map((item) => ({
    "@type": "Question",
    "name": item.question,
    "acceptedAnswer": { "@type": "Answer", "text": item.answer },
  })),
};

const RelationshipsPage = () => {
  const navigate = useNavigate();
  const [articles, setArticles] = useState([]);

  useEffect(() => {
    fetch(`${API_URL}/api/blogs_listing?status=approved`)
      .then((res) => res.json())
      .then((data) => {
        let blogs = [];
        if (Array.isArray(data)) blogs = data;
        else if (data?.data) blogs = data.data;
        else if (data?.rows) blogs = data.rows;

        // Few blogs are loaded yet, so every topic page shows all of them, this topic's own first.
        const isTopic = (post) =>
          String(post.category).trim().toLowerCase() === CATEGORY_NAME.toLowerCase();
        const filtered = [...blogs.filter(isTopic), ...blogs.filter((post) => !isTopic(post))];
        setArticles(filtered.slice(0, 6).map(withLocalImage));
      })
      .catch((err) => console.error("Failed to load relationships articles:", err));
  }, []);

  const everydayIcons = [FaComments, FaHandshake, FaShieldHeart, FaPeopleArrows, FaHeart, FaUserGroup];

  return (
    <div className="tp-page tp-page--rel">
      <Helmet>
        <title>Relationships | Build Healthier and Stronger Connections</title>
        <meta
          name="description"
          content="Learn about healthy relationships, relationship advice, communication, boundaries, conflict, trust, and ways to build stronger connections."
        />
        <link rel="canonical" href="https://mindwork360.com/relationships" />
        <script type="application/ld+json">{JSON.stringify(faqJsonLd)}</script>
      </Helmet>

      {/* Hero */}
      <TopicHero
        eyebrow="Topic · Relationships"
        title={<><em>Relationships</em></>}
        image={relBanner}
        jumps={[
          { id: "everyday", label: "Everyday life" },
          { id: "types", label: "Types" },
          { id: "healthy", label: "What's healthy" },
          { id: "challenges", label: "Challenges" },
          { id: "build", label: "Build healthier" },
          { id: "articles", label: "Articles" },
          { id: "faq", label: "FAQ" },
        ]}
      >
        Relationships shape how we connect, communicate, and experience life with the people
        around us. Whether it's a partner, family member, friend, or colleague, understanding
        relationships can help us build stronger connections, communicate better, and navigate
        challenges with greater awareness. Explore practical relationship advice on
        communication, healthy relationships, boundaries, conflict, emotional connection,
        friendships, family, and more.
      </TopicHero>

      {/* Relationships in Everyday Life */}
      <section className="tp-section" id="everyday">
        <TopicHead eyebrow="The basics" title="Relationships in Everyday Life">
          <p className="tp-lead">
            Relationships are part of everyday life. The way we communicate, set boundaries, handle
            conflict, and support each other can shape the quality of our connections.
          </p>
        </TopicHead>

        <div className="tp-cards tp-cards--3">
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

      {/* Exploring Different Types of Relationships */}
      <section className="tp-section tp-section--white" id="types">
        <TopicHead eyebrow="Connections" title="Exploring Different Types of Relationships">
          <p className="tp-lead">
            We experience different kinds of relationships throughout life. Each has its own role,
            needs, and challenges.
          </p>
        </TopicHead>

        <div className="tp-quotes tp-quotes--3">
          {relationshipTypesTiles.map((tile) => (
            <div className="tp-quote tp-quote--plain tp-tint" key={tile.title}>
              <p className="tp-quote__text">{tile.title}</p>
              <p className="tp-quote__caption">{tile.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* What Makes a Relationship Healthy? */}
      <section className="tp-section" id="healthy">
        <TopicHead eyebrow="Foundations" title="What Makes a Relationship Healthy?">
          <p className="tp-lead">
            Healthy relationships are built on more than love or connection. Trust, respect,
            communication, boundaries, and emotional support all play a role in creating a strong
            and lasting relationship.
          </p>
        </TopicHead>

        <div className="tp-cards tp-cards--3">
          {whatMakesHealthyCards.map((card, idx) => (
            <div className="tp-card tp-tint" key={card.title}>
              <span className="tp-card__icon tp-card__icon--num">{idx + 1}</span>
              <h3 className="tp-card__title">{card.title}</h3>
              <p className="tp-card__text">{card.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Common Relationship Challenges */}
      <section className="tp-section tp-section--white" id="challenges">
        <TopicHead eyebrow="You're not alone" title="Common Relationship Challenges">
          <p className="tp-lead">
            Even healthy relationships can go through difficult periods. Recognising common
            relationship challenges can help you understand what is happening and find healthier
            ways to respond.
          </p>
        </TopicHead>

        <div className="tp-quotes tp-quotes--3">
          {challengesTiles.map((tile) => (
            <div className="tp-quote tp-tint" key={tile.quote}>
              <span className="tp-quote__mark" aria-hidden="true">&ldquo;</span>
              <p className="tp-quote__text">{tile.quote}</p>
              <p className="tp-quote__caption">{tile.caption}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How to Build Healthier Relationships */}
      <section className="tp-section tp-section--tint" id="build">
        <TopicHead eyebrow="Step by step" title="How to Build Healthier Relationships">
          <p className="tp-lead">
            Healthy relationship tips aren't about following a perfect formula. Strong relationships
            grow through small, consistent actions, shared relationship goals, and a willingness to
            understand and support each other.
          </p>
        </TopicHead>

        <ol className="tp-steps">
          {buildHealthierSteps.map((step, idx) => (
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

      {/* Explore Relationship Articles */}
      <section className="tp-section" id="articles">
        <TopicHead eyebrow="Read next" title="Explore Relationship Articles">
          <p className="tp-lead">
            Explore practical, easy-to-understand articles on communication, healthy relationships,
            boundaries, conflict, emotional connection, friendships, family, and more.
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
                  alt={post.title || "Relationships article"}
                  title={post.title || "MindWork360 Article"}
                  loading="lazy"
                />
              </div>
              <div className="tp-article__body">
                <h3 className="tp-article__title">{post.title || "Untitled Article"}</h3>
                <p className="tp-article__excerpt" dangerouslySetInnerHTML={{ __html: post.excerpt || "" }} />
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
            Explore All Relationship Articles <FaArrowRight aria-hidden="true" />
          </button>
        </div>
      </section>

      {/* FAQ */}
      <section className="tp-section tp-section--tint" id="faq">
        <TopicHead eyebrow="Questions" title="Frequently Asked Questions About Relationships" />
        <TopicFaq items={relationshipsFaqs} />
      </section>

      <TopicCta />

      <Footer />
    </div>
  );
};

export default RelationshipsPage;
