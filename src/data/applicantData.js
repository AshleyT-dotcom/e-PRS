// Sample data muna. Galing sa backend ang totoong data mamaya.
export const defaultRequirements = [
  "IPCR standard score",
  "Accomplishment report",
  "Certificates",
  "Supporting documents",
];

const serviceExcellence = [
  "Accomplished Service Excellence Award Nomination Form (available at HRMO).",
  "Detailed narrative of achievements, including clear evidence of the nominee's contributions (e.g., approved grants, university ranking initiatives, public recognitions).",
  "Supporting documents such as certificates, letters of commendation, project reports, or other verified evidence.",
  "Latest performance rating (Outstanding) of the nominee.",
];

const bestRnD = [
  "Formal Nomination Letter signed by the RII Director.",
  "Executive summary of the R&D project, including objectives, methodology, and outcomes.",
  "Final project report with documented results and outputs.",
];

export const awards = [
  { slug: "faculty-with-designation", name: "Most Outstanding Faculty Employee Award (With Designation)", requirements: defaultRequirements },
  { slug: "faculty-without-designation", name: "Most Outstanding Faculty Employee Award (Without Designation)", requirements: defaultRequirements },
  { slug: "admin-with-designation", name: "Most Outstanding Administrative Employee Award (With Designation)", requirements: defaultRequirements },
  { slug: "admin-without-designation", name: "Most Outstanding Administrative Employee Award (Without Designation)", requirements: defaultRequirements },
  { slug: "service-excellence", name: "Service Excellence Award", requirements: serviceExcellence },
  { slug: "best-rnd", name: "Best R&D Award", requirements: bestRnD },
  { slug: "best-community-service", name: "Best Community Service Award", requirements: defaultRequirements },
  { slug: "gawad-research", name: "Gawad Chancellor Award for Excellence in Research", requirements: defaultRequirements },
  { slug: "gawad-public-service", name: "Gawad Chancellor Award for Public Service", requirements: defaultRequirements },
  { slug: "gawad-admin-governance", name: "Gawad Chancellor Award for Admin and Governance", requirements: defaultRequirements },
  { slug: "gawad-resource-generation", name: "Gawad Chancellor Award for Resource Generation", requirements: defaultRequirements },
];

export const latestApplications = [
  { id: "a1", award: "Service Excellence Award", status: "Pending", date: "Jun 25, 2026", time: "3:40 PM" },
  { id: "a2", award: "Outstanding Faculty Employee Award (Teaching) – without Designation", status: "Pending", date: "Jun 24, 2026", time: "2:15 PM" },
  { id: "a3", award: "Outstanding Administrative Employee Award (Non-Teaching) – with Designation", status: "Received", date: "Jun 23, 2026", time: "10:05 AM" },
  { id: "a4", award: "Outstanding Administrative Employee Award (Non-Teaching) – without Designation", status: "Pending", date: "Jun 22, 2026", time: "4:30 PM" },
  { id: "a5", award: "Gawad Chancellor Award for Excellence in Research", status: "Received", date: "Jun 21, 2026", time: "9:20 AM" },
  { id: "a6", award: "SINAG Award (University Scientist Award)", status: "Pending", date: "Jun 20, 2026", time: "1:45 PM" },
];

export const historyItems = [
  { id: "h1", award: "Service Excellence Award", result: "Qualified", date: "07/20/26", time: "10:40 AM", year: "2026" },
  { id: "h2", award: "Outstanding Faculty Employee Award (Teaching) – with Designation", result: "Not Qualified", date: "07/20/26", time: "10:27 AM", year: "2026" },
  { id: "h3", award: "Outstanding Faculty Employee Award (Teaching) – without Designation", result: "Not Qualified", date: "07/20/26", time: "10:20 AM", year: "2026" },
  { id: "h4", award: "Gawad Chancellor Award for Public Service", result: "Qualified", date: "07/20/26", time: "10:12 AM", year: "2026" },
  { id: "h5", award: "Best R&D Award", result: "Not Qualified", date: "07/20/25", time: "9:50 AM", year: "2025" },
  { id: "h6", award: "Outstanding Faculty Employee Award (Teaching) – without Designation", result: "Qualified", date: "07/20/25", time: "9:40 AM", year: "2025" },
  { id: "h7", award: "Service Excellence Award", result: "Qualified", date: "07/20/25", time: "9:30 AM", year: "2025" },
];

export const notifications = [
  { id: 1, kind: "status", read: false, text: "Outstanding Faculty Employee Award (Teaching) – with Designation" },
  { id: 2, kind: "status", read: false, text: "Most Outstanding Administrative Employee Award (Non-Teaching)" },
  { id: 3, kind: "status", read: false, text: "Best R&D Award" },
  { id: 4, kind: "status", read: true, text: "Gawad Chancellor Award for Public Service" },
  { id: 5, kind: "status", read: true, text: "Most Outstanding Administrative Employee Award (Non-Teaching)" },
  { id: 6, kind: "status", read: true, text: "Gawad Chancellor Award for Public Service" },
  { id: 7, kind: "info", read: true, text: "30 days left. It closes on Dec 25, 2026.", date: "Nov 25, 26", time: "9:20 AM" },
  { id: 8, kind: "status", read: true, text: "Most Outstanding Administrative Employee Award (Non-Teaching)" },
  { id: 9, kind: "info", read: true, text: "We are pleased to announce that applications for PRAISE Awards are now open. Interested applicants may submit their requirements from November 25 to December 25, 2026. Please send your documents before the deadline.", date: "Nov 25, 26", time: "8:25 AM" },
];