import React, { useMemo, useRef, useState } from "react";
import { FaMagnifyingGlass, FaPhone, FaTriangleExclamation, FaXmark } from "react-icons/fa6";
import { CRISIS_HOTLINES } from "./data/crisisHotlines";
import "./CrisisHotlines.css";

const Tel = ({ contact }) => (
  <a href={contact.href} className="ch-tel">
    <FaPhone aria-hidden="true" />
    {contact.text}
  </a>
);

/* Searchable, scrollable table of crisis and suicide hotlines by country (styles: CrisisHotlines.css). */
const CrisisHotlines = () => {
  const [query, setQuery] = useState("");
  const scrollRef = useRef(null);

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return CRISIS_HOTLINES;
    return CRISIS_HOTLINES.filter(
      (c) => c.country.toLowerCase().includes(q) || c.code.toLowerCase() === q
    );
  }, [query]);

  const groups = useMemo(() => {
    const map = new Map();
    matches.forEach((c) => {
      const l = c.country.charAt(0).toUpperCase();
      if (!map.has(l)) map.set(l, []);
      map.get(l).push(c);
    });
    return [...map.entries()];
  }, [matches]);
  const letters = groups.map(([l]) => l);

  const jumpTo = (letter) => {
    const box = scrollRef.current;
    const row = box && box.querySelector(`[data-letter="${letter}"]`);
    if (!box || !row) return;
    const top = box.scrollTop + row.getBoundingClientRect().top - box.getBoundingClientRect().top;
    box.scrollTo({ top, behavior: "smooth" });
  };

  return (
    <div className="ch-hotlines">
      <div className="ch-alert" role="note">
        <span className="ch-alert__icon" aria-hidden="true">
          <FaTriangleExclamation />
        </span>
        <p>
          <strong>In immediate danger?</strong> Call your local emergency number now. The hotlines below
          are free, confidential and staffed by people trained to help.
        </p>
      </div>

      <div className="ch-panel">
        <div className="ch-toolbar">
          <label className="ch-search">
            <FaMagnifyingGlass aria-hidden="true" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search your country…"
              aria-label="Search hotlines by country"
            />
            {query && (
              <button type="button" className="ch-search__clear" onClick={() => setQuery("")} aria-label="Clear search">
                <FaXmark aria-hidden="true" />
              </button>
            )}
          </label>
          <span className="ch-count">
            <strong>{matches.length}</strong> {matches.length === 1 ? "country" : "countries"}
          </span>
        </div>

        {letters.length > 1 && (
          <nav className="ch-letters" aria-label="Jump to letter">
            {letters.map((l) => (
              <button type="button" key={l} className="ch-letter" onClick={() => jumpTo(l)}>
                {l}
              </button>
            ))}
          </nav>
        )}

        {matches.length ? (
          <div className="ch-scroll" ref={scrollRef}>
            {groups.map(([letter, countries]) => (
              <section className="ch-group" key={letter} data-letter={letter}>
                <h3 className="ch-group__letter">{letter}</h3>
                <ul className="ch-grid">
                  {countries.map((c) => {
                    const emergency = c.lines.filter((l) => l.label === "Emergency").flatMap((l) => l.contacts);
                    const others = c.lines.filter((l) => l.label !== "Emergency");
                    return (
                      <li className="ch-card" key={c.code + c.country}>
                        <div className="ch-card__head">
                          <span className="ch-code" aria-hidden="true">{c.code.toUpperCase()}</span>
                          <span className="ch-card__country">{c.country}</span>
                        </div>
                        <dl className="ch-card__rows">
                          <div className="ch-row">
                            <dt>Emergency</dt>
                            <dd>
                              {emergency.length ? (
                                emergency.map((k) => <Tel key={k.href + k.text} contact={k} />)
                              ) : (
                                <span className="ch-none">Not listed</span>
                              )}
                            </dd>
                          </div>
                          {others.length ? (
                            others.map((l, j) => (
                              <div className="ch-row" key={j}>
                                <dt>
                                  {l.label === "Suicide Hotline"
                                    ? "Crisis line"
                                    : l.label.replace(/^Suicide Hotline\s*/, "")}
                                </dt>
                                <dd>
                                  {l.contacts.map((k) => (
                                    <Tel key={k.href + k.text} contact={k} />
                                  ))}
                                </dd>
                              </div>
                            ))
                          ) : (
                            <div className="ch-row">
                              <dt>Crisis line</dt>
                              <dd>
                                <span className="ch-none">Use emergency</span>
                              </dd>
                            </div>
                          )}
                        </dl>
                      </li>
                    );
                  })}
                </ul>
              </section>
            ))}
          </div>
        ) : (
          <p className="ch-empty">
            No country matches “{query}”. If yours isn't listed, call your local emergency number.
          </p>
        )}
      </div>
    </div>
  );
};

export default CrisisHotlines;
