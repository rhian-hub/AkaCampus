// Quiz answers are stored as "tags". A tag id looks like "kind:value",
// e.g. "field:tech", "loc:Kalibo", "own:Public", "level:bachelor".

// Fields of study. A program belongs to a field when its name matches `test`.
export const FIELDS = [
  { id: "field:tech", icon: "💻", label: "Technology & computing",
    test: /information technology|computer|information and communication|data collection|ai prompting|accounting information system/i },
  { id: "field:business", icon: "📊", label: "Business & accounting",
    test: /business|accountancy|accounting|real estate|entrepreneur|office (administration|management)|customs|bookkeeping|marketing|public administration|customer service/i },
  { id: "field:health", icon: "🩺", label: "Health & sciences",
    test: /nursing|pharmac|radiolog|medical|biology|health|midwifery/i },
  { id: "field:education", icon: "📚", label: "Education & teaching",
    test: /education|teaching|teacher|livelihood/i },
  { id: "field:hospitality", icon: "🍽️", label: "Hospitality & tourism",
    test: /hospitality|tourism|hotel|food and beverage|housekeeping|cookery|events management|bartending|bread|culinary|catering/i },
  { id: "field:law", icon: "⚖️", label: "Law, security & public service",
    test: /criminolog|forensic|security|juris|political science|public administration/i },
  { id: "field:engineering", icon: "🛠️", label: "Engineering & maritime",
    test: /engineering|marine|maritime/i },
  { id: "field:arts", icon: "🎨", label: "Arts & communication",
    test: /communication|media|graphic|english language|culture and arts|multimedia/i,
    not: /information and communication/i },
];

export const OWNERSHIP = [
  { id: "own:Public", icon: "🏛️", label: "Public college", choice: "Public",
    desc: "Local and state-run colleges, usually lower fees",
    reason: "Public college, usually lower fees" },
  { id: "own:Private", icon: "🏫", label: "Private college", choice: "Private",
    desc: "Privately run colleges",
    reason: "Private college" },
];

// `degree` values come from schoolService (Undergraduate, Diploma, TESDA ..., Graduate ...)
export const LEVELS = [
  { id: "level:bachelor", icon: "🎓", label: "Bachelor's degree", choice: "Bachelor's degree",
    desc: "4-year college programs", reason: "Offers bachelor's degree programs",
    test: (c) => /^(undergraduate|academic field)$/i.test(c.degree || "") },
  { id: "level:short", icon: "🧰", label: "Diploma or short course", choice: "Diploma or short course",
    desc: "Diploma, technical-vocational and TESDA programs", reason: "Offers diploma and short courses",
    test: (c) => /diploma|technical|tesda|certificate/i.test(c.degree || "") },
  { id: "level:graduate", icon: "📜", label: "Graduate studies", choice: "Graduate studies",
    desc: "Master's and law programs", reason: "Offers graduate programs",
    test: (c) => /^(graduate|professional)$/i.test(c.degree || "") },
];

export const splitTag = (id) => {
  const i = id.indexOf(":");
  return [id.slice(0, i), id.slice(i + 1)];
};

const ALL_FIXED = [...FIELDS, ...OWNERSHIP, ...LEVELS];

export function tagMeta(id) {
  const [kind, value] = splitTag(id);
  if (kind === "loc") return { icon: "📍", label: value };
  const found = ALL_FIXED.find((tag) => tag.id === id);
  return found ? { icon: found.icon, label: found.label } : { icon: "🏷️", label: value || id };
}

// Every tag a person can pick, given the municipalities that have a college.
export function allTagIds(areas = []) {
  return [
    ...FIELDS.map((f) => f.id),
    ...areas.map((area) => `loc:${area}`),
    ...OWNERSHIP.map((o) => o.id),
    ...LEVELS.map((l) => l.id),
  ];
}

// What each kind of answer is worth when ranking colleges.
export function tagWeight(id) {
  const [kind] = splitTag(id);
  return { field: 3, loc: 2, own: 2, level: 1 }[kind] ?? 1;
}

export function courseMatchesField(course, fieldId) {
  const field = FIELDS.find((f) => f.id === fieldId);
  if (!field) return false;
  const name = course.name || "";
  return field.test.test(name) && !(field.not && field.not.test(name));
}

export function courseMatchesLevel(course, levelId) {
  const level = LEVELS.find((l) => l.id === levelId);
  return Boolean(level && level.test(course));
}
