import { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Layout from "./components/Layout.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import Login from "./pages/Login.jsx";
import Profile from "./pages/Profile.jsx";
import AiAssistant from "./pages/AiAssistant.jsx";
import ApplicantDashboard from "./pages/ApplicantDashboard.jsx";
import Application from "./pages/Application.jsx";
import ApplicationForm from "./pages/ApplicationForm.jsx";
import ApplicationDetails from "./pages/ApplicationDetails.jsx";
import Notification from "./pages/Notification.jsx";
import History from "./pages/History.jsx";
import CommitteeDashboard from "./pages/CommitteeDashboard.jsx";
import ForEvaluation from "./pages/ForEvaluation.jsx";
import EvaluateApplicant from "./pages/EvaluateApplicant.jsx";
import CommitteeRanking from "./pages/CommitteeRanking.jsx";
import OhrmDashboard from "./pages/OhrmDashboard.jsx";
import OhrmApplication from "./pages/OhrmApplication.jsx";
import ReviewApplicant from "./pages/ReviewApplicant.jsx";
import OhrmArchive from "./pages/OhrmArchive.jsx";
import { log } from "./utils/log";
import WithRequirements from "./pages/WithRequirements.jsx";
import AddAward from "./pages/AddAward.jsx";
import WithoutRequirements from "./pages/WithoutRequirements.jsx";
import OhrmRanking from "./pages/OhrmRanking.jsx";

function RouteLogger() {
  const location = useLocation();
  useEffect(() => {
    log("Page opened", location.pathname);
  }, [location]);
  return null;
}

export default function App() {
  return (
    <>
      <RouteLogger />
      <Routes>
        <Route path="/" element={<Login />} />

        {/* OHRM portal */}
        <Route element={<ProtectedRoute role="ohrm" />}>
          <Route element={<Layout key="ohrm" role="ohrm" />}>
            <Route path="/dashboard" element={<OhrmDashboard />} />
            <Route path="/application" element={<OhrmApplication />} />
            <Route path="/application/:id" element={<ReviewApplicant />} />
           <Route path="/with-requirements" element={<WithRequirements />} />
            <Route path="/with-requirements/new" element={<AddAward />} />
            <Route path="/without-requirements" element={<WithoutRequirements />} />
           <Route path="/ranking" element={<OhrmRanking />} />
            <Route path="/archive" element={<OhrmArchive />} />
            <Route path="/ai-assistant" element={<AiAssistant />} />
            <Route path="/profile" element={<Profile />} />
          </Route>
        </Route>

        {/* Committee portal */}
        <Route element={<ProtectedRoute role="committee" />}>
          <Route element={<Layout key="committee" role="committee" />}>
            <Route path="/committee/dashboard" element={<CommitteeDashboard />} />
            <Route path="/committee/for-evaluation" element={<ForEvaluation />} />
            <Route path="/committee/for-evaluation/:id" element={<EvaluateApplicant />} />
            <Route path="/committee/ranking" element={<CommitteeRanking />} />
            <Route path="/committee/ai-assistant" element={<AiAssistant />} />
            <Route path="/committee/profile" element={<Profile />} />
          </Route>
        </Route>

        {/* Applicant portal */}
        <Route element={<ProtectedRoute role="applicant" />}>
          <Route element={<Layout key="applicant" role="applicant" />}>
            <Route path="/applicant/dashboard" element={<ApplicantDashboard />} />
            <Route path="/applicant/dashboard/:id" element={<ApplicationDetails />} />
            <Route path="/applicant/application" element={<Application />} />
            <Route path="/applicant/application/:slug" element={<ApplicationForm />} />
            <Route path="/applicant/notification" element={<Notification />} />
            <Route path="/applicant/history" element={<History />} />
            <Route path="/applicant/history/:id" element={<ApplicationDetails />} />
            <Route path="/applicant/profile" element={<Profile />} />
          </Route>
        </Route>
      </Routes>
    </>
  );
}