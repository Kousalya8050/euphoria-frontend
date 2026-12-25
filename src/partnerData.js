// partnerData.js — lists used by the Partnership page and therapist form.

export const COUNTRIES = [
  { code: "CA", name: "Canada", postcode: "Postal code", postcodeEg: "M5V 2T6", dial: "+1", phoneEg: "416 555 0123" },
  { code: "IE", name: "Ireland", postcode: "Eircode", postcodeEg: "D02 X285", dial: "+353", phoneEg: "87 123 4567" },
  { code: "UK", name: "United Kingdom", postcode: "Postcode", postcodeEg: "SW1A 1AA", dial: "+44", phoneEg: "7700 900123" },
  { code: "IN", name: "India", postcode: "PIN code", postcodeEg: "110001", dial: "+91", phoneEg: "98765 43210" },
  { code: "DE", name: "Germany", postcode: "Postleitzahl (PLZ)", postcodeEg: "10115", dial: "+49", phoneEg: "30 1234567" },
  { code: "US", name: "United States", postcode: "Zip code", postcodeEg: "10001", dial: "+1", phoneEg: "212 555 0123" },
  { code: "CH", name: "Switzerland", postcode: "Postal code (PLZ)", postcodeEg: "8001", dial: "+41", phoneEg: "44 123 45 67" },
  { code: "AU", name: "Australia", postcode: "Postcode", postcodeEg: "2000", dial: "+61", phoneEg: "412 345 678" },
];

// Who licenses or registers therapists in each country. Our team checks the
// registration number on that body's public register before approving.
export const REGULATORS = {
  CA: [
    "College of Registered Psychotherapists of Ontario (CRPO)",
    "Provincial College of Psychologists",
    "Provincial College of Social Workers",
    "Canadian Counselling and Psychotherapy Association (CCPA)",
    "BC Association of Clinical Counsellors (BCACC)",
  ],
  IE: [
    "CORU (Health and Social Care Professionals Council)",
    "Psychological Society of Ireland (PSI)",
    "Irish Association for Counselling and Psychotherapy (IACP)",
    "Irish Association of Humanistic and Integrative Psychotherapy (IAHIP)",
    "Irish Council for Psychotherapy (ICP)",
  ],
  UK: [
    "Health and Care Professions Council (HCPC)",
    "British Association for Counselling and Psychotherapy (BACP)",
    "UK Council for Psychotherapy (UKCP)",
    "British Psychological Society (BPS)",
    "National Counselling & Psychotherapy Society (NCPS)",
    "British Association for Behavioural & Cognitive Psychotherapies (BABCP)",
  ],
  IN: [
    "Rehabilitation Council of India (RCI)",
    "National Medical Commission / State Medical Council",
  ],
  DE: [
    "Landespsychotherapeutenkammer (Approbation)",
    "Landesärztekammer",
    "Heilpraktiker für Psychotherapie",
  ],
  US: [
    "State licensing board (LPC, LMHC, LCSW, LMFT or Psychologist)",
    "State medical board (Psychiatrist)",
  ],
  CH: [
    "PsyReg (Federal Office of Public Health)",
    "MedReg (Federal Office of Public Health)",
    "Federation of Swiss Psychologists (FSP)",
  ],
  AU: [
    "Australian Health Practitioner Regulation Agency (AHPRA)",
    "Psychotherapy and Counselling Federation of Australia (PACFA)",
    "Australian Counselling Association (ACA)",
    "Australian Association of Social Workers (AASW)",
  ],
};

export const OTHER_REGULATOR = "Other (please specify)";

// From the manager's brief: the areas members are looking for support with.
export const SUPPORT_AREAS = [
  "Mental health concerns",
  "Marriage & relationship issues",
  "Teen mental health",
  "Eating disorders",
  "Psychotherapy",
  "Building healthier lives",
  "Anxiety & stress",
  "Depression",
  "Trauma & PTSD",
  "Grief & loss",
  "Addiction",
  "Family therapy",
];

export const APPROACHES = [
  "CBT",
  "DBT",
  "EMDR",
  "Psychodynamic",
  "Person-centred",
  "Integrative",
  "Mindfulness-based",
  "Couples therapy",
  "Family systems",
  "Solution-focused",
  "Schema therapy",
  "ACT",
];

export const LANGUAGES = [
  "English",
  "French",
  "German",
  "Hindi",
  "Irish",
  "Italian",
  "Spanish",
  "Punjabi",
  "Tamil",
  "Bengali",
  "Mandarin",
  "Arabic",
];

export const EXPERIENCE = ["Less than 2 years", "2–5 years", "5–10 years", "10–20 years", "20+ years"];

export const SESSION_TYPES = [
  { value: "in_person", label: "In person", hint: "At your practice" },
  { value: "online", label: "Online", hint: "Video or phone" },
  { value: "both", label: "Both", hint: "In person and online" },
];

export const COLLABORATION = [
  "Writing blogs",
  "Research summaries",
  "Answering in forums",
  "Video lessons",
];
