import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { FaArrowRight, FaShareNodes, FaComments, FaPenNib, FaBookOpen, FaLink, FaCircleInfo, FaEnvelopeOpenText } from 'react-icons/fa6';
import './LandingPage.css';
import './LandingModern.css';
import banner from './assets/homepage/banner_for_landing.jpg';
import logo from './assets/header/320px90pxwithoutbackground.png';
const LandingPage = () => {
  const [formData, setFormData] = useState({ fname: '', lname: '', email: '' });
  const [loading, setLoading] = useState(false);
  
  // Modal States
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState('success'); // 'success' or 'error'
  const [modalMessage, setModalMessage] = useState("");


  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const isFormValid = () => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return (
      formData.fname.trim().length > 0 &&
      formData.lname.trim().length > 0 &&
      emailRegex.test(formData.email)
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isFormValid()) return;

    setLoading(true);

    const API_URL = window.location.hostname === "localhost"
      ? "http://localhost:3000"
      : "https://euphoria-backend-oii0.onrender.com";

    try {
      const response = await fetch(`${API_URL}/api/landing/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setModalType('success');
        setModalMessage("Thanks for your interest! We will be in touch soon.");
        setFormData({ fname: '', lname: '', email: '' }); // Clear form
      } else {
        setModalType('error');
        setModalMessage(data.message || "This email might already be registered.");
      }
    } catch (err) {
      setModalType('error');
      setModalMessage("Unable to connect to the server. Please try again later.");
    } finally {
      setLoading(false);
      setShowModal(true);
    }
  };

  const scrollToSignup = () => {
    document.getElementById('signup-section').scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="euphoria-landing lp-page">
      <Helmet>
        <title>Join the Community | MindWork360</title>
        <meta name="description" content="Join MindWork360 — a supportive mental health and healing community. Sign up for early access and connect with others on your journey to well-being." />
      </Helmet>
      <h1 className="seo-only">Join MindWork360 — Mental Health & Healing Community</h1>
      <h2 className="seo-only">Sign Up for Early Access to MindWork360</h2>
      {/* Ticker Bar */}
      <div className="top-community-bar" onClick={scrollToSignup}>
        Join The Euphoria Community — Sign Up for Early Access
      </div>

      {/* Hero Section */}
      <section className="hero-section lp-hero">
  <div className="hero-image-container">
    <img
      src={banner}
      alt="MindWork360 Banner"
      title="MindWork360 — Mental Health & Healing Community"
      className="hero-bg"
    />

    <div className="hero-overlay lp-hero__overlay">
      <div className="lp-hero__copy">
        <span className="lp-eyebrow">Launching shortly</span>

        {/* <h1>MindWork360</h1> */}

        <p className="lp-hero__title">
          A Mental Health and Healing Community for Those Looking to <em>Heal</em>, Learn and Improve Their Lives.
        </p>

        <p className="lp-hero__lead">
          We Want you to Live Your Best Life.
        </p>
      </div>

      <div className="hero-text-box lp-hero__card">

        {/* Logo */}
        <img
          src={logo}
          alt="MindWork360 Logo"
          title="MindWork360"
          className="hero-logo"
        />

        <p className="lp-hero__share">
          <FaShareNodes aria-hidden="true" />
          <span>Share with Someone Who You Think May Benefit From Our Work.</span>
        </p>

        <p className="launch-tag">
          Launching Shortly….Register to Stay Updated.
        </p>

        <button
          className="btn-primary"
          onClick={scrollToSignup}
        >
          Connect With Us <FaArrowRight aria-hidden="true" />
        </button>
      </div>
    </div>
  </div>
</section>

      {/* About Section */}
      <section className="about-section lp-about">
        <div className="content-container">
          <div className="lp-about__grid">
            <div className="lp-about__copy">
              <span className="lp-eyebrow lp-eyebrow--dark">Our community</span>
              <h2>About the MindWork360 Community <span className="green-line"></span></h2>
              <p>
              Welcome to MindWork360—a supportive community for mental health, personal growth, and stronger relationships. Whether you’re navigating stress, anxiety, burnout, life transitions, or simply working to improve how you feel and function, you’re welcome here.
              </p>
              <p>
              Inside MindWork360, you’ll find member forums for open discussion, blogs with practical insights, research papers to deepen understanding, and curated links to trusted resources. Over time, we also plan to add access to therapists who may be able to help with mental health concerns, psychotherapy, and improving human performance and relationships.
              </p>
            </div>

            <ul className="lp-values">
              <li className="lp-value">
                <span className="lp-value__icon"><FaComments aria-hidden="true" /></span>
                <span className="lp-value__title">Member forums</span>
                <span className="lp-value__text">Open discussion</span>
              </li>
              <li className="lp-value">
                <span className="lp-value__icon"><FaPenNib aria-hidden="true" /></span>
                <span className="lp-value__title">Blogs</span>
                <span className="lp-value__text">Practical insights</span>
              </li>
              <li className="lp-value">
                <span className="lp-value__icon"><FaBookOpen aria-hidden="true" /></span>
                <span className="lp-value__title">Research papers</span>
                <span className="lp-value__text">To deepen understanding</span>
              </li>
              <li className="lp-value">
                <span className="lp-value__icon"><FaLink aria-hidden="true" /></span>
                <span className="lp-value__title">Trusted resources</span>
                <span className="lp-value__text">Curated links</span>
              </li>
            </ul>
          </div>

          <p className="lp-note">
            <span className="lp-note__icon"><FaCircleInfo aria-hidden="true" /></span>
            <span>
          MindWork360 is a community and educational space and does not provide medical advice, diagnosis, or emergency services. If you’re in immediate danger or thinking about harming yourself, please contact your local emergency number right now or reach out to a crisis hotline in your country.
            </span>
          </p>

        </div>
      </section>

      <hr className="section-divider" />

      {/* Signup Section */}
      <section id="signup-section" className="signup-section lp-signup">
        <div className="content-container lp-signup__grid">
          <div className="lp-signup__copy">
            <span className="lp-eyebrow">Early access</span>
            <h3>Register To Stay In Touch</h3>
            <p className="lp-signup__text">
              Launching Shortly. Leave your name and email to stay updated.
            </p>
            <ol className="lp-steps">
              <li><span className="lp-steps__num">1</span><span>Add your first and last name</span></li>
              <li><span className="lp-steps__num">2</span><span>Enter your email address</span></li>
              <li><span className="lp-steps__num">3</span><span>Select Register Now</span></li>
            </ol>
          </div>
          <div className="lp-form-card">
          <div className="lp-form-head">
            <span className="lp-form-head__icon"><FaEnvelopeOpenText aria-hidden="true" /></span>
            <div>
              <p className="lp-form-head__title">Join the community</p>
              <p className="lp-form-head__text">Fields marked <span className="required">*</span> are required.</p>
            </div>
          </div>
          <form className="signup-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Name <span className="required">*</span></label>
              <div className="name-row">
                <input
                  type="text"
                  placeholder="First Name"
                  name="fname"
                  value={formData.fname}
                  onChange={handleChange}
                  required
                />
                <input
                  type="text"
                  placeholder="Last Name"
                  name="lname"
                  value={formData.lname}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label>Email ID <span className="required">*</span></label>
              <input
                type="email"
                placeholder="email@example.com"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <button
              type="submit"
              className={`submit-btn ${isFormValid() && !loading ? 'active' : 'disabled'}`}
              disabled={!isFormValid() || loading}
            >
              {loading ? "Processing..." : "Register Now"}
            </button>
          </form>
          </div>
        </div>
      </section>
      <hr className="section-divider" />

      {/* Dynamic Modal */}
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <div className={`modal-icon ${modalType}`}>
              {modalType === 'success' ? '✓' : '!'}
            </div>
            <h2>{modalType === 'success' ? 'Success!' : 'Oops!'}</h2>
            <p>{modalMessage}</p>
            <button className="btn-close" onClick={() => setShowModal(false)}>
              {modalType === 'success' ? 'Okay' : 'Try Again'}
            </button>
          </div>
        </div>
      )}

      {/* <Footer /> */}
    </div>
  );
};

export default LandingPage;