import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getMentors } from "../api";
import type { Mentor } from "../types";
import "./MentorListPage.css"; // Make sure this file exists

export default function MentorListPage() {
  const [mentors, setMentors] = useState<Mentor[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await getMentors();
        setMentors(data);
      } catch (e: any) {
        setError(e?.response?.data || e?.message || "Failed to load mentors");
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  return (
    <div className="mentor-list-page">
      <div className="mentor-card">
        <h1>Welcome to the Mentor Evaluation Portal</h1>
        <p>Select a mentor to begin evaluating students.</p>

        <h2>Mentors</h2>
        {loading && <p>Loading...</p>}
        {error && <p className="error">{error}</p>}
        {!loading && !error && mentors.length === 0 && <p>No mentors found.</p>}

        <ul>
          {mentors.map((m) => (
            <li key={m.id}>
              <Link to={`/mentor/${m.id}`}>
                <strong>{m.name}</strong> {m.expertise ? `— ${m.expertise}` : ""}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
