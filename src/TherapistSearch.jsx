import React, { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import axios from "axios";
import { FiSearch, FiX, FiPhone, FiMapPin, FiChevronRight } from "react-icons/fi";
import "./TherapistSearch.css";

const API_URL =
  window.location.hostname === "localhost"
    ? "http://localhost:3000"
    : "https://euphoria-backend-oii0.onrender.com";

const MIN_DIGITS = 3;
const TYPING_DELAY_MS = 400;

const mapsLink = (a) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    [a.line1, a.line2, a.city, a.state, a.zip].filter(Boolean).join(", ")
  )}`;

const formatDate = (d) => {
  if (!d) return null;
  const date = new Date(d);
  return isNaN(date)
    ? d
    : date.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
};

// Popup with one therapist's full details.
function TherapistModal({ therapist: t, onClose }) {
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [onClose]);

  return createPortal(
    <div className="tsm-overlay" onMouseDown={onClose}>
      <div
        className="tsm-box"
        role="dialog"
        aria-modal="true"
        aria-labelledby="tsm-title"
        onMouseDown={(e) => e.stopPropagation()}
      >
        <button type="button" className="tsm-close" onClick={onClose} aria-label="Close">
          <FiX />
        </button>

        <div className="tsm-head">
          <div className="tsm-avatar" aria-hidden="true">
            {t.name.split(" ").map((p) => p[0]).slice(0, 2).join("")}
          </div>
          <div>
            <h2 id="tsm-title" className="tsm-name">
              {t.name}
              {t.credential && <span className="tsm-cred">, {t.credential}</span>}
            </h2>
            {t.gender && <p className="tsm-muted">{t.gender}</p>}
          </div>
        </div>

        <div className="tsm-chips">
          {t.specialties.map((s) => (
            <span className="tsm-chip" key={s}>{s}</span>
          ))}
        </div>

        <div className="tsm-section">
          <h3>Office</h3>
          <p>
            {t.address.line1}
            {t.address.line2 && `, ${t.address.line2}`}
            <br />
            {t.address.city}, {t.address.state} {t.address.zip}
          </p>
          <div className="tsm-actions">
            {t.phone && (
              <a className="tsm-btn tsm-btn--primary" href={`tel:${t.phone.replace(/\D/g, "")}`}>
                <FiPhone /> {t.phone}
              </a>
            )}
            <a className="tsm-btn" href={mapsLink(t.address)} target="_blank" rel="noopener noreferrer">
              <FiMapPin /> Directions
            </a>
          </div>
        </div>

        {t.otherLocations && t.otherLocations.length > 0 && (
          <div className="tsm-section">
            <h3>Other locations</h3>
            <ul className="tsm-list">
              {t.otherLocations.map((a, i) => (
                <li key={i}>
                  {a.line1}
                  {a.line2 && `, ${a.line2}`}, {a.city}, {a.state} {a.zip}
                  {a.phone && <> · <a href={`tel:${a.phone.replace(/\D/g, "")}`}>{a.phone}</a></>}
                </li>
              ))}
            </ul>
          </div>
        )}

        {t.licenses && t.licenses.length > 0 && (
          <div className="tsm-section">
            <h3>Licenses</h3>
            <ul className="tsm-list">
              {t.licenses.map((l, i) => (
                <li key={i}>
                  {l.specialty}
                  {(l.state || l.number) && (
                    <span className="tsm-muted">
                      {" "}— {[l.state, l.number].filter(Boolean).join(" #")}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="tsm-section tsm-foot">
          <p>
            NPI number: <strong>{t.npi}</strong>
            {t.lastUpdated && <> · Record updated {formatDate(t.lastUpdated)}</>}
          </p>
          <a
            href={`https://npiregistry.cms.hhs.gov/provider-view/${t.npi}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            View official record
          </a>
          <p className="tsm-note">
            From the U.S. government's public NPI Registry. MindWork does not endorse any
            provider; please confirm licensing, availability and insurance directly. In
            crisis? Call or text 988.
          </p>
        </div>
      </div>
    </div>,
    document.body
  );
}

