import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getEvaluationsByMentor, getPendingStudentsByMentor } from "../api";
import type { Evaluation, Student } from "../types";

export default function MentorViewPage() {
  const { mentorId } = useParams();
  const [evaluated, setEvaluated] = useState<Evaluation[]>([]);
  const [pending, setPending] = useState<Student[]>([]);
  const [filter, setFilter] = useState<"all" | "assigned" | "pending">("all");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | object | null>(null);

  useEffect(() => {
    const load = async () => {
      if (!mentorId) return;
      setLoading(true);
      setError(null);
      try {
        const [evals, pendings] = await Promise.all([
          getEvaluationsByMentor(Number(mentorId)),
          getPendingStudentsByMentor(Number(mentorId)),
        ]);
        setEvaluated(evals);
        setPending(pendings);
      } catch (e: any) {
        console.error("View page error:", e);
        setError(e?.response?.data || e?.message || "Failed to load view page");
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [mentorId]);

  const showAll = filter === "all";
  const showAssigned = filter === "assigned";
  const showPending = filter === "pending";

  return (
    <div>
      <h2>Mentor View Page</h2>
      <Link to={`/mentor/${mentorId}`}>← Back to Dashboard</Link>

      <div style={{ marginTop: 12 }}>
        <button onClick={() => setFilter("all")}>All Students</button>
        <button onClick={() => setFilter("assigned")}>Marks Assigned</button>
        <button onClick={() => setFilter("pending")}>Marks Pending</button>
      </div>

      {loading && <p>Loading...</p>}
      {error && typeof error === "string" && <p style={{ color: "crimson" }}>{error}</p>}
      {error && typeof error === "object" && (
        <div style={{ color: "crimson" }}>
          <p>{(error as any).error || "Something went wrong"}</p>
          <small>{(error as any).path}</small>
        </div>
      )}

      <hr />
      <table border={1} cellPadding={6}>
        <thead>
          <tr>
            <th>Name</th>
            <th>Roll</th>
            <th>Ideation</th>
            <th>Execution</th>
            <th>Viva/Pitch</th>
            <th>Total</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {showAll || showAssigned
            ? evaluated.map((e) => (
                <tr key={e.student.id}>
                  <td>{e.student.name}</td>
                  <td>{e.student.rollNumber}</td>
                  <td>{e.ideation}</td>
                  <td>{e.execution}</td>
                  <td>{e.vivaPitch}</td>
                  <td>{e.ideation + e.execution + e.vivaPitch}</td>
                  <td>{e.locked ? "Locked" : "Assigned"}</td>
                </tr>
              ))
            : null}

          {showAll || showPending
            ? pending.map((s) => (
                <tr key={s.id}>
                  <td>{s.name}</td>
                  <td>{s.rollNumber}</td>
                  <td colSpan={4} style={{ textAlign: "center" }}>—</td>
                  <td>Pending</td>
                </tr>
              ))
            : null}
        </tbody>
      </table>
    </div>
  );
}
