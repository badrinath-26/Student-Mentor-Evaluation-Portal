import { Routes, Route } from "react-router-dom";
import MentorListPage from "./pages/MentorListPage";
import MentorDashboard from "./pages/MentorDashboard";
import MentorViewPage from "./pages/MentorViewPage";

export default function App() {
  return (
    <div style={{ maxWidth: 900, margin: "0 auto", padding: 20 }}>
      <h1>Mentor Evaluation Portal</h1>

      <Routes>
        <Route path="/" element={<MentorListPage />} />
        <Route path="/mentor/:mentorId" element={<MentorDashboard />} />
        <Route path="/mentor/:mentorId/view" element={<MentorViewPage />} />

      </Routes>
    </div>
  );
}