// Zip-code therapist search shown in the header.
// variant="desktop": compact box in the top nav, results in a dropdown.
// variant="menu": full-width box in the slide-out menu, results below it.
function TherapistSearch({ variant = "desktop" }) {
  const [zip, setZip] = useState("");
  const [results, setResults] = useState(null);
  const [searchedZip, setSearchedZip] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState(null);
  const wrapRef = useRef(null);
  const requestId = useRef(0);
  const closeModal = useCallback(() => setSelected(null), []);

  // Opening a therapist closes the results list and clears the search box.
  const openTherapist = (t) => {
    setSelected(t);
    setZip(""); // also closes and empties the results list
  };

  const runSearch = async (value) => {
    const id = ++requestId.current;
    setLoading(true);
    setError("");
    setOpen(true);
    try {
      const res = await axios.get(`${API_URL}/api/therapists`, { params: { zip: value } });
      if (id !== requestId.current) return; // a newer search has started
      setResults(res.data.therapists || []);
      setSearchedZip(value);
    } catch (err) {
      if (id !== requestId.current) return;
      setResults(null);
      setError(
        err.response?.data?.message || "Something went wrong. Please try again in a few minutes."
      );
    } finally {
      if (id === requestId.current) setLoading(false);
    }
  };

  // Search automatically a moment after the user stops typing.
  useEffect(() => {
    if (zip.length < MIN_DIGITS) {
      requestId.current++; // ignore any search still in flight
      setResults(null);
      setError("");
      setLoading(false);
      setOpen(false);
      return;
    }
    const timer = setTimeout(() => runSearch(zip), TYPING_DELAY_MS);
    return () => clearTimeout(timer);
  }, [zip]); // eslint-disable-line react-hooks/exhaustive-deps

  // Close the dropdown on an outside click or Escape (but not while the popup is open).
  useEffect(() => {
    if (!open || selected || variant !== "desktop") return;
    const onClick = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) setOpen(false);
    };
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [open, selected, variant]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (zip.length >= MIN_DIGITS) runSearch(zip);
  };

  const heading = loading
    ? "Searching..."
    : results
    ? results.length === 0
      ? `No therapists found for ${searchedZip}`
      : `${results.length} therapist${results.length === 1 ? "" : "s"} ${
          searchedZip.length < 5 ? `in zip codes starting ${searchedZip}` : `in ${searchedZip}`
        }`
    : "";

  return (
    <div className={`ts-search ts-search--${variant}`} ref={wrapRef}>
      <form className="ts-search-form" onSubmit={handleSubmit} role="search">
        <FiSearch className="ts-search-icon" aria-hidden="true" />
        <input
          type="search"
          inputMode="numeric"
          autoComplete="off"
          maxLength={5}
          placeholder="Find a therapist by zip"
          value={zip}
          onChange={(e) => setZip(e.target.value.replace(/\D/g, ""))}
          onFocus={() => (results || error) && setOpen(true)}
          aria-label="Find a therapist by zip code"
        />
        {zip && (
          <button
            type="button"
            className="ts-search-clear"
            onClick={() => setZip("")}
            aria-label="Clear search"
          >
            <FiX />
          </button>
        )}
      </form>

      {open && (loading || error || results) && (
        <div className="ts-search-panel">
          <div className="ts-search-panel-head">
            <span>{heading}</span>
            {loading && <span className="ts-search-spinner" aria-hidden="true" />}
          </div>

          {error && <p className="ts-search-msg ts-search-msg--error">{error}</p>}
          {results && results.length === 0 && !loading && (
            <p className="ts-search-msg">Try a nearby zip code.</p>
          )}
          {results && results.length > 0 && searchedZip.length < 5 && (
            <p className="ts-search-msg">Type the full 5-digit zip code to narrow the list.</p>
          )}

          {results && results.length > 0 && (
            <ul className="ts-search-list">
              {results.map((t) => (
                <li key={t.npi}>
                  <button type="button" className="ts-search-row" onClick={() => openTherapist(t)}>
                    <span className="ts-search-row-text">
                      <span className="ts-search-name">
                        {t.name}
                        {t.credential && <span className="ts-search-cred">, {t.credential}</span>}
                      </span>
                      <span className="ts-search-spec">{t.specialties[0]}</span>
                      <span className="ts-search-addr">
                        {t.address.city}, {t.address.state} {t.address.zip}
                      </span>
                    </span>
                    <FiChevronRight className="ts-search-arrow" aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}

      {selected && <TherapistModal therapist={selected} onClose={closeModal} />}
    </div>
  );
}

export default TherapistSearch;
