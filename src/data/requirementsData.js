// Sample data muna. Galing sa backend ang totoong data mamaya.
const defaultDocs = [
  "IPCR standard score",
  "Accomplishment report",
  "Certificates",
  "Supporting documents",
];

const defaultCriteria = [
  { name: "Teaching Performance", weight: 30 },
  { name: "Administrative Leadership", weight: 25 },
  { name: "Research / Extension", weight: 20 },
  { name: "Student Mentorship", weight: 15 },
  { name: "Professional Development", weight: 10 },
];

const awardTitles = [
  "Most Outstanding Faculty – With Designation",
  "Most Outstanding Faculty – Without Designation",
  "Most Outstanding Administrative – With Designation",
  "Most Outstanding Administrative – Without Designation",
  "Service Excellence Award",
  "Gawad Chancellor – Research",
  "Gawad Chancellor – Public Service",
  "Gawad Chancellor – Admin and Governance",
  "Gawad Chancellor – Resource Generation",
  "Best R&D Award",
  "Best Community Service Award",
];

// ---------- With Requirements ----------
export const withReqAwards = awardTitles.map((name, i) => ({
  id: i + 1,
  name,
  documents: [...defaultDocs],
  criteria: defaultCriteria.map((c) => ({ ...c })),
}));

export function addAward({ name, documents, criteria }) {
  const id = withReqAwards.reduce((max, a) => Math.max(max, a.id), 0) + 1;
  withReqAwards.push({ id, name, documents, criteria });
  return id;
}

export function updateAward(id, patch) {
  const award = withReqAwards.find((a) => a.id === id);
  if (award) Object.assign(award, patch);
}

export function deleteAward(id) {
  const index = withReqAwards.findIndex((a) => a.id === id);
  if (index !== -1) withReqAwards.splice(index, 1);
}

// ---------- Without Requirements ----------
export const chancellorAwards = [
  "ISO Excellence Award",
  "COPC Milestone Achievement",
  "Excellence in Research Publication Delivery Award",
  "Excellence in Fiscal Management and Strategic Resource Use",
  "AACCUP Accreditation Leadership Award",
  "AUN-QA Initiative Award",
  "Center of Excellence/Development Award",
  "WURI Innovation and Global Ranking Award",
  "Academic Prestige and Impact Award",
  "Exemplary Leadership Award",
  "Outstanding Team/Unit Award",
  "Innovation in Teaching Award",
  "Green Initiative Award",
  "Customer Service Excellence Award",
  "Digital Transformation Award",
  "Best International Collaboration Award",
  "Best Mentor Award",
  "Best Administrative Support Award",
  "Best Community Partner Award (Special Recognition)",
];

export const withoutSingles = [
  "Research Award",
  "Loyalty Award",
  "Gantimpala ng Tagumpay",
];

let nextRecipientId = 100;

export const withoutRecipients = {
    "Loyalty Award": [
    { id: 1, name: "M. L. Santos", years: "10", position: "Administrative Aide I" },
    { id: 2, name: "J. P. Reyes", years: "15", position: "Associate Professor V" },
    { id: 3, name: "A. R. Cruz", years: "20", position: "Master Teacher II" },
  ],
};

export function recipientsOf(award) {
  return withoutRecipients[award] || [];
}

export function addRecipient(award, recipient) {
  if (!withoutRecipients[award]) withoutRecipients[award] = [];
  withoutRecipients[award].push({ id: nextRecipientId++, ...recipient });
}

export function updateRecipient(award, id, patch) {
  const found = recipientsOf(award).find((r) => r.id === id);
  if (found) Object.assign(found, patch);
}

export function deleteRecipient(award, id) {
  withoutRecipients[award] = recipientsOf(award).filter((r) => r.id !== id);
}

// Dito napupunta ang mga ipinadala sa Archive (Without Requirements).
export const archiveWithout = [];

export function sendToArchive(award, year) {
  const list = recipientsOf(award);

  for (let i = archiveWithout.length - 1; i >= 0; i--) {
    if (archiveWithout[i].award === award && archiveWithout[i].year === year) {
      archiveWithout.splice(i, 1);
    }
  }

  list.forEach((r) =>
    archiveWithout.push({
      award,
      name: r.name,
      position: r.position,
      years: r.years,
      year,
    })
  );
  return list.length;
}

// ---------- Ranking (With Requirements) ----------
export const rankingByAward = {
  [awardTitles[0]]: [
    { name: "M. L. Santos", position: "Associate Professor II", score: 95.0 },
    { name: "J. P. Reyes", position: "Administrative Officer V", score: 93.3 },
    { name: "A. R. Cruz", position: "Instructor III", score: 91.1 },
    { name: "L. M. Bautista", position: "Professor I", score: 91.0 },
    { name: "K. D. Garcia", position: "Administrative Aide VI", score: 88.0 },
    { name: "R. S. Mendoza", position: "Assistant Professor IV", score: 86.4 },
    { name: "C. T. Torres", position: "Instructor II", score: 84.7 },
    { name: "E. V. Flores", position: "Associate Professor I", score: 83.0 },
    { name: "N. B. Ramos", position: "Administrative Asst. III", score: 81.2 },
    { name: "P. G. Aquino", position: "Instructor I", score: 79.5 },
  ],
};

const rankingState = {};

export function getRankingState(award) {
  return rankingState[award] || { finalized: false, archived: false };
}

export function finalizeRanking(award) {
  rankingState[award] = { ...getRankingState(award), finalized: true };
}

// Dito napupunta ang mga panalo (With Requirements).
export const archiveWith = [];

// Hindi ito gagana kung hindi pa na-finalize ang ranking.
export function sendWinnerToArchive(award, year) {
  const rows = rankingByAward[award] || [];
  const state = getRankingState(award);
  if (!state.finalized || state.archived || rows.length === 0) return false;

  const winner = rows[0];
  archiveWith.push({
    award,
    winner: winner.name,
    position: winner.position,
    score: winner.score,
    year,
  });
  rankingState[award] = { ...state, archived: true };
  return true;
}