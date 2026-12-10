import React, { useMemo, useState } from "react";
import { FaMagnifyingGlass, FaPhone, FaTriangleExclamation, FaArrowUpRightFromSquare } from "react-icons/fa6";
import { CRISIS_HOTLINES, HOTLINES_SOURCE_URL } from "./data/crisisHotlines";

const INITIAL_COUNT = 12;

/* Searchable list of crisis and suicide hotlines by country (styles: TopicModern.css, .tp-hotlines). */
const CrisisHotlines = () => {
  const [query, setQuery] = useState("");
  const [showAll, setShowAll] = useState(false);

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return CRISIS_HOTLINES;
    return CRISIS_HOTLINES.filter(
      (c) => c.country.toLowerCase().includes(q) || c.code.toLowerCase() === q
    );
  }, [query]);

  const searching = query.trim() !== "";
  const visible = searching || showAll ? matches : matches.slice(0, INITIAL_COUNT);

  return (
    <div className="tp-hotlines">
      <div className="tp-hotlines__alert" role="note">
        <span className="tp-hotlines__alert-icon" aria-hidden="true">
          <FaTriangleExclamation />
        </span>
        <p>
          <strong>In immediate danger?</strong> Call your local emergency number now. The hotlines below
          are free, confidential and staffed by people trained to help.
        </p>
      </div>

      <div className="tp-hotlines__bar">
        <label className="tp-hotlines__search">
          <FaMagnifyingGlass aria-hidden="true" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search your country…"
            aria-label="Search hotlines by country"
          />
        </label>
        <span className="tp-hotlines__count">
          {searching ? `${matches.length} of ${CRISIS_HOTLINES.length}` : CRISIS_HOTLINES.length} countries
        </span>
      </div>

      {visible.length ? (
        <ul className="tp-hotlines__grid">
          {visible.map((c) => (
            <li className="tp-hotline" key={c.code + c.country}>
              <div className="tp-hotline__head">
                <span className="tp-hotline__code" aria-hidden="true">{c.code.toUpperCase()}</span>
                <h3 className="tp-hotline__country">{c.country}</h3>
              </div>
              <dl className="tp-hotline__lines">
                {c.lines.map((l, i) => (
                  <div className="tp-hotline__line" key={i}>
                    <dt>{l.label}</dt>
                    <dd>
                      {l.contacts.map((k) => (
                        <a key={k.href + k.text} href={k.href} className="tp-hotline__tel">
                          <FaPhone aria-hidden="true" />
                          {k.text}
                        </a>
                      ))}
                    </dd>
                  </div>
                ))}
              </dl>
            </li>
          ))}
        </ul>
      ) : (
        <p className="tp-hotlines__empty">
          No country matches “{query}”. If yours isn't listed, call your local emergency number.
        </p>
      )}

      {!searching && !showAll && matches.length > INITIAL_COUNT && (
        <div className="tp-hotlines__more">
          <button type="button" className="tp-btn" onClick={() => setShowAll(true)}>
            Show all {matches.length} countries
          </button>
        </div>
      )}

      <p className="tp-hotlines__source">
        Numbers compiled from{" "}
        <a href={HOTLINES_SOURCE_URL} target="_blank" rel="noopener noreferrer">
          OpenCounseling's International Suicide Hotlines
          <FaArrowUpRightFromSquare aria-hidden="true" />
        </a>
        . Services change over time, so please confirm a number if you can.
      </p>
    </div>
  );
};

export default CrisisHotlines;
