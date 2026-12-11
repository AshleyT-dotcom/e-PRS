// Sample data muna. Galing sa backend ang totoong data mamaya.
export const awardNames = [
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

export const criteria = [
  { name: "Teaching Performance", weight: 30 },
  { name: "Administrative Leadership", weight: 25 },
  { name: "Research / Extension", weight: 20 },
  { name: "Student Mentorship", weight: 15 },
  { name: "Professional Development", weight: 10 },
];

export const requirementFiles = [
  "IPCR standard score",
  "Accomplishment report",
  "Certificates",
  "Supporting documents",
];

const saved = [26, 21, 17, 12, 9];

export const applicants = [
  { id: 1, name: "M. L. Santos", position: "Associate Professor II", award: awardNames[0], date: "Oct 5, 2026", status: "To Score" },
  { id: 2, name: "J. P. Reyes", position: "Administrative Officer V", award: awardNames[2], date: "Oct 5, 2026", status: "Scored", scores: saved },
  { id: 3, name: "A. R. Cruz", position: "Instructor III", award: awardNames[4], date: "Oct 6, 2026", status: "To Score" },
  { id: 4, name: "L. M. Bautista", position: "Professor I", award: awardNames[5], date: "Oct 7, 2026", status: "Scored", scores: saved },
  { id: 5, name: "K. D. Garcia", position: "Administrative Aide VI", award: awardNames[4], date: "Oct 8, 2026", status: "To Score" },
  { id: 6, name: "R. S. Mendoza", position: "Assistant Professor IV", award: awardNames[9], date: "Oct 8, 2026", status: "Scored", scores: saved },
  { id: 7, name: "T. B. Villanueva", position: "Professor II", award: awardNames[0], date: "Oct 5, 2026", status: "Scored", scores: saved },
  { id: 8, name: "G. S. Dela Cruz", position: "Associate Professor I", award: awardNames[0], date: "Oct 6, 2026", status: "Scored", scores: saved },
  { id: 9, name: "H. R. Castillo", position: "Assistant Professor III", award: awardNames[0], date: "Oct 6, 2026", status: "Scored", scores: saved },
  { id: 10, name: "F. A. Navarro", position: "Instructor III", award: awardNames[0], date: "Oct 7, 2026", status: "Scored", scores: saved },
  { id: 11, name: "D. P. Mercado", position: "Professor I", award: awardNames[0], date: "Oct 8, 2026", status: "To Score" },
  { id: 12, name: "C. T. Torres", position: "Instructor II", award: awardNames[10], date: "Oct 9, 2026", status: "Scored", scores: saved },
];

// Pansamantala. Sa backend ito ise-save kapag meron na.
export function saveScore(id, scores, remarks) {
  const person = applicants.find((a) => a.id === id);
  if (person) {
    person.status = "Scored";
    person.scores = scores;
    person.remarks = remarks;
  }
}

export const rankingByAward = {
  [awardNames[0]]: [
    { name: "M. L. Santos", position: "Associate Professor II", score: 95.0 },
    { name: "J. P. Reyes", position: "Administrative Officer V", score: 93.3 },
    { name: "A. R. Cruz", position: "Instructor III", score: 91.0 },
    { name: "L. M. Bautista", position: "Professor I", score: 91.0 },
    { name: "K. D. Garcia", position: "Administrative Aide VI", score: 88.0 },
    { name: "R. S. Mendoza", position: "Assistant Professor IV", score: 86.4 },
    { name: "C. T. Torres", position: "Instructor II", score: 84.7 },
    { name: "E. V. Flores", position: "Associate Professor I", score: 83.0 },
    { name: "N. B. Ramos", position: "Administrative Asst. III", score: 81.2 },
    { name: "P. G. Aquino", position: "Instructor I", score: 79.5 },
  ],
};