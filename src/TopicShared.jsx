// Shared presentational pieces for the six topic pages (styles: TopicModern.css).
import React from "react";
import { Link } from "react-router-dom";
import { FaArrowDown, FaArrowRight, FaChevronDown } from "react-icons/fa6";
import { titleCase } from "./utils/titleCase";

/* Dark forest split hero: text + quick-jump chips on the left, framed banner photo on the right. */
export const TopicHero = ({ eyebrow, title, image, jumps = [], children }) => (
  <section className="tp-hero">
    <div className="tp-hero__inner">
      <div className="tp-hero__text">
        <span className="tp-eyebrow">{eyebrow}</span>
        <h1 className="tp-hero__title">{title}</h1>
        <p className="tp-hero__lead">{children}</p>
        {jumps.length > 0 && (
          <ul className="tp-jump" aria-label="On this page">
            <li className="tp-jump__label">On this page</li>
            {jumps.map((j) => (
              <li key={j.id}>
                <a href={`#${j.id}`}>
                  {titleCase(j.label)} <FaArrowDown aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>
      <figure className="tp-hero__art">
        <img src={image} alt="" role="presentation" />
      </figure>
    </div>
  </section>
);

/* Section heading: eyebrow + title on the left, lead text on the right. */
export const TopicHead = ({ eyebrow, title, children, solo = false }) => (
  <div className={`tp-head${solo || !children ? " tp-head--solo" : ""}`}>
    <div>
      {eyebrow && <span className="tp-eyebrow">{eyebrow}</span>}
      <h2 className="tp-title">{title}</h2>
    </div>
    {children && <div>{children}</div>}
  </div>
);

/* Two-column FAQ using native details/summary; first item open. */
export const TopicFaq = ({ items }) => (
  <div className="tp-faq">
    {items.map((item, idx) => (
      <details className="tp-faq__item" key={item.question} open={idx === 0}>
        <summary className="tp-faq__q">
          <span>{item.question}</span>
          <span className="tp-faq__icon" aria-hidden="true">
            <FaChevronDown />
          </span>
        </summary>
        <p className="tp-faq__a">{item.answer}</p>
      </details>
    ))}
  </div>
);

/* Closing dark-green CTA band to the article and video libraries. */
export const TopicCta = () => (
  <section className="tp-cta">
    <div className="tp-cta__inner">
      <div>
        <span className="tp-eyebrow">Keep exploring</span>
        <h2 className="tp-cta__title">
          Learn more, <em>at your own pace.</em>
        </h2>
      </div>
      <div className="tp-cta__actions">
        <Link to="/blogs" className="tp-btn tp-btn--gold">
          Browse All Articles <FaArrowRight aria-hidden="true" />
        </Link>
        <Link to="/videolessons" className="tp-btn tp-btn--light">
          Watch Video Lessons <FaArrowRight aria-hidden="true" />
        </Link>
      </div>
    </div>
  </section>
);
