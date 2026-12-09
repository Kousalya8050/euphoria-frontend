// LoginPage.jsx

import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { FaEye, FaEyeSlash } from 'react-icons/fa';
import { FaBookOpen, FaCirclePlay, FaHandHoldingHeart } from 'react-icons/fa6';
import './LoginPage.css';
import './LoginModern.css';
import rightWave from './assets/homepage/wave-middle-right.png';
import logo from './assets/header/320px90pxwithoutbackground.png';

const LoginPage = () => {

    
        useEffect(() => {
          document.body.classList.add('no-scroll');
          return () => {
            document.body.classList.remove('no-scroll');
          };
        }, []);
  // 3. Set up state to track password visibility
  const [isPasswordVisible, setPasswordVisible] = useState(false);

  // 4. Create a function to toggle the state
  const togglePasswordVisibility = () => {
    setPasswordVisible(!isPasswordVisible);
  };

  return (
    <div className="login-page-container lgn-page">
      <Helmet>
        <title>Login | MindWork360</title>
        <meta name="description" content="Log in to your MindWork360 account to access mental health resources, community forums, and personalized content." />
      </Helmet>
        <img src={rightWave} alt="" title="" className="decorative-wave-l left-waves-l" />
        <img src={rightWave} alt="" title="" className="decorative-wave-l right-wave-l" />
      <div className="lgn-shell">
      <aside className="lgn-panel">
        <div className="lgn-panel__inner">
          <span className="lgn-panel__logo">
            <img src={logo} alt="MindWork360" title="MindWork360" />
          </span>
          <span className="lgn-eyebrow">Welcome back</span>
          <p className="lgn-panel__title">
            Good to see you <em>again</em>.
          </p>
          <p className="lgn-panel__text">
            Log in to pick up where you left off with MindWork360, a community for people who want to better
            understand their mental health, relationships and everyday life.
          </p>
          <ul className="lgn-panel__list">
            <li>
              <span className="lgn-panel__icon"><FaBookOpen aria-hidden="true" /></span>
              <span>Articles with practical insights</span>
            </li>
            <li>
              <span className="lgn-panel__icon"><FaCirclePlay aria-hidden="true" /></span>
              <span>Video lessons</span>
            </li>
            <li>
              <span className="lgn-panel__icon"><FaHandHoldingHeart aria-hidden="true" /></span>
              <span>Curated mental health resources</span>
            </li>
          </ul>
        </div>
      </aside>
      <div className="login-form-wrapper lgn-card">
        <h1 className="seo-only">Login | MindWork360</h1>
        <h2 className="seo-only">Access Your MindWork360 Account</h2>
        <h2>Log in</h2>

        <button className="social-btn google-btn">Continue with Google</button>
        <button className="social-btn apple-btn">Continue with Apple</button>

        <div className="or-separator">
          <span>OR</span>
        </div>

        <form>
          <div className="login-form-group">
            <label htmlFor="email">Email address</label>
            <input type="email" id="email" />
          </div>

          <div className="login-form-group">
            <label htmlFor="password">Your password</label>
            <div className="password-wrapper">
              {/* 5. Set the input type based on state */}
              <input
                type={isPasswordVisible ? 'text' : 'password'}
                id="password"
              />
              {/* 6. Add the icon with an onClick handler */}
              <span className="toggle-password" onClick={togglePasswordVisibility}>
                {isPasswordVisible ? <FaEyeSlash /> : <FaEye />}
              </span>
            </div>
          </div>

          <div className="form-options">
            <div className="keep-signed-in">
              <input type="checkbox" id="keep-signed-in" />
              <label htmlFor="keep-signed-in">Keep me signed in until I sign out.</label>
            </div>
            <Link to="/forgot-password" className="forgot-password-link">Forget your password</Link>
          </div>

          <button type="submit" className="login-btn">Log In</button>
        </form>

        <div className="signup-link">
          <p>Don't have an account? <Link to="/signup">Sign up</Link></p>
        </div>
      </div>
      </div>
    </div>
  );
};

export default LoginPage;