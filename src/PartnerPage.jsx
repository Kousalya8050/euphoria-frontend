// PartnerPage.jsx — "Partner with MindWork360" page for therapists.
// Top: the partnership invitation. Bottom: a 4-step registration form.
// Anyone can apply; logged-in members will later get their details filled in.
//
// Submitting sends the application to POST /api/therapists/register. It is
// saved as "pending"; once our team approves it, the therapist appears in the
// header search for their country.

import { useEffect, useMemo, useRef, useState } from "react";
import { Helmet } from "react-helmet-async";
import axios from "axios";
import {
  FaArrowLeft,
  FaArrowRight,
  FaBookOpen,
  FaCircleCheck,
  FaClipboardCheck,
  FaCloudArrowUp,
  FaEye,
  FaEyeSlash,
  FaHandshake,
  FaLock,
  FaPeopleGroup,
  FaSeedling,
  FaUserCheck,
  FaUserDoctor,
  FaXmark,
  FaComments,
  FaMagnifyingGlass,
} from "react-icons/fa6";
import Footer from "./Footer_page";
import {
  APPROACHES,
  COLLABORATION,
  COUNTRIES,
  EXPERIENCE,
  LANGUAGES,
  OTHER_REGULATOR,
  REGULATORS,
  SESSION_TYPES,
  SUPPORT_AREAS,
} from "./partnerData";
import "./PartnerPage.css";

const BENEFITS = [
  {
    Icon: FaPeopleGroup,
    text: "Connect with people who are actively looking for support and guidance",
  },
  {
    Icon: FaComments,
    text: "Share your expertise in a kind, supportive, and respectful community",
  },
  {
    Icon: FaBookOpen,
    text: "Bring clinical knowledge into everyday life through our blogs, forums, and research summaries and other content",
  },
  {
    Icon: FaSeedling,
    text: "Grow with a welcoming platform that is building a network of therapists to support our members and the broader community seeking competent mental health professionals",
  },
];

const HOW_IT_WORKS = [
  { Icon: FaClipboardCheck, title: "Apply", text: "Tell us about yourself, your practice and your registration. It takes about 5 minutes." },
  { Icon: FaUserCheck, title: "We verify", text: "Our team checks your registration number on your country's official register." },
  { Icon: FaMagnifyingGlass, title: "Get found", text: "Once approved, your profile appears in our therapist search for people near you." },
];

const STEPS = ["About you", "Your practice", "Credentials", "Specialities"];

const DRAFT_KEY = "mw_partner_draft";
const BIO_MIN = 50;
const BIO_MAX = 600;
const PHOTO_MAX_MB = 3;
const DOC_MAX_MB = 5;

const EMPTY = {
  fullName: "",
  title: "",
  email: "",
  phoneCode: "",
  phone: "",
  password: "",
  confirmPassword: "",
  bio: "",
  country: "",
  city: "",
  address: "",
  postcode: "",
  sessionType: "",
  languages: [],
  website: "",
  regulator: "",
  regulatorOther: "",
  licenceNumber: "",
  experience: "",
  qualification: "",
  areas: [],
  approaches: [],
  collaboration: [],
  consentAccurate: false,
  consentPublic: false,
  consentTerms: false,
};

// Never keep passwords or files in the saved draft.
const DRAFT_SKIP = ["password", "confirmPassword"];

const loadDraft = () => {
  try {
    const saved = JSON.parse(localStorage.getItem(DRAFT_KEY) || "null");
    return saved ? { ...EMPTY, ...saved } : EMPTY;
  } catch {
    return EMPTY;
  }
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validateStep(step, f, files) {
  const e = {};
  if (step === 0) {
    if (f.fullName.trim().length < 3) e.fullName = "Please enter your full name.";
    if (!f.title.trim()) e.title = "Please enter your professional title.";
    if (!EMAIL_RE.test(f.email.trim())) e.email = "Please enter a valid email address.";
    if (!f.country) e.country = "Please choose the country you practise in.";
    if (!f.phoneCode) e.phone = "Please choose your country code.";
    else if (!/^\d{6,14}$/.test(f.phone.replace(/[\s()-]/g, ""))) e.phone = "Please enter a valid phone number.";
    if (f.password.length < 8) e.password = "Use at least 8 characters.";
    if (f.confirmPassword !== f.password) e.confirmPassword = "Passwords don't match.";
    const bio = f.bio.trim().length;
    if (bio < BIO_MIN) e.bio = `Please write at least ${BIO_MIN} characters (${bio} so far).`;
    if (files.photoError) e.photo = files.photoError;
  }
  if (step === 1) {
    if (!f.city.trim()) e.city = "Please enter your city or town.";
    if (!f.sessionType) e.sessionType = "Please choose how you see clients.";
    if (f.sessionType && f.sessionType !== "online" && !f.postcode.trim())
      e.postcode = "Needed so people nearby can find you.";
    if (f.languages.length === 0) e.languages = "Choose at least one language.";
    if (f.website.trim() && !/^(https?:\/\/)?[\w-]+(\.[\w-]+)+\S*$/i.test(f.website.trim()))
      e.website = "Please enter a valid website address.";
  }
  if (step === 2) {
    if (!f.regulator) e.regulator = "Please choose your registration body.";
    if (f.regulator === OTHER_REGULATOR && !f.regulatorOther.trim())
      e.regulatorOther = "Please tell us the name of the body.";
    if (!f.licenceNumber.trim()) e.licenceNumber = "Please enter your registration or licence number.";
    if (!f.experience) e.experience = "Please choose your years of experience.";
    if (!f.qualification.trim()) e.qualification = "Please enter your highest qualification.";
    if (files.docError) e.licenceDoc = files.docError;
  }
  if (step === 3) {
    if (f.areas.length === 0) e.areas = "Choose at least one area you support.";
    if (!f.consentAccurate || !f.consentPublic || !f.consentTerms)
      e.consent = "Please tick all three boxes to continue.";
  }
  return e;
}

const API_URL =
  window.location.hostname === "localhost"
    ? "http://localhost:3000"
    : "https://euphoria-backend-oii0.onrender.com";

// Which step each field is on, to take the user back to a field the server rejected.
const FIELD_STEP = {
  fullName: 0, title: 0, email: 0, country: 0, phoneCode: 0, phone: 0, password: 0, bio: 0, photo: 0,
  city: 1, sessionType: 1, postcode: 1, address: 1, languages: 1, website: 1,
  regulator: 2, regulatorOther: 2, licenceNumber: 2, experience: 2, qualification: 2, licenceDoc: 2,
  areas: 3, approaches: 3, collaboration: 3, consent: 3,
};
const LIST_FIELDS = ["languages", "areas", "approaches", "collaboration"];
const NOT_SENT = ["confirmPassword"];

// Sends the application with its files. Resolves on success; rejects with
// { message, errors } so the form can show what to fix.
async function submitApplication(form, photo, licenceDoc) {
  const data = new FormData();
  Object.entries(form).forEach(([key, value]) => {
    if (NOT_SENT.includes(key)) return;
    data.append(key, LIST_FIELDS.includes(key) ? JSON.stringify(value) : String(value ?? ""));
  });
  if (photo) data.append("photo", photo);
  if (licenceDoc) data.append("licenceDoc", licenceDoc);
  try {
    const res = await axios.post(`${API_URL}/api/therapists/register`, data, { timeout: 60000 });
    return res.data;
  } catch (err) {
    const body = err.response && err.response.data;
    const problem = new Error(
      (body && body.message) ||
        "We couldn't send your application. Please check your connection and try again."
    );
    problem.errors = (body && body.errors) || {};
    throw problem;
  }
}

/* ---------- small form building blocks ---------- */

function Field({ id, label, required, optional, hint, error, children, wide }) {
  return (
    <div className={`prt-field${wide ? " prt-field--wide" : ""}${error ? " has-error" : ""}`}>
      <label className="prt-label" htmlFor={id}>
        {label}
        {required && <span className="prt-req" aria-hidden="true"> *</span>}
        {optional && <span className="prt-opt"> (optional)</span>}
      </label>
      {children}
      {hint && !error && <p className="prt-hint" id={`${id}-hint`}>{hint}</p>}
      {error && (
        <p className="prt-error" id={`${id}-error`} role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

function ChipGroup({ id, options, value, onChange, error, label }) {
  // Updater form, so quick clicks never overwrite each other.
  const toggle = (opt) =>
    onChange((cur) => (cur.includes(opt) ? cur.filter((v) => v !== opt) : [...cur, opt]));
  return (
    <div
      className="prt-chips"
      role="group"
      aria-labelledby={`${id}-label`}
      aria-describedby={error ? `${id}-error` : undefined}
    >
      <span id={`${id}-label`} className="prt-visually-hidden">{label}</span>
      {options.map((opt) => {
        const on = value.includes(opt);
        return (
          <button
            type="button"
            key={opt}
            className={`prt-chip${on ? " is-on" : ""}`}
            aria-pressed={on}
            onClick={() => toggle(opt)}
          >
            {on && <FaCircleCheck aria-hidden="true" />}
            {opt}
          </button>
        );
      })}
    </div>
  );
}

function FileDrop({ id, accept, file, onFile, label, sub, preview }) {
  return (
    <div className="prt-file">
      {file ? (
        <div className="prt-file__chosen">
          {preview ? (
            <img src={preview} alt="" className="prt-file__thumb" />
          ) : (
            <span className="prt-file__icon" aria-hidden="true"><FaClipboardCheck /></span>
          )}
          <span className="prt-file__name">{file.name}</span>
          <button type="button" className="prt-file__remove" onClick={() => onFile(null)} aria-label={`Remove ${file.name}`}>
            <FaXmark />
          </button>
        </div>
      ) : (
        <label className="prt-file__drop" htmlFor={id}>
          <FaCloudArrowUp aria-hidden="true" />
          <span>
            <strong>{label}</strong>
            <small>{sub}</small>
          </span>
        </label>
      )}
      <input
        id={id}
        type="file"
        accept={accept}
        className="prt-visually-hidden"
        onChange={(e) => {
          onFile(e.target.files[0] || null);
          e.target.value = "";
        }}
      />
    </div>
  );
}

/* ---------- the registration form ---------- */

function PartnerForm() {
  const [form, setForm] = useState(loadDraft);
  const [step, setStep] = useState(0);
  const [errors, setErrors] = useState({});
  const [photo, setPhoto] = useState(null);
  const [photoError, setPhotoError] = useState("");
  const [licenceDoc, setLicenceDoc] = useState(null);
  const [docError, setDocError] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const [sendError, setSendError] = useState("");
  const topRef = useRef(null);

  const country = COUNTRIES.find((c) => c.code === form.country);
  const phoneCountry = COUNTRIES.find((c) => c.code === form.phoneCode);
  const regulators = form.country ? [...REGULATORS[form.country], OTHER_REGULATOR] : [];
  const photoUrl = useMemo(() => (photo ? URL.createObjectURL(photo) : null), [photo]);
  useEffect(() => () => photoUrl && URL.revokeObjectURL(photoUrl), [photoUrl]);

  // Keep a draft so a refresh doesn't lose their answers (no passwords/files).
  useEffect(() => {
    const draft = { ...form };
    DRAFT_SKIP.forEach((k) => delete draft[k]);
    localStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
  }, [form]);

  const set = (key) => (value) => {
    setForm((f) => ({ ...f, [key]: typeof value === "function" ? value(f[key]) : value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  };
  // Choosing the country also sets the phone code, and clears the
  // registration body because those differ by country.
  const chooseCountry = (code) => {
    setForm((f) => ({ ...f, country: code, phoneCode: code || f.phoneCode, regulator: "" }));
    setErrors((e) => ({ ...e, country: undefined }));
  };
  const onInput = (key) => (e) => set(key)(e.target.type === "checkbox" ? e.target.checked : e.target.value);

  const pickPhoto = (file) => {
    setPhotoError("");
    if (file && !file.type.startsWith("image/")) return setPhotoError("Please choose an image (JPG or PNG).");
    if (file && file.size > PHOTO_MAX_MB * 1024 * 1024) return setPhotoError(`Please choose an image under ${PHOTO_MAX_MB} MB.`);
    setPhoto(file);
    setErrors((e) => ({ ...e, photo: undefined }));
  };

  const pickDoc = (file) => {
    setDocError("");
    if (file && !/\.(pdf|jpe?g|png)$/i.test(file.name)) return setDocError("Please upload a PDF, JPG or PNG.");
    if (file && file.size > DOC_MAX_MB * 1024 * 1024) return setDocError(`Please upload a file under ${DOC_MAX_MB} MB.`);
    setLicenceDoc(file);
    setErrors((e) => ({ ...e, licenceDoc: undefined }));
  };

  const scrollToTop = () => topRef.current && topRef.current.scrollIntoView({ behavior: "smooth", block: "start" });

  const next = async (e) => {
    e.preventDefault();
    const found = validateStep(step, form, { photoError, docError });
    setErrors(found);
    if (Object.keys(found).length) {
      // Move focus to the first field that needs attention.
      setTimeout(() => {
        const el = document.querySelector(".prt-form .has-error input, .prt-form .has-error select, .prt-form .has-error textarea, .prt-form .has-error button");
        el && el.focus();
      }, 0);
      return;
    }
    if (step < STEPS.length - 1) {
      setStep(step + 1);
      scrollToTop();
      return;
    }
    setSubmitting(true);
    setSendError("");
    try {
      await submitApplication(form, photo, licenceDoc);
    } catch (problem) {
      setSubmitting(false);
      setSendError(problem.message);
      const fields = Object.keys(problem.errors);
      if (fields.length) {
        // Take them back to the first step that needs a change.
        setErrors(problem.errors);
        const firstStep = Math.min(...fields.map((k) => FIELD_STEP[k] ?? STEPS.length - 1));
        if (firstStep !== step) {
          setStep(firstStep);
          scrollToTop();
        }
      }
      return;
    }
    setSubmitting(false);
    setDone(true);
    localStorage.removeItem(DRAFT_KEY);
    scrollToTop();
  };

  const back = () => {
    setErrors({});
    setSendError("");
    setStep(step - 1);
    scrollToTop();
  };

  const a11y = (key) => ({
    id: `prt-${key}`,
    "aria-invalid": !!errors[key],
    "aria-describedby": errors[key] ? `prt-${key}-error` : undefined,
  });

  if (done) {
    return (
      <div className="prt-card prt-success" ref={topRef}>
        <span className="prt-success__icon" aria-hidden="true"><FaCircleCheck /></span>
        <h3>Thank you, {form.fullName.split(" ")[0] || "and welcome"}!</h3>
        <p>
          Your application has been received. We're excited that you'd like to join the MindWork360 community.
        </p>
        <ol className="prt-success__steps">
          <li><strong>We review your application</strong> and check your registration on the official register.</li>
          <li><strong>We'll let you know</strong> at {form.email || "your email address"} once it's approved.</li>
          <li><strong>Your profile goes live</strong> in our therapist search for {country ? country.name : "your country"}.</li>
        </ol>
        <p className="prt-success__note">
          You can log in with your email and password at any time to check your status or update your profile.
        </p>
      </div>
    );
  }

  return (
    <form className="prt-card prt-form" onSubmit={next} noValidate ref={topRef}>
      {/* progress */}
      <ol className="prt-progress" aria-label="Application progress">
        {STEPS.map((label, i) => (
          <li
            key={label}
            className={`prt-progress__step${i === step ? " is-current" : ""}${i < step ? " is-done" : ""}`}
            aria-current={i === step ? "step" : undefined}
          >
            <span className="prt-progress__dot">{i < step ? <FaCircleCheck aria-hidden="true" /> : i + 1}</span>
            <span className="prt-progress__label">{label}</span>
          </li>
        ))}
      </ol>
      <p className="prt-step-count">Step {step + 1} of {STEPS.length}</p>

      {step === 0 && (
        <fieldset className="prt-fieldset">
          <legend className="prt-legend">About you</legend>
          <div className="prt-grid">
            <Field id="prt-fullName" label="Full name" required error={errors.fullName}>
              <input type="text" autoComplete="name" value={form.fullName} onChange={onInput("fullName")} {...a11y("fullName")} />
            </Field>
            <Field id="prt-title" label="Professional title" required hint="e.g. Counselling Psychologist, Psychotherapist" error={errors.title}>
              <input type="text" value={form.title} onChange={onInput("title")} {...a11y("title")} />
            </Field>
            <Field id="prt-country" label="Country you practise in" required error={errors.country}>
              <select value={form.country} onChange={(e) => chooseCountry(e.target.value)} {...a11y("country")}>
                <option value="">Choose your country</option>
                {COUNTRIES.map((c) => (
                  <option key={c.code} value={c.code}>{c.name}</option>
                ))}
              </select>
            </Field>
            <Field
              id="prt-phone"
              label="Phone"
              required
              hint={phoneCountry ? `e.g. ${phoneCountry.dial} ${phoneCountry.phoneEg}` : "Choose the country code, then your number."}
              error={errors.phone}
            >
              <div className="prt-phone">
                <select
                  className="prt-phone__code"
                  value={form.phoneCode}
                  onChange={onInput("phoneCode")}
                  aria-label="Country code"
                >
                  <option value="">Code</option>
                  {COUNTRIES.map((c) => (
                    <option key={c.code} value={c.code}>{c.code} {c.dial}</option>
                  ))}
                </select>
                <input
                  type="tel"
                  autoComplete="tel-national"
                  placeholder={phoneCountry ? phoneCountry.phoneEg : ""}
                  value={form.phone}
                  onChange={onInput("phone")}
                  {...a11y("phone")}
                />
              </div>
            </Field>
            <Field id="prt-email" label="Email" required error={errors.email} wide>
              <input type="email" autoComplete="email" value={form.email} onChange={onInput("email")} {...a11y("email")} />
            </Field>
          </div>

          <div className="prt-subsection">
            <h4 className="prt-subhead"><FaLock aria-hidden="true" /> Create your account</h4>
            <p className="prt-subtext">You'll use this to log in, check your application and update your profile.</p>
            <div className="prt-grid">
              <Field id="prt-password" label="Password" required hint="At least 8 characters" error={errors.password}>
                <div className="prt-pw">
                  <input
                    type={showPw ? "text" : "password"}
                    autoComplete="new-password"
                    value={form.password}
                    onChange={onInput("password")}
                    {...a11y("password")}
                  />
                  <button type="button" className="prt-pw__toggle" onClick={() => setShowPw((s) => !s)} aria-label={showPw ? "Hide password" : "Show password"}>
                    {showPw ? <FaEyeSlash /> : <FaEye />}
                  </button>
                </div>
              </Field>
              <Field id="prt-confirmPassword" label="Confirm password" required error={errors.confirmPassword}>
                <input
                  type={showPw ? "text" : "password"}
                  autoComplete="new-password"
                  value={form.confirmPassword}
                  onChange={onInput("confirmPassword")}
                  {...a11y("confirmPassword")}
                />
              </Field>
            </div>
          </div>

          <div className="prt-grid">
            <Field id="prt-photo" label="Profile photo" optional hint={`A friendly, professional photo helps people connect. JPG or PNG, up to ${PHOTO_MAX_MB} MB.`} error={errors.photo || photoError} wide>
              <FileDrop
                id="prt-photo"
                accept="image/*"
                file={photo}
                preview={photoUrl}
                onFile={pickPhoto}
                label="Upload a photo"
                sub="Click to choose a file"
              />
            </Field>
            <Field id="prt-bio" label="Short bio" required hint={`Tell people how you work and who you help. ${form.bio.trim().length}/${BIO_MAX}`} error={errors.bio} wide>
              <textarea
                rows={5}
                maxLength={BIO_MAX}
                value={form.bio}
                onChange={onInput("bio")}
                placeholder="e.g. I'm a registered psychotherapist helping adults and couples with anxiety, relationships and life changes…"
                {...a11y("bio")}
              />
            </Field>
          </div>
        </fieldset>
      )}

      {step === 1 && (
        <fieldset className="prt-fieldset">
          <legend className="prt-legend">Your practice</legend>
          <div className="prt-grid">
            <Field id="prt-city" label={country ? `City or town in ${country.name}` : "City or town"} required error={errors.city} wide>
              <input type="text" autoComplete="address-level2" value={form.city} onChange={onInput("city")} {...a11y("city")} />
            </Field>
          </div>

          <Field id="prt-sessionType" label="How do you see clients?" required error={errors.sessionType} wide>
            <div className="prt-options" role="radiogroup" aria-invalid={!!errors.sessionType} id="prt-sessionType">
              {SESSION_TYPES.map((s) => (
                <button
                  type="button"
                  role="radio"
                  aria-checked={form.sessionType === s.value}
                  key={s.value}
                  className={`prt-option${form.sessionType === s.value ? " is-on" : ""}`}
                  onClick={() => set("sessionType")(s.value)}
                >
                  <strong>{s.label}</strong>
                  <small>{s.hint}</small>
                </button>
              ))}
            </div>
          </Field>

          {form.sessionType !== "online" && (
            <div className="prt-grid">
              <Field id="prt-address" label="Practice address" optional hint="Shown on your profile so clients can find you." error={errors.address}>
                <input type="text" autoComplete="street-address" value={form.address} onChange={onInput("address")} {...a11y("address")} />
              </Field>
              <Field
                id="prt-postcode"
                label={country ? country.postcode : "Postcode"}
                required={!!form.sessionType}
                hint={country ? `e.g. ${country.postcodeEg}` : "Used to show you to people nearby."}
                error={errors.postcode}
              >
                <input type="text" autoComplete="postal-code" value={form.postcode} onChange={onInput("postcode")} {...a11y("postcode")} />
              </Field>
            </div>
          )}

          <Field id="prt-languages" label="Languages you offer sessions in" required error={errors.languages} wide>
            <ChipGroup id="prt-languages" label="Languages" options={LANGUAGES} value={form.languages} onChange={set("languages")} error={errors.languages} />
          </Field>

          <Field id="prt-website" label="Website" optional error={errors.website} wide>
            <input type="url" inputMode="url" placeholder="www.yourpractice.com" value={form.website} onChange={onInput("website")} {...a11y("website")} />
          </Field>
        </fieldset>
      )}

      {step === 2 && (
        <fieldset className="prt-fieldset">
          <legend className="prt-legend">Credentials</legend>
          <p className="prt-subtext">
            We verify every therapist before their profile goes live, by checking your registration number on your
            country's official register.
          </p>
          <div className="prt-grid">
            <Field id="prt-regulator" label="Registration or licensing body" required error={errors.regulator} wide>
              <select value={form.regulator} onChange={onInput("regulator")} disabled={!form.country} {...a11y("regulator")}>
                <option value="">{form.country ? "Choose your registration body" : "Choose your country first (step 1)"}</option>
                {regulators.map((r) => (
                  <option key={r} value={r}>{r}</option>
                ))}
              </select>
            </Field>
            {form.regulator === OTHER_REGULATOR && (
              <Field id="prt-regulatorOther" label="Name of your registration body" required error={errors.regulatorOther} wide>
                <input type="text" value={form.regulatorOther} onChange={onInput("regulatorOther")} {...a11y("regulatorOther")} />
              </Field>
            )}
            <Field id="prt-licenceNumber" label="Registration / licence number" required error={errors.licenceNumber}>
              <input type="text" value={form.licenceNumber} onChange={onInput("licenceNumber")} {...a11y("licenceNumber")} />
            </Field>
            <Field id="prt-experience" label="Years of experience" required error={errors.experience}>
              <select value={form.experience} onChange={onInput("experience")} {...a11y("experience")}>
                <option value="">Choose</option>
                {EXPERIENCE.map((x) => (
                  <option key={x} value={x}>{x}</option>
                ))}
              </select>
            </Field>
            <Field id="prt-qualification" label="Highest qualification" required hint="e.g. MSc Counselling Psychology" error={errors.qualification} wide>
              <input type="text" value={form.qualification} onChange={onInput("qualification")} {...a11y("qualification")} />
            </Field>
            <Field
              id="prt-licenceDoc"
              label="Registration certificate"
              optional
              hint={`Speeds up verification. PDF, JPG or PNG, up to ${DOC_MAX_MB} MB. Only our review team can see it.`}
              error={errors.licenceDoc || docError}
              wide
            >
              <FileDrop
                id="prt-licenceDoc"
                accept=".pdf,.jpg,.jpeg,.png"
                file={licenceDoc}
                onFile={pickDoc}
                label="Upload certificate"
                sub="Click to choose a file"
              />
            </Field>
          </div>
        </fieldset>
      )}

      {step === 3 && (
        <fieldset className="prt-fieldset">
          <legend className="prt-legend">Specialities</legend>
          <Field id="prt-areas" label="Areas you support" required error={errors.areas} wide>
            <ChipGroup id="prt-areas" label="Areas you support" options={SUPPORT_AREAS} value={form.areas} onChange={set("areas")} error={errors.areas} />
          </Field>
          <Field id="prt-approaches" label="Therapy approaches" optional wide>
            <ChipGroup id="prt-approaches" label="Therapy approaches" options={APPROACHES} value={form.approaches} onChange={set("approaches")} />
          </Field>
          <Field
            id="prt-collaboration"
            label="Interested in content collaborations?"
            optional
            hint="We're open to partnership ideas and content collaborations."
            wide
          >
            <ChipGroup id="prt-collaboration" label="Content collaborations" options={COLLABORATION} value={form.collaboration} onChange={set("collaboration")} />
          </Field>

          <div className={`prt-consent${errors.consent ? " has-error" : ""}`}>
            <label className="prt-check">
              <input type="checkbox" checked={form.consentAccurate} onChange={onInput("consentAccurate")} />
              <span>The information I've given is accurate, and I hold a current registration to practise.</span>
            </label>
            <label className="prt-check">
              <input type="checkbox" checked={form.consentPublic} onChange={onInput("consentPublic")} />
              <span>
                Once approved, MindWork360 may show my profile (name, title, photo, bio, specialities, practice location
                and contact details) to people searching for a therapist.
              </span>
            </label>
            <label className="prt-check">
              <input type="checkbox" checked={form.consentTerms} onChange={onInput("consentTerms")} />
              <span>
                I agree to the{" "}
                <a href="/terms-of-service" target="_blank" rel="noopener noreferrer">Terms of Service</a> and{" "}
                <a href="/privacy-policy" target="_blank" rel="noopener noreferrer">Privacy Policy</a>.
              </span>
            </label>
            {errors.consent && <p className="prt-error" role="alert">{errors.consent}</p>}
          </div>
        </fieldset>
      )}

      {sendError && (
        <p className="prt-error prt-send-error" role="alert">
          {sendError}
        </p>
      )}

      <div className="prt-nav">
        {step > 0 ? (
          <button type="button" className="prt-btn prt-btn--ghost" onClick={back}>
            <FaArrowLeft aria-hidden="true" /> Back
          </button>
        ) : (
          <span />
        )}
        <button type="submit" className="prt-btn prt-btn--primary" disabled={submitting}>
          {step < STEPS.length - 1 ? (
            <>Continue <FaArrowRight aria-hidden="true" /></>
          ) : submitting ? (
            "Sending…"
          ) : (
            <>Submit application <FaArrowRight aria-hidden="true" /></>
          )}
        </button>
      </div>
    </form>
  );
}

/* ---------- the page ---------- */

const PartnerPage = () => {
  const goToForm = () =>
    document.getElementById("prt-apply")?.scrollIntoView({ behavior: "smooth", block: "start" });

  return (
    <div className="prt-page">
      <Helmet>
        <title>Partner With Us | For Therapists | MindWork360</title>
        <meta
          name="description"
          content="Are you a psychotherapist or mental health professional? Join MindWork360's network of therapists and connect with people looking for support."
        />
        <link rel="canonical" href="https://mindwork360.com/partner" />
      </Helmet>

      <main>
        {/* Hero */}
        <section className="prt-hero">
          <div className="prt-hero__text">
            <span className="prt-eyebrow">Partnership</span>
            <h1 className="prt-hero__title mw-exact-case">
              Make a Difference in <em>More Lives</em>
            </h1>
            <p className="prt-lead">
              Are you a psychotherapist or mental health professional who wants to make a difference in more lives? We
              warmly invite you to join MindWork360 (<a href="https://www.mindwork360.com">www.mindwork360.com</a>), a
              welcoming mental health and healing community where people come to learn, connect, and grow through
              forums, blogs, and research summaries.
            </p>
            <div className="prt-actions">
              <button type="button" className="prt-btn prt-btn--primary" onClick={goToForm}>
                Apply to join <FaArrowRight aria-hidden="true" />
              </button>
              <a href="#prt-how" className="prt-btn prt-btn--ghost">How it works</a>
            </div>
          </div>

          {/* A preview of what an approved profile looks like */}
          <div className="prt-hero__art" aria-hidden="true">
            <div className="prt-hero__disc" />
            <div className="prt-preview">
              <div className="prt-preview__head">
                <span className="prt-preview__avatar"><FaUserDoctor /></span>
                <div>
                  <p className="prt-preview__name">Your name here</p>
                  <p className="prt-preview__title">Registered Psychotherapist</p>
                </div>
              </div>
              <span className="prt-preview__badge"><FaCircleCheck /> Verified by MindWork360</span>
              <div className="prt-preview__chips">
                <span>Relationships</span>
                <span>Teen mental health</span>
                <span>Anxiety</span>
              </div>
              <p className="prt-preview__meta">In person &amp; online · 1.2 miles away</p>
            </div>
            <span className="prt-float prt-float--a"><FaHandshake /> Partner</span>
            <span className="prt-float prt-float--b"><FaPeopleGroup /> Community</span>
          </div>
        </section>

        {/* Who we're looking for */}
        <section className="prt-section prt-intro">
          <div className="prt-container prt-intro__inner">
            {/* Manager's text, word for word; the support areas are highlighted. */}
            <p className="prt-intro__text">
              As we expand, we are looking to connect our members with caring therapists who can support them with{" "}
              <strong>mental health concerns</strong>, <strong>marriage and relationship issues</strong>,{" "}
              <strong>teen mental health</strong>, <strong>eating disorders</strong>, <strong>psychotherapy</strong>,
              and <strong>building healthier lives</strong>. By partnering with us, you can reach people who are
              looking for guidance, share your expertise in a kind and respectful space, and help bring clinical
              insight into everyday life. We would love to hear from you, so please get in touch and let's explore how
              we can work together. We are open to partnership ideas and content collaborations.
            </p>
          </div>
        </section>

        {/* Benefits */}
        <section className="prt-section prt-section--tint">
          <div className="prt-container">
            <span className="prt-eyebrow">Why partner with us</span>
            <h2 className="prt-h2">Why You'll Love Partnering With MindWork360</h2>
            <ul className="prt-benefits">
              {BENEFITS.map(({ Icon, text }) => (
                <li className="prt-benefit" key={text}>
                  <span className="prt-benefit__icon" aria-hidden="true"><Icon /></span>
                  <p>{text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* How it works */}
        <section className="prt-section" id="prt-how">
          <div className="prt-container">
            <span className="prt-eyebrow">How it works</span>
            <h2 className="prt-h2">Three simple steps</h2>
            <ol className="prt-how">
              {HOW_IT_WORKS.map(({ Icon, title, text }, i) => (
                <li className="prt-how__step" key={title}>
                  <span className="prt-how__num">{i + 1}</span>
                  <span className="prt-how__icon" aria-hidden="true"><Icon /></span>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Apply */}
        <section className="prt-section prt-section--tint prt-apply" id="prt-apply">
          <div className="prt-container prt-apply__inner">
            <div className="prt-apply__head">
              <span className="prt-eyebrow">Apply</span>
              <h2 className="prt-h2">Ready to join us?</h2>
              <p className="prt-apply__lead">
                We would love to welcome you, so please reach out using the contact form below.
              </p>
            </div>
            <PartnerForm />
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default PartnerPage;
