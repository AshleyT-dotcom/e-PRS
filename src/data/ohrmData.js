import { applicants, awardNames, criteria, requirementFiles, rankingByAward } from "./committeeData.js";
export { awardNames, rankingByAward };

export const applications = applicants.slice(0, 6).map((a, i) => ({
  ...a, date: `Oct ${i + 3}, 2026`, status: i % 2 ? "Pending" : "Received",
}));
export function forwardApplication(id) {
  const a = applications.find((x) => x.id === id);
  if (a) a.status = "Forwarded";
}

export const period = { open: false, start: "", end: "" };
export const setPeriod = (patch) => Object.assign(period, patch);

export const awards = awardNames.map((name) => ({
  name, docs: [...requirementFiles], criteria: criteria.map((c) => ({ ...c })),
}));
export function saveAward(award) {
  const i = awards.findIndex((a) => a.name === award.name);
  if (i < 0) awards.push(award);
  else awards[i] = award;
}

export const citations = ["ISO Excellence Award", "COPC Milestone Achievement", "Excellence in Research Publication Delivery Award", "Excellence in Fiscal Management and Strategic Resource Use", "AACCUP Accreditation Leadership Award", "AUN-QA Initiative Award", "Center of Excellence/Development Award", "WURI Innovation and Global Ranking Award", "Academic Prestige and Impact Award", "Exemplary Leadership Award", "Outstanding Team/Unit Award", "Innovation in Teaching Award", "Green Initiative Award", "Customer Service Excellence Award", "Digital Transformation Award", "Best International Collaboration Award", "Best Mentor Award", "Best Administrative Support Award", "Best Community Partner Award (Special Recognition)"];
export const otherAwards = ["Research Award", "Loyalty Award", "Gantimpala ng Tagumpay"];

export const archive = [
  { type: "with", award: awardNames[0], name: "M. L. Santos", position: "Associate Professor II", year: 2026 },
  { type: "without", award: "Loyalty Award", name: "J. P. Reyes", position: "Administrative Officer V", years: "15", year: 2026 },
];
export function addRecord(r) {
  const same = archive.some((x) => x.award === r.award && x.name === r.name && x.year === r.year);
  if (!same) archive.push(r);
}