import React, { useCallback, useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import axios from "axios";
import { Link } from "react-router-dom";
import { FiSearch, FiX, FiPhone, FiMapPin, FiChevronRight, FiChevronDown, FiGlobe, FiMail, FiCheckCircle, FiVideo } from "react-icons/fi";
import "./TherapistSearch.css";

const API_URL =
  window.location.hostname === "localhost"
    ? "http://localhost:3000"
    : "https://euphoria-backend-oii0.onrender.com";

const TYPING_DELAY_MS = 400;

const UK_FULL_POSTCODE = /^[A-Z]{1,2}\d[A-Z\d]?\d[A-Z]{2}$/;
const UK_OUTCODE = /^[A-Z]{1,2}\d[A-Z\d]?$/;

// Countries searched in our own directory of therapists who registered on
// MindWork360 (the /partner page) and were approved by our team.
// `ready` accepts the first 3 characters or more, like the US zip search:
// a part code lists therapists whose code starts with it, a full code sorts by distance.
function registryCountry(code, name, codeName, example, ready, maxLength, inputMode, partialHint) {
  const numeric = inputMode === "numeric";
  const shortName = codeName.replace(/ \(.*\)/, "");
  return {
    codeName: shortName,
    kind: "registry",
    label: code,
    name,
    placeholder: `Search by ${codeName.replace(/ \(.*\)/, "")}`,
    hint: {
      title: `Enter a ${name} ${codeName}`,
      lines: [
        <>Type the full {codeName}, e.g. <strong>{example}</strong>, to see the nearest therapists first.</>,
        <>Or type just the {partialHint}, to see a wider area.</>,
        <>We'll show therapists verified by MindWork360, plus those who offer online sessions.</>,
      ],
    },
    ariaLabel: `Find a therapist by ${name} ${codeName}`,
    inputMode,
    maxLength,
    clean: numeric ? (v) => v.replace(/\D/g, "") : (v) => v.toUpperCase().replace(/[^A-Z0-9 ]/g, ""),
    isReady: (v) => ready.test(v.trim()),
    request: (v) => ({ path: "/api/therapists/search", params: { country: code, q: v.trim() } }),
  };
}

// One entry per country the search supports.
const COUNTRIES = {
  US: {
    kind: "npi",
    label: "USA",
    name: "United States",
    placeholder: "Find a therapist by zip",
    hint: {
      title: "Enter a US zip code",
      lines: [
        <>Type the 5-digit zip code, e.g. <strong>10001</strong>.</>,
        <>Or type just the first 3 digits, e.g. <strong>100</strong>, to see a wider area.</>,
      ],
    },
    ariaLabel: "Find a therapist by US zip code",
    inputMode: "numeric",
    maxLength: 5,
    clean: (v) => v.replace(/\D/g, ""),
    isReady: (v) => /^\d{3,5}$/.test(v),
    request: (v) => ({ path: "/api/therapists", params: { zip: v } }),
  },
  UK: {
    kind: "nhs",
    label: "UK",
    name: "United Kingdom",
    placeholder: "Search by postcode",
    hint: {
      title: "Enter a UK postcode",
      lines: [
        <>Type the full postcode, e.g. <strong>SW1A 1AA</strong>, or just the first part, e.g. <strong>SW1</strong>.</>,
        <>We'll show the nearest NHS therapy services, closest first, with the distance from your postcode.</>,
        <>Covers England. For Scotland, Wales or Northern Ireland we'll point you to the right NHS service.</>,
      ],
    },
    ariaLabel: "Find NHS therapy services by UK postcode",
    inputMode: "text",
    maxLength: 8,
    clean: (v) => v.toUpperCase().replace(/[^A-Z0-9 ]/g, ""),
    isReady: (v) => {
      const pc = v.replace(/\s/g, "");
      return UK_FULL_POSTCODE.test(pc) || UK_OUTCODE.test(pc);
    },
    request: (v) => ({ path: "/api/therapists/uk", params: { postcode: v.replace(/\s/g, "") } }),
  },
  AU: registryCountry("AU", "Australia", "postcode", "2000", /^\d{3,4}$/, 4, "numeric", <>first 3 digits, e.g. <strong>200</strong></>),
  CA: registryCountry("CA", "Canada", "postal code", "M5V 2T6", /^[A-Z]\d[A-Z]( ?\d([A-Z](\d)?)?)?$/, 7, "text", <>first 3 characters, e.g. <strong>M5V</strong></>),
  DE: registryCountry("DE", "Germany", "postcode (PLZ)", "10115", /^\d{3,5}$/, 5, "numeric", <>first 3 digits, e.g. <strong>101</strong></>),
  IN: registryCountry("IN", "India", "PIN code", "560001", /^\d{3,6}$/, 6, "numeric", <>first 3 digits, e.g. <strong>560</strong></>),
  IE: registryCountry("IE", "Ireland", "Eircode", "D02 X285", /^[A-Z]\d[\dW]( ?[A-Z\d]{0,4})?$/, 8, "text", <>first 3 characters, e.g. <strong>D02</strong></>),
  CH: registryCountry("CH", "Switzerland", "postcode (PLZ)", "8001", /^\d{3,4}$/, 4, "numeric", <>first 3 digits, e.g. <strong>800</strong></>),
};

// Small flag images drawn as SVG, because Windows doesn't show flag emojis.
function Flag({ code }) {
  const id = useId().replace(/:/g, "");
  if (code === "UK") {
    return (
      <svg className="ts-flag" viewBox="0 0 60 30" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
        <clipPath id={`${id}s`}><path d="M0,0 v30 h60 v-30 z" /></clipPath>
        <clipPath id={`${id}t`}><path d="M30,15 h30 v15 z v15 h-30 z h-30 v-15 z v-15 h30 z" /></clipPath>
        <g clipPath={`url(#${id}s)`}>
          <path d="M0,0 v30 h60 v-30 z" fill="#012169" />
          <path d="M0,0 L60,30 M60,0 L0,30" stroke="#fff" strokeWidth="6" />
          <path d="M0,0 L60,30 M60,0 L0,30" clipPath={`url(#${id}t)`} stroke="#C8102E" strokeWidth="4" />
          <path d="M30,0 v30 M0,15 h60" stroke="#fff" strokeWidth="10" />
          <path d="M30,0 v30 M0,15 h60" stroke="#C8102E" strokeWidth="6" />
        </g>
      </svg>
    );
  }
  const box = (vb, children) => (
    <svg className="ts-flag" viewBox={vb} aria-hidden="true" preserveAspectRatio="xMidYMid slice">
      {children}
    </svg>
  );
  if (code === "DE") {
    return box("0 0 5 3", <>
      <rect width="5" height="1" fill="#000" />
      <rect y="1" width="5" height="1" fill="#DD0000" />
      <rect y="2" width="5" height="1" fill="#FFCE00" />
    </>);
  }
  if (code === "IE") {
    return box("0 0 6 3", <>
      <rect width="2" height="3" fill="#169B62" />
      <rect x="2" width="2" height="3" fill="#fff" />
      <rect x="4" width="2" height="3" fill="#FF883E" />
    </>);
  }
  if (code === "IN") {
    return box("0 0 30 20", <>
      <rect width="30" height="6.67" fill="#FF9933" />
      <rect y="6.67" width="30" height="6.67" fill="#fff" />
      <rect y="13.33" width="30" height="6.67" fill="#138808" />
      <circle cx="15" cy="10" r="2.6" fill="none" stroke="#000080" strokeWidth="0.6" />
      <circle cx="15" cy="10" r="0.6" fill="#000080" />
      <path d="M15 7.4V12.6M12.4 10H17.6M13.16 8.16L16.84 11.84M16.84 8.16L13.16 11.84" stroke="#000080" strokeWidth="0.3" />
    </>);
  }
  if (code === "CH") {
    return box("0 0 32 32", <>
      <rect width="32" height="32" fill="#DA291C" />
      <rect x="13" y="6" width="6" height="20" fill="#fff" />
      <rect x="6" y="13" width="20" height="6" fill="#fff" />
    </>);
  }
  if (code === "CA") {
    return box("0 0 40 20", <>
      <rect width="40" height="20" fill="#fff" />
      <rect width="10" height="20" fill="#D52B1E" />
      <rect x="30" width="10" height="20" fill="#D52B1E" />
      <path
        d="M20 3 L21.3 6 L23 5.3 L22.4 9 L25 7.3 L25.6 8.6 L27.5 8.3 L26.6 10.6 L27.6 11.2 L23.6 13.8 L24 15 L20.5 14.5 L20.5 17.5 L19.5 17.5 L19.5 14.5 L16 15 L16.4 13.8 L12.4 11.2 L13.4 10.6 L12.5 8.3 L14.4 8.6 L15 7.3 L17.6 9 L17 5.3 L18.7 6 Z"
        fill="#D52B1E"
      />
    </>);
  }
  if (code === "AU") {
    // Blue ensign: Union Jack in the corner, Commonwealth star and Southern Cross.
    return box("0 0 60 30", <>
      <rect width="60" height="30" fill="#012169" />
      <svg width="30" height="15" viewBox="0 0 60 30">
        <clipPath id={`${id}au`}><path d="M30,15 h30 v15 z v15 h-30 z h-30 v-15 z v-15 h30 z" /></clipPath>
        <path d="M0,0 L60,30 M60,0 L0,30" stroke="#fff" strokeWidth="6" />
        <path d="M0,0 L60,30 M60,0 L0,30" clipPath={`url(#${id}au)`} stroke="#C8102E" strokeWidth="4" />
        <path d="M30,0 v30 M0,15 h60" stroke="#fff" strokeWidth="10" />
        <path d="M30,0 v30 M0,15 h60" stroke="#C8102E" strokeWidth="6" />
      </svg>
      <circle cx="15" cy="22.5" r="3" fill="#fff" />
      <circle cx="45" cy="25" r="1.6" fill="#fff" />
      <circle cx="38" cy="13" r="1.6" fill="#fff" />
      <circle cx="45" cy="5" r="1.6" fill="#fff" />
      <circle cx="51.5" cy="11" r="1.6" fill="#fff" />
      <circle cx="48" cy="16" r="1" fill="#fff" />
    </>);
  }
  // USA: 13 stripes and a blue corner with a grid of stars (dots at this size).
  return (
    <svg className="ts-flag" viewBox="0 0 7410 3900" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
      <rect width="7410" height="3900" fill="#B22234" />
      <path d="M0,450H7410M0,1050H7410M0,1650H7410M0,2250H7410M0,2850H7410M0,3450H7410" stroke="#fff" strokeWidth="300" />
      <rect width="2964" height="2100" fill="#3C3B6E" />
      <pattern id={`${id}st`} width="494" height="420" patternUnits="userSpaceOnUse">
        <circle cx="247" cy="210" r="95" fill="#fff" />
      </pattern>
      <rect width="2964" height="2100" fill={`url(#${id}st)`} />
    </svg>
  );
}

// Country picker with flags (a native <select> can't show images).
function CountryPicker({ value, onChange }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    if (!open) return;
    const onClick = (e) => ref.current && !ref.current.contains(e.target) && setOpen(false);
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const pick = (code) => {
    setOpen(false);
    if (code !== value) onChange(code);
  };

  return (
    <div className="ts-country" ref={ref}>
      <button
        type="button"
        className="ts-country-btn"
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`Country: ${COUNTRIES[value].name}. Change country`}
      >
        <Flag code={value} />
        <span className="ts-country-code">{COUNTRIES[value].label}</span>
        <FiChevronDown className={`ts-country-caret${open ? " is-open" : ""}`} aria-hidden="true" />
      </button>
      {open && (
        <ul className="ts-country-list" role="listbox" aria-label="Country">
          {Object.entries(COUNTRIES).map(([code, c]) => (
            <li key={code} role="option" aria-selected={code === value}>
              <button
                type="button"
                className={`ts-country-opt${code === value ? " is-active" : ""}`}
                onClick={() => pick(code)}
              >
                <Flag code={code} />
                <span>{c.name}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

// Start with the visitor's country where the browser language makes it clear.
const LANGUAGE_COUNTRY = [
  [/^en-GB/i, "UK"],
  [/^(en|hi|ta|te|bn|mr)-IN/i, "IN"],
  [/^(en|ga)-IE|^ga/i, "IE"],
  [/^(en|fr)-CA/i, "CA"],
  [/^en-AU/i, "AU"],
  [/^(de|fr|it|rm)-CH/i, "CH"],
  [/^de/i, "DE"],
  [/^hi/i, "IN"],
];
const defaultCountry = () => {
  const lang = navigator.language || "";
  const hit = LANGUAGE_COUNTRY.find(([re]) => re.test(lang));
  return hit ? hit[1] : "US";
};

const mapsLink = (a) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    [a.line1, a.line2, a.city, a.state, a.zip || a.postcode].filter(Boolean).join(", ")
  )}`;

// Popup with one NHS service's details (UK search).
function UkServiceModal({ service: s, onClose }) {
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

  const a = s.address;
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
          <div className="tsm-avatar" aria-hidden="true">NHS</div>
          <div>
            <h2 id="tsm-title" className="tsm-name">{s.name}</h2>
            {(s.subType || s.type) && <p className="tsm-muted">{s.subType || s.type}</p>}
          </div>
        </div>

        <div className="tsm-chips">
          {s.services.map((x) => (
            <span className="tsm-chip" key={x}>{x}</span>
          ))}
        </div>

        <div className="tsm-section">
          <h3>Address</h3>
          <p>
            {a.line1}
            {a.line2 && `, ${a.line2}`}
            <br />
            {[a.city, a.county, a.postcode].filter(Boolean).join(", ")}
            {s.distanceMiles != null && (
              <span className="tsm-muted"> · {s.distanceMiles} miles away</span>
            )}
          </p>
          <div className="tsm-actions">
            {s.phone && (
              <a className="tsm-btn tsm-btn--primary" href={`tel:${s.phone.replace(/[^\d+]/g, "")}`}>
                <FiPhone /> {s.phone}
              </a>
            )}
            {s.website && (
              <a className="tsm-btn" href={s.website} target="_blank" rel="noopener noreferrer">
                <FiGlobe /> Website
              </a>
            )}
            {s.email && (
              <a className="tsm-btn" href={`mailto:${s.email}`}>
                <FiMail /> Email
              </a>
            )}
            <a className="tsm-btn" href={mapsLink(a)} target="_blank" rel="noopener noreferrer">
              <FiMapPin /> Directions
            </a>
          </div>
        </div>

        <div className="tsm-section tsm-foot">
          {s.odsCode && (
            <p>
              NHS ODS code: <strong>{s.odsCode}</strong>
            </p>
          )}
          <p className="tsm-note">
            From the NHS England Directory of Healthcare Services. MindWork does not endorse
            any service; please contact them to confirm availability and referral routes. In
            crisis? Call 999, or NHS 111 and choose the mental health option. Samaritans: 116 123.
          </p>
        </div>
      </div>
    </div>,
    document.body
  );
}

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

const SESSION_LABEL = { in_person: "In person", online: "Online", both: "In person & online" };
const initials = (name) => name.split(" ").map((p) => p[0]).slice(0, 2).join("").toUpperCase();

// Tidies text typed by therapists, e.g. "btm layout , 2nd stage" -> "btm layout, 2nd stage".
const tidy = (v) => String(v || "").replace(/\s+,/g, ",").replace(/\s{2,}/g, " ").trim();
const distanceText = (d, unit) => (d < 1 ? `Less than 1 ${unit} away` : `${d} ${unit} away`);
const BIO_PREVIEW = 220; // characters shown before "Read more"

// Popup with a MindWork360-verified therapist's profile.
function RegistryTherapistModal({ therapist: t, onClose }) {
  const [showFullBio, setShowFullBio] = useState(false);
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

  const bio = (t.bio || "").trim();
  const longBio = bio.length > BIO_PREVIEW;
  const shownBio = longBio && !showFullBio ? `${bio.slice(0, BIO_PREVIEW).replace(/\s+\S*$/, "")}…` : bio;
  const inPerson = t.sessionType !== "online";
  const street = tidy(t.address);
  const town = [tidy(t.city), t.postcode].filter(Boolean).join(" ");

  const details = [
    ["Sessions", SESSION_LABEL[t.sessionType]],
    ["Languages", t.languages.join(", ")],
    ["Experience", t.experience],
    ["Qualification", tidy(t.qualification)],
    ["Approaches", t.approaches.join(", ")],
    ["Registered with", <>{t.regulator}{t.licenceNumber && <span className="tsm-muted"> · #{t.licenceNumber}</span>}</>],
  ].filter(([, v]) => v);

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
            {t.photoUrl ? <img src={t.photoUrl} alt="" /> : initials(t.name)}
          </div>
          <div>
            <h2 id="tsm-title" className="tsm-name">{t.name}</h2>
            <p className="tsm-muted">{tidy(t.title)}</p>
          </div>
        </div>

        <div className="tsm-chips">
          <span className="tsm-chip tsm-chip--verified">
            <FiCheckCircle aria-hidden="true" /> Verified by MindWork360
          </span>
          {t.supportAreas.map((x) => (
            <span className="tsm-chip" key={x}>{x}</span>
          ))}
        </div>

        {bio && (
          <div className="tsm-section">
            <h3>About</h3>
            <p className="tsm-bio">
              {shownBio}
              {longBio && (
                <>
                  {" "}
                  <button type="button" className="tsm-more" onClick={() => setShowFullBio((v) => !v)}>
                    {showFullBio ? "Show less" : "Read more"}
                  </button>
                </>
              )}
            </p>
          </div>
        )}

        <div className="tsm-section">
          <h3>{inPerson ? "Practice" : "Online sessions"}</h3>
          {inPerson ? (
            <p>
              {street && <>{street}<br /></>}
              {town}
              {t.distance != null && t.match === "nearby" && (
                <span className="tsm-muted"> · {distanceText(t.distance, t.unit)}</span>
              )}
            </p>
          ) : (
            <p>Sees clients online{town && <span className="tsm-muted"> · based in {tidy(t.city)}</span>}</p>
          )}
          <div className="tsm-actions">
            {t.phone && (
              <a className="tsm-btn tsm-btn--primary" href={`tel:${t.phone.replace(/[^\d+]/g, "")}`}>
                <FiPhone /> {t.phone}
              </a>
            )}
            {t.email && (
              <a className="tsm-btn" href={`mailto:${t.email}`}>
                <FiMail /> Email
              </a>
            )}
            {t.website && (
              <a className="tsm-btn" href={t.website} target="_blank" rel="noopener noreferrer">
                <FiGlobe /> Website
              </a>
            )}
            {inPerson && town && (
              <a className="tsm-btn" href={mapsLink({ line1: street, city: t.city, postcode: t.postcode })} target="_blank" rel="noopener noreferrer">
                <FiMapPin /> Directions
              </a>
            )}
          </div>
        </div>

        <div className="tsm-section">
          <h3>Details</h3>
          <dl className="tsm-facts">
            {details.map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="tsm-section tsm-foot">
          <p className="tsm-note">
            Registered with MindWork360; our team checked their professional registration. MindWork360 does not
            endorse any provider; please confirm fees and availability directly. In crisis? Call your local
            emergency number.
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
  const [country, setCountry] = useState(defaultCountry);
  const [zip, setZip] = useState(""); // the zip code or postcode typed
  const [results, setResults] = useState(null);
  const [searchedZip, setSearchedZip] = useState("");
  const [notice, setNotice] = useState(null);
  const [partial, setPartial] = useState(false); // searched with only the start of a code // e.g. "Our search covers England..."
  const [focused, setFocused] = useState(false); // shows the "how to type" hint
  const inputRef = useRef(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState(null);
  const wrapRef = useRef(null);
  const requestId = useRef(0);
  const closeModal = useCallback(() => setSelected(null), []);
  const cfg = COUNTRIES[country];
  const isUk = cfg.kind === "nhs";
  const isRegistry = cfg.kind === "registry";

  // Opening a therapist closes the results list and clears the search box.
  const openTherapist = (t) => {
    setSelected({ country, item: t });
    setZip(""); // also closes and empties the results list
  };

  const changeCountry = (c) => {
    setCountry(c);
    setZip("");
    inputRef.current && inputRef.current.focus(); // shows the new country's hint
  };

  const runSearch = async (value) => {
    const id = ++requestId.current;
    const { path, params } = cfg.request(value);
    setLoading(true);
    setError("");
    setOpen(true);
    try {
      const res = await axios.get(`${API_URL}${path}`, { params });
      if (id !== requestId.current) return; // a newer search has started
      const unit = res.data.unit;
      setResults((res.data.therapists || []).map((t) => (unit ? { ...t, unit } : t)));
      setSearchedZip(res.data.postcode || value);
      setPartial(!!res.data.partial);
      setNotice(res.data.notice ? { text: res.data.notice, link: res.data.alternative } : null);
    } catch (err) {
      if (id !== requestId.current) return;
      setResults(null);
      setNotice(null);
      setError(
        err.response?.data?.message || "Something went wrong. Please try again in a few minutes."
      );
    } finally {
      if (id === requestId.current) setLoading(false);
    }
  };

  // Search automatically a moment after the user stops typing.
  useEffect(() => {
    if (!cfg.isReady(zip)) {
      requestId.current++; // ignore any search still in flight
      setResults(null);
      setNotice(null);
      setError("");
      setLoading(false);
      setOpen(false);
      return;
    }
    const timer = setTimeout(() => runSearch(zip), TYPING_DELAY_MS);
    return () => clearTimeout(timer);
  }, [zip, country]); // eslint-disable-line react-hooks/exhaustive-deps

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
    if (cfg.isReady(zip)) runSearch(zip);
  };

  const heading = loading
    ? "Searching..."
    : !results
    ? ""
    : isRegistry
    ? results.length === 0
      ? partial
        ? `No verified therapists in ${cfg.codeName}s starting ${searchedZip} yet`
        : `No verified therapists near ${searchedZip} yet`
      : `${results.length} verified therapist${results.length === 1 ? "" : "s"} ${
          partial ? `in ${cfg.codeName}s starting ${searchedZip}` : `near ${searchedZip}`
        }`
    : isUk
    ? results.length === 0
      ? notice
        ? `No results for ${searchedZip}`
        : `No NHS therapy services found near ${searchedZip}`
      : `${results.length} nearest NHS therapy service${results.length === 1 ? "" : "s"} to ${searchedZip}`
    : results.length === 0
    ? `No therapists found for ${searchedZip}`
    : `${results.length} therapist${results.length === 1 ? "" : "s"} ${
        searchedZip.length < 5 ? `in zip codes starting ${searchedZip}` : `in ${searchedZip}`
      }`;

  return (
    <div className={`ts-search ts-search--${variant}`} ref={wrapRef}>
      <form className="ts-search-form" onSubmit={handleSubmit} role="search">
        <CountryPicker value={country} onChange={changeCountry} />
        <FiSearch className="ts-search-icon" aria-hidden="true" />
        <input
          type="search"
          inputMode={cfg.inputMode}
          autoComplete="off"
          maxLength={cfg.maxLength}
          placeholder={cfg.placeholder}
          value={zip}
          onChange={(e) => setZip(cfg.clean(e.target.value))}
          ref={inputRef}
          onFocus={() => {
            setFocused(true);
            (results || error) && setOpen(true);
          }}
          onBlur={() => setFocused(false)}
          aria-label={cfg.ariaLabel}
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

      {focused && !cfg.isReady(zip) && (
        <div className="ts-search-panel ts-search-hint" role="note">
          <p className="ts-search-hint-title">{cfg.hint.title}</p>
          <ul>
            {cfg.hint.lines.map((line, i) => (
              <li key={i}>{line}</li>
            ))}
          </ul>
        </div>
      )}

      {open && (loading || error || results) && (
        <div className="ts-search-panel">
          <div className="ts-search-panel-head">
            <span>{heading}</span>
            {loading && <span className="ts-search-spinner" aria-hidden="true" />}
          </div>

          {error && <p className="ts-search-msg ts-search-msg--error">{error}</p>}
          {notice && !loading && (
            <p className="ts-search-msg">
              {notice.text}{" "}
              {notice.link && (
                <a href={notice.link.url} target="_blank" rel="noopener noreferrer">
                  Open {notice.link.name}
                </a>
              )}
            </p>
          )}
          {results && results.length === 0 && !loading && !notice && !isRegistry && (
            <p className="ts-search-msg">Try a nearby {isUk ? "postcode" : "zip code"}.</p>
          )}
          {isRegistry && results && results.length === 0 && !loading && (
            <p className="ts-search-msg">
              Therapists in {cfg.name} are joining MindWork360 now. Try a nearby {cfg.placeholder.replace("Search by ", "")}, or check back soon.{" "}
              <Link to="/partner" onClick={() => setOpen(false)}>Are you a therapist? Join us</Link>
            </p>
          )}
          {cfg.kind === "npi" && results && results.length > 0 && searchedZip.length < 5 && (
            <p className="ts-search-msg">Type the full 5-digit zip code to narrow the list.</p>
          )}

          {isRegistry && partial && results && results.length > 0 && !loading && (
            <p className="ts-search-msg">Type the full {cfg.codeName} to see the nearest first, with distances.</p>
          )}
          {isRegistry && results && results.length > 0 && (
            <ul className="ts-search-list">
              {results.map((t) => (
                <li key={t.id}>
                  <button type="button" className="ts-search-row" onClick={() => openTherapist(t)}>
                    <span className="ts-search-row-text">
                      <span className="ts-search-name">
                        {t.name}
                        <FiCheckCircle className="ts-search-verified" aria-label="Verified by MindWork360" />
                      </span>
                      <span className="ts-search-spec">{t.title}</span>
                      <span className="ts-search-addr">
                        {t.match === "online" ? (
                          <><FiVideo aria-hidden="true" /> Online sessions</>
                        ) : (
                          <>
                            {[t.city, t.postcode].filter(Boolean).join(", ")}
                            {t.distance != null && ` · ${t.distance} ${t.unit}`}
                          </>
                        )}
                      </span>
                    </span>
                    <FiChevronRight className="ts-search-arrow" aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ul>
          )}

          {isUk && results && results.length > 0 && (
            <ul className="ts-search-list">
              {results.map((s) => (
                <li key={s.odsCode || s.name}>
                  <button type="button" className="ts-search-row" onClick={() => openTherapist(s)}>
                    <span className="ts-search-row-text">
                      <span className="ts-search-name">{s.name}</span>
                      <span className="ts-search-spec">{s.services[0]}</span>
                      <span className="ts-search-addr">
                        {[s.address.city, s.address.postcode].filter(Boolean).join(", ")}
                        {s.distanceMiles != null && ` · ${s.distanceMiles} mi`}
                      </span>
                    </span>
                    <FiChevronRight className="ts-search-arrow" aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ul>
          )}

          {cfg.kind === "npi" && results && results.length > 0 && (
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

      {selected && COUNTRIES[selected.country].kind === "nhs" && (
        <UkServiceModal service={selected.item} onClose={closeModal} />
      )}
      {selected && COUNTRIES[selected.country].kind === "npi" && (
        <TherapistModal therapist={selected.item} onClose={closeModal} />
      )}
      {selected && COUNTRIES[selected.country].kind === "registry" && (
        <RegistryTherapistModal therapist={selected.item} onClose={closeModal} />
      )}
    </div>
  );
}

export default TherapistSearch;
