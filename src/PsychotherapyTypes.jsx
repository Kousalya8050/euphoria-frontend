import axios from "axios";
import React, { useEffect, useState } from "react";
import { Helmet } from 'react-helmet-async';

import './PsychotherapyTypes.css';
import './Disclaimer.css';
import './PsychotherapyModern.css';
import {
  FaArrowsRotate, FaBrain, FaBullseye, FaEnvelopeOpenText, FaHandHoldingHeart, FaHeartPulse, FaLightbulb,
  FaMountainSun, FaPuzzlePiece, FaToolbox, FaUserGroup,
} from "react-icons/fa6";
import Footer from "./Footer_page";
import introImagePsycho from './assets/psychotherapy/calm-conversation-therapy-office.jpg';
import psychodynamicImg from './assets/psychotherapy/woman-lying-couch-therapy-session.png';

import circleImage from './assets/psychotherapy/empathetic-therapy-session.jpg';
import behavioralImg from './assets/psychotherapy/children-psyhology-concept-session-psychologist-treatment.png';
import cognitiveImg from './assets/psychotherapy/visuals-psychiatric-therapy-counseling-sessions.png';
import humanisticImg from './assets/psychotherapy/back-view-female-therapist-holding-clipboard.png';
import holisticImg from './assets/psychotherapy/energy-healing-session-alternative-therapy-energy-work.png';
import familyImg from './assets/psychotherapy/psychologist-explaining-situation-family-session.png'
import otherImg from './assets/psychotherapy/childs-painting-selective-focus-professional-female-psychologist-holding-childs-painting.png'

// "How can therapy help" benefits (same text as the original diagram)
const benefits = [
  { Icon: FaLightbulb, label: "Improved Self-Awareness" },
  { Icon: FaHandHoldingHeart, label: "Emotional Support" },
  { Icon: FaUserGroup, label: "Better Relationships" },
  { Icon: FaArrowsRotate, label: "Behavioral Change" },
  { Icon: FaBullseye, label: "Goal Clarity and Motivation" },
  { Icon: FaBrain, label: "Mental Health Management" },
  { Icon: FaHeartPulse, label: "Healing from Trauma" },
  { Icon: FaToolbox, label: "Coping Strategies" },
  { Icon: FaPuzzlePiece, label: "Problem-Solving Skills" },
  { Icon: FaMountainSun, label: "Increased Resilience" },
];

// import Vector1 from './assets/psychotherapy/Vector1.svg';
// import Vector2 from './assets/psychotherapy/Vector2.svg';
// import Vector3 from './assets/psychotherapy/Vector3.svg';
// import Vector4 from './assets/psychotherapy/Vector4.svg';
// import Vector5 from './assets/psychotherapy/Vector5.svg';
// import Vector6 from './assets/psychotherapy/Vector6.svg';
// import Vector7 from './assets/psychotherapy/Vector7.svg';
// import Vector8 from './assets/psychotherapy/Vector8.svg';
// import Vector9 from './assets/psychotherapy/Vector9.svg';
// import Vector12 from './assets/psychotherapy/Vector12.svg';



const PsychotherapyTypes = () => {


  const [popup, setPopup] = useState({
        show: false,
        type: "", // "success" | "error"
        message: ""
      });
      

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const API_URL =
  window.location.hostname === "localhost"
    ? "http://localhost:3000"
    : "https://euphoria-backend-oii0.onrender.com";

  const handleSubmit = async (e) => {
    e.preventDefault();
  
    if (!name.trim()) {
      setPopup({
        show: true,
        type: "error",
        message: "Name is required"
      });
      return;
    }
  
    if (!email.trim()) {
      setPopup({
        show: true,
        type: "error",
        message: "Email is required"
      });
      return;
    }
  
   
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      setPopup({
        show: true,
        type: "error",
        message: "Please enter a valid email address"
      });
      return;
    }
  
    try {
      const res = await axios.post(`${API_URL}/api/newsletter/subscribe`, {
        name,
        email,
      });
  
      
      setPopup({
        show: true,
        type: "success",
        message: res.data.message || "Subscribed successfully!"
      });
  
      
      setName("");
      setEmail("");
  
    } catch (error) {
      
      setPopup({
        show: true,
        type: "error",
        message: error.response?.data?.message || "Something went wrong. Please try again."
      });
    }
  };

