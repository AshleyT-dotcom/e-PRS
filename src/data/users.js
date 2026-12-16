export const USERS = [
  { email: "applicant@msunaawan.edu.ph", password: "applicant123", role: "applicant", name: "Juan Dela Cruz" },
  { email: "ohrm@msunaawan.edu.ph", password: "ohrm123", role: "ohrm", name: "Ana R. Reyes" },
  { email: "committee@msunaawan.edu.ph", password: "committee123", role: "committee", name: "Committee Member" },
];

export const ROLE_HOME = {
  ohrm: "/dashboard",
  committee: "/committee/dashboard",
  applicant: "/applicant/dashboard",
};

export const findUser = (email, password) =>
  USERS.find(
    (u) => u.email === email.trim().toLowerCase() && u.password === password
  );