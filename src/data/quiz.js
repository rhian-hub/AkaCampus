// The pop-up questions. Each option "gives" points to tags.

const QUESTIONS = [
  {
    id: "freeday",
    title: "What does your perfect free day look like?",
    hint: "Pick as many as you like.",
    multi: true,
    options: [
      { id: "gadgets", icon: "🛠️", label: "Tinkering with gadgets or code", give: { "field:tech": 2, "field:engineering": 1 } },
      { id: "helping", icon: "🩺", label: "Helping someone feel better", give: { "field:health": 2, "field:education": 1 } },
      { id: "business", icon: "📈", label: "Planning a business or side hustle", give: { "field:business": 2 } },
      { id: "travel", icon: "🏝️", label: "Traveling or cooking for friends", give: { "field:hospitality": 2 } },
      { id: "create", icon: "🎨", label: "Reading, writing or making art", give: { "field:arts": 2, "field:education": 1 } },
      { id: "mystery", icon: "🔎", label: "Solving puzzles and true-crime stories", give: { "field:justice": 2, "field:tech": 1 } },
      { id: "teaching", icon: "🍎", label: "Teaching or tutoring kids", give: { "field:education": 2 } },
      { id: "boats", icon: "⚓", label: "Boats, engines and building things", give: { "field:engineering": 2 } },
    ],
  },
  {
    id: "subject",
    title: "Which school subject did you enjoy most?",
    hint: "Pick as many as you like.",
    multi: true,
    options: [
      { id: "math", icon: "➗", label: "Math", give: { "field:tech": 1, "field:business": 1, "field:engineering": 1 } },
      { id: "science", icon: "🔬", label: "Science", give: { "field:health": 2, "field:engineering": 1 } },
      { id: "language", icon: "✍️", label: "English or Filipino", give: { "field:arts": 2, "field:education": 1 } },
      { id: "social", icon: "🌏", label: "Social studies", give: { "field:justice": 2, "field:education": 1 } },
      { id: "computer", icon: "🖥️", label: "Computer or TLE", give: { "field:tech": 2, "field:hospitality": 1 } },
      { id: "mapeh", icon: "🎵", label: "MAPEH", give: { "field:education": 1, "field:arts": 1, "field:health": 1 } },
      { id: "economics", icon: "💱", label: "Economics or entrepreneurship", give: { "field:business": 2 } },
    ],
  },
  {
    id: "workplace",
    title: "Where could you see yourself working someday?",
    hint: "Pick as many as you like.",
    multi: true,
    options: [
      { id: "hospital", icon: "🏥", label: "Hospital or clinic", give: { "field:health": 2 } },
      { id: "office", icon: "🏢", label: "Office or bank", give: { "field:business": 2 } },
      { id: "classroom", icon: "🧑‍🏫", label: "Classroom", give: { "field:education": 2 } },
      { id: "hotel", icon: "🏨", label: "Hotel, resort or airport", give: { "field:hospitality": 2 } },
      { id: "remote", icon: "🏠", label: "Tech company or from home", give: { "field:tech": 2 } },
      { id: "ship", icon: "🚢", label: "Ship, plant or construction site", give: { "field:engineering": 2 } },
      { id: "court", icon: "🏛️", label: "Courtroom, police or government office", give: { "field:justice": 2 } },
      { id: "studio", icon: "🎙️", label: "Studio or newsroom", give: { "field:arts": 2 } },
    ],
  },
  {
    id: "words",
    title: "Which words sound like you?",
    hint: "Pick as many as you like.",
    multi: true,
    options: [
      { id: "curious", icon: "🧐", label: "Curious", give: { "field:tech": 1, "field:health": 1 } },
      { id: "caring", icon: "💛", label: "Caring", give: { "field:health": 1, "field:education": 1 } },
      { id: "organized", icon: "🗂️", label: "Organized", give: { "field:business": 1, "field:justice": 1 } },
      { id: "creative", icon: "✨", label: "Creative", give: { "field:arts": 1, "field:tech": 1 } },
      { id: "handson", icon: "🔧", label: "Hands-on", give: { "field:engineering": 1, "field:hospitality": 1 } },
      { id: "leader", icon: "🚩", label: "A natural leader", give: { "field:business": 1, "field:justice": 1 } },
      { id: "adventurous", icon: "🧭", label: "Adventurous", give: { "field:hospitality": 1, "field:engineering": 1 } },
      { id: "detail", icon: "🔍", label: "Detail-oriented", give: { "field:tech": 1, "field:business": 1 } },
    ],
  },
  {
    id: "program",
    title: "What kind of program are you after?",
    hint: "Pick as many as you like.",
    multi: true,
    options: [
      { id: "degree", icon: "🎓", label: "A 4-year college degree", give: { "program:degree": 3 } },
      { id: "diploma", icon: "📜", label: "A diploma or short TESDA course", give: { "program:diploma": 3 } },
      { id: "graduate", icon: "🏛️", label: "Graduate studies", give: { "program:graduate": 3 } },
    ],
  },
  {
    id: "type",
    title: "Private or public school?",
    hint: "Pick one, or skip if either is fine.",
    multi: false,
    options: [
      { id: "private", icon: "🏫", label: "Private school", give: { "type:Private": 3 } },
      { id: "public", icon: "🏛️", label: "Public or local college", give: { "type:Public": 3 } },
    ],
  },
];

// The last question lists the municipalities that actually have schools in the data.
export function buildQuestions(areas = []) {
  return [
    ...QUESTIONS,
    {
      id: "area",
      title: "Where would you like to study?",
      hint: "Pick as many as you like, or skip if anywhere in Aklan works.",
      multi: true,
      options: areas.map((area) => ({
        id: area,
        icon: "📍",
        label: area,
        give: { [`area:${area}`]: 3 },
      })),
    },
  ];
}

// Add up the points from every chosen option into a list of tags
export function computeTags(questions, answers) {
  const totals = {};
  questions.forEach((question) => {
    (answers[question.id] || []).forEach((optionId) => {
      const option = question.options.find((item) => item.id === optionId);
      Object.entries(option?.give || {}).forEach(([tag, points]) => {
        totals[tag] = (totals[tag] || 0) + points;
      });
    });
  });

  const entries = Object.entries(totals).map(([id, weight]) => ({ id, weight }));
  const fields = entries
    .filter((tag) => tag.id.startsWith("field:"))
    .sort((a, b) => b.weight - a.weight)
    .slice(0, 6);
  const preferences = entries.filter((tag) => !tag.id.startsWith("field:"));
  return [...fields, ...preferences];
}