useEffect(() => {
    if (popup.show) {
      const timer = setTimeout(() => {
        setPopup({ show: false, type: "", message: "" });
      }, 3000);
  
      return () => clearTimeout(timer);
    }
  }, [popup.show]);


  return (
    <>
    <Helmet>
      <title>Psychotherapy & Counseling Services | MindWork360</title>
      <meta name="description" content="Get professional psychotherapy and counseling at MindWork360. Our licensed therapists provide confidential support for anxiety, depression, stress, trauma, relationships, and overall mental well-being." />
      <link rel="canonical" href="https://mindwork360.com/psychotherapy" />
    </Helmet>
    <div className="pt-page">
    <div className="pt-main">
    <h1 className="seo-only">Psychotherapy Types | MindWork360</h1>
    <h2 className="seo-only">Types of Psychotherapy & Mental Health Therapy</h2>

      {/* Hero */}
      <section className="pt-hero">
        <div className="pt-hero__text">
          <span className="pt-eyebrow">A guide to therapy</span>
          <h3 className="pt-hero__title">Psychotherapy <em>Types</em></h3>
          <p className="pt-lead">
            What psychotherapy is, the main families of therapy and the approaches within them, and the ways
            therapy can help.
          </p>
          <nav className="pt-chips" aria-label="On this page">
            <a href="#pt-what" className="pt-chip">What Is Psychotherapy?</a>
            <a href="#pt-types" className="pt-chip">Types of Therapy</a>
            <a href="#pt-benefits" className="pt-chip">How Therapy Helps</a>
            <a href="#pt-newsletter" className="pt-chip">Newsletter</a>
          </nav>
        </div>
        <div className="pt-hero__art">
          <div className="pt-hero__frame">
            <img src={introImagePsycho} alt="Therapist and client in a calm conversation" title="What Is Psychotherapy — MindWork360" className="pt-hero__img" />
          </div>
          <img src={circleImage} alt="Empathetic therapy session" title="" className="pt-hero__inset" />
          <span className="pt-float pt-float--a">Cognitive</span>
          <span className="pt-float pt-float--b">Humanistic</span>
          <span className="pt-float pt-float--c">Somatic</span>
        </div>
      </section>

      {/* Intro Section */}
      <section className="pt-section pt-what" id="pt-what">
        <div className="pt-what__inner">
          <div className="pt-what__head">
            <h3 className="pt-eyebrow pt-what__label">What Is Psychotherapy?</h3>
            <h2 className="pt-title">
              Concentrated time on yourself, <em>with insight</em>
            </h2>
          </div>
          <div className="pt-what__body">
            <p className="pt-what__lead">
            Online psychotherapy at MindWork360 is a truly global service which assists our community from many countries. Our clinically research based content will help you get to the root of issues and will give you new clarity on your mental and physical performance, health and well being.
            </p>
            <p>
            Our online community use the ideas of MindWork360 – found in our YouTube videos and website articles – to work with you to unpack your story and offer you a chance to spend concentrated time on yourself, deepening insight into whatever feels most urgent. The journey is always creative, with the community engagement actively listening and proposing ideas, perspectives, and challenges with sensitivity and insight.
            </p>
          </div>
        </div>
      </section>

      {/* Types */}
      <section className="pt-section pt-section--tint" id="pt-types">
        <div className="pt-heading">
          <span className="pt-eyebrow">Approaches</span>
          <h2 className="pt-title">Types of Psychotherapy</h2>
        </div>

      <div className="pt-types">
        <article className="pt-type pt-type--feature">
          <div className="pt-type__media">
            <img src={psychodynamicImg} alt="Psychodynamic Therapy" title="Psychodynamic Therapy — MindWork360" loading="lazy" />
          </div>
          <div className="pt-type__body">
            <span className="pt-type__num">01</span>
            <h4>Psychodynamic Therapy</h4>
            <ul>
              <li><strong >Psychodynamic Therapy</strong>: Explores unconscious thoughts and early life experiences.</li>
              <li><strong>Brief Psychodynamic Therapy</strong>: A shorter, focused version of psychodynamic therapy.</li>
            </ul>
          </div>
        </article>

        <article className="pt-type">
          <div className="pt-type__media">
            <img src={behavioralImg} alt="Behavioral Therapy" title="Behavioral Therapy — MindWork360" loading="lazy" />
          </div>
          <div className="pt-type__body">
            <span className="pt-type__num">02</span>
            <h4>Behavioral Therapy</h4>
            <ul>
              <li><strong>Applied Behavior Analysis (ABA)</strong>: Often used for autism and behavioral issues.</li>
              <li><strong>Exposure Therapy</strong>: Helps with phobias and anxiety by gradual exposure.</li>
              <li><strong>Aversion Therapy</strong>: Links unwanted behavior with discomfort.</li>
            </ul>
          </div>
        </article>

        <article className="pt-type">
          <div className="pt-type__media">
            <img src={cognitiveImg} alt="Cognitive Therapy" title="Cognitive Therapy — MindWork360" loading="lazy" />
          </div>
          <div className="pt-type__body">
            <span className="pt-type__num">03</span>
            <h4>Cognitive Therapy</h4>
            <ul>
              <li><strong>Cognitive Behavioral Therapy (CBT)</strong>: Combines cognitive and behavioral strategies.</li>
              <li><strong>Rational Emotive Behavior Therapy (REBT)</strong>: Focuses on challenging irrational beliefs.</li>
              <li><strong>Mindfulness-Based Cognitive Therapy (MBCT)</strong>: Combines cognitive therapy with mindfulness strategies.</li>
            </ul>
          </div>
        </article>

        <article className="pt-type">
          <div className="pt-type__media">
            <img src={humanisticImg} alt="Humanistic Therapy" title="Humanistic Therapy — MindWork360" loading="lazy" />
          </div>
          <div className="pt-type__body">
            <span className="pt-type__num">04</span>
            <h4>Humanistic Therapy</h4>
            <ul>
              <li><strong>Client-Centered (Rogerian) Therapy</strong>: Emphasizes empathy and unconditional positive regard.</li>
              <li><strong>Gestalt Therapy</strong>: Focuses on awareness and the present moment.</li>
              <li><strong>Existential Therapy</strong>: Explores meaning, freedom, and responsibility.</li>
            </ul>
          </div>
        </article>

        <article className="pt-type">
          <div className="pt-type__media">
            <img src={holisticImg} alt="Holistic Therapy" title="Holistic & Integrative Therapy — MindWork360" loading="lazy" />
          </div>
          <div className="pt-type__body">
            <span className="pt-type__num">05</span>
            <h4>Holistic & Integrative Therapy</h4>
            <ul>
              <li><strong>Integrative Psychotherapy</strong>: Tailors different approaches to fit the client.</li>
              <li><strong>Transpersonal Therapy</strong>: Includes spiritual aspects of the human experience.</li>
            </ul>
            <h5>Somatic & Body-Centered Therapy</h5>
            <ul>
              <li><strong>Somatic Experiencing</strong>: Focuses on the body's awareness to release trauma.</li>
              <li><strong>Sensorimotor Psychotherapy</strong>: Combines somatic and attachment theories.</li>
            </ul>
          </div>
        </article>

        <article className="pt-type">
          <div className="pt-type__media">
            <img src={familyImg} alt="Family & Couples Therapy" title="Family & Couples Therapy — MindWork360" loading="lazy" />
          </div>
          <div className="pt-type__body">
            <span className="pt-type__num">06</span>
            <h4>Family & Couples Therapy</h4>
            <ul>
              <li><strong>Systemic Therapy</strong>: Looks at family dynamics and patterns.</li>
              <li><strong>Emotionally Focused Therapy (EFT)</strong>: Strengthens emotional bonds.</li>
              <li><strong>Gottman Method</strong>: Evidence-based therapy for couples.</li>
            </ul>
          </div>
        </article>

        <article className="pt-type">
          <div className="pt-type__media">
            <img src={otherImg} alt="Other Specialized Therapies" title="Other Specialized Therapies — MindWork360" loading="lazy" />
          </div>
          <div className="pt-type__body">
            <span className="pt-type__num">07</span>
            <h4>Other Specialized Therapies</h4>
            <ul>
              <li><strong>Dialectical Behavior Therapy (DBT)</strong>: Designed for emotion regulation and borderline personality disorder.</li>
              <li><strong>Acceptance and Commitment Therapy (ACT)</strong>: Uses mindfulness and values-based living.</li>
              <li><strong>Eye Movement Desensitization and Reprocessing (EMDR)</strong>: Treats trauma and PTSD.</li>
            </ul>
          </div>
        </article>
      </div>
      </section>
    </div>

    {/* How Therapy Helps */}
    <section className="pt-section pt-benefits" id="pt-benefits">
      <div className="pt-heading">
        <span className="pt-eyebrow">Benefits</span>
        <h2 className="pt-title">How Exactly Can Therapy Help Us?</h2>
      </div>
      <ul className="pt-benefits__grid">
        {benefits.map(({ Icon, label }) => (
          <li className="pt-benefit" key={label}>
            <span className="pt-benefit__icon"><Icon aria-hidden="true" /></span>
            <span className="pt-benefit__label">{label}</span>
          </li>
        ))}
      </ul>
    </section>

    {/* Newsletter Section */}
<section className="pt-news" id="pt-newsletter">
<div className="pt-news__inner">
  <div className="pt-news__text">
    <span className="pt-eyebrow pt-eyebrow--light">Newsletter</span>
    <h3 className="mw-exact-case">Ideas to Help You Learn, Heal and Grow</h3>
    <p>
      Get weekly insights for better relationships, deeper self-knowledge, and inner calm.
      By signing up, you agree to receive email marketing material from MindWork360.
      You can unsubscribe at any time. For more details, please refer to our Privacy Policy.
    </p>
  </div>
  <div className="pt-news__form">
      <div className="pt-news__formhead">
        <span className="pt-news__icon"><FaEnvelopeOpenText aria-hidden="true" /></span>
        <span>Join the Newsletter</span>
      </div>
      <form onSubmit={handleSubmit}>
        <label>Name</label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Name"
        />

        <label>Email</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email"
        />

        <button type="submit">Submit</button>
      </form>
    </div>
</div>
</section>

{popup.show && (
          <div
            className="popup-overlay"
            onClick={() => setPopup({ show: false, type: "", message: "" })}
          >
            <div
              className={`popup ${popup.type}`}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="icon-wrapper">
                {popup.type === "success" ? (
                  <svg className="success-icon" viewBox="0 0 52 52">
                    <circle className="success-circle" cx="26" cy="26" r="25" />
                    <path className="success-check" d="M14 27l7 7 17-17" />
                  </svg>
                ) : (
                  <svg className="error-icon" viewBox="0 0 52 52">
                    <circle className="error-circle" cx="26" cy="26" r="25" />
                    <path className="error-cross" d="M16 16 36 36 M36 16 16 36" />
                  </svg>
                )}
              </div>

              <p className="popup-message">{popup.message}</p>
            </div>
          </div>
        )}


{/* --- FOOTER SECTION --- */}
<div className="disclaimer-section">
  <h2 className="disclaimer-heading">Disclaimer</h2>
  <p className="disclaimer-text">
    MindWork360 is a community and educational platform and does not provide medical advice,
    diagnosis, or emergency services. If you're in immediate danger or think you may harm
    yourself or someone else, please contact your local mental health emergency number right
    now or reach out to a crisis hotline in your country of residence. You can find such
    resources on our website at <a href="https://www.mindwork360.com" target="_blank" rel="noopener noreferrer">www.mindwork360.com</a>
  </p>
</div>
<Footer />
    </div>

    </>
  );
};

export default PsychotherapyTypes;
