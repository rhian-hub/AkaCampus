import {
  OWNERSHIP,
  LEVELS,
  courseMatchesField,
  courseMatchesLevel,
  splitTag,
  tagMeta,
} from "../data/tags";

function programNames(courses) {
  const names = [...new Set(courses.map((c) => c.abbreviation || c.name))];
  return names.length > 3
    ? `${names.slice(0, 3).join(", ")} and ${names.length - 3} more`
    : names.join(", ");
}

// Ranks colleges against the person's tags.
// Returns [{ school, matched: [tagId], reasons: [string], score }], best first.
export function recommend(schools, tags) {
  if (!tags.length) return [];
  const fieldIds = tags.filter((tag) => splitTag(tag.id)[0] === "field").map((tag) => tag.id);
  const wantsField = fieldIds.length > 0;
  const results = [];

  schools.forEach((school) => {
    const courses = school.courses || [];
    const matched = [];
    const reasons = [];
    let score = 0;
    let fieldHits = 0;
    // When a field of study is chosen, a level only counts if it's offered within that field
    const levelPool = wantsField
      ? courses.filter((course) => fieldIds.some((id) => courseMatchesField(course, id)))
      : courses;

    tags.forEach(({ id, weight = 1 }) => {
      const [kind, value] = splitTag(id);

      if (kind === "field") {
        const hits = courses.filter((course) => courseMatchesField(course, id));
        if (!hits.length) return;
        fieldHits += 1;
        // A small bonus for colleges with more programs in the field breaks ties
        score += weight + Math.min(hits.length, 6) * 0.05;
        matched.push(id);
        reasons.push(`${tagMeta(id).label}: ${programNames(hits)}`);
      } else if (kind === "loc") {
        if (school.location !== value) return;
        score += weight;
        matched.push(id);
        reasons.push(`Located in ${value}`);
      } else if (kind === "own") {
        if (school.type !== value) return;
        score += weight;
        matched.push(id);
        reasons.push(OWNERSHIP.find((o) => o.id === id)?.reason || `${value} college`);
      } else if (kind === "level") {
        if (!levelPool.some((course) => courseMatchesLevel(course, id))) return;
        score += weight;
        matched.push(id);
        reasons.push(LEVELS.find((l) => l.id === id)?.reason || tagMeta(id).label);
      }
    });

    // If they chose a field of study, a college has to offer at least one
    if (score > 0 && (!wantsField || fieldHits > 0)) {
      results.push({ school, matched, reasons, score });
    }
  });

  return results.sort((a, b) => b.score - a.score || a.school.name.localeCompare(b.school.name));
}
