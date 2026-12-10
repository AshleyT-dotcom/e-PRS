import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout.jsx";
import Login from "./pages/Login.jsx";
import Profile from "./pages/Profile.jsx";
import Placeholder from "./pages/Placeholder.jsx";
import ApplicantDashboard from "./pages/ApplicantDashboard.jsx";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />

      {/* OHRM portal */}
      <Route element={<Layout key="ohrm" role="ohrm" />}>
        <Route path="/dashboard" element={<Placeholder name="Dashboard" />} />
        <Route path="/application" element={<Placeholder name="Application" />} />
        <Route path="/with-requirements" element={<Placeholder name="With Requirements" />} />
        <Route path="/without-requirements" element={<Placeholder name="Without Requirements" />} />
        <Route path="/ranking" element={<Placeholder name="Ranking" />} />
        <Route path="/archive" element={<Placeholder name="Archive" />} />
        <Route path="/ai-assistant" element={<Placeholder name="AI Assistant" />} />
        <Route path="/profile" element={<Profile />} />
      </Route>

      {/* Committee portal */}
      <Route element={<Layout key="committee" role="committee" />}>
        <Route path="/committee/dashboard" element={<Placeholder name="Dashboard" />} />
        <Route path="/committee/for-evaluation" element={<Placeholder name="For Evaluation" />} />
        <Route path="/committee/ranking" element={<Placeholder name="Ranking" />} />
        <Route path="/committee/ai-assistant" element={<Placeholder name="AI Assistant" />} />
        <Route path="/committee/profile" element={<Profile />} />
      </Route>

      {/* Applicant portal */}
      <Route element={<Layout key="applicant" role="applicant" />}>
        <Route path="/applicant/dashboard" element={<ApplicantDashboard />} />
        <Route path="/applicant/application" element={<Placeholder name="Application" />} />
        <Route path="/applicant/notification" element={<Placeholder name="Notification" />} />
        <Route path="/applicant/history" element={<Placeholder name="History" />} />
        <Route path="/applicant/profile" element={<Profile />} />
      </Route>
    </Routes>
  );
}