import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import {
  getStudentsByMentor,
  addStudent,
  deleteStudent,
  getEvaluationsByMentor,
  saveEvaluation,
  lockMarks,
} from "../api";
import type { Student, Evaluation } from "../types";
import AddStudentForm from "../components/AddStudentForm";
import EvaluationRow from "../components/EvaluationRow";
import './MentorDashboard.css';

export default function MentorDashboard() {
  const { mentorId } = useParams();
  const [students, setStudents] = useState<Student[]>([]);
  const [evaluations, setEvaluations] = useState<Evaluation[]>([]);
  const [locked, setLocked] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | object | null>(null);
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    const load = async () => {
      if (!mentorId) return;
      setLoading(true);
      setError(null);
      try {
        const [studentData, evalData] = await Promise.all([
          getStudentsByMentor(Number(mentorId)),
          getEvaluationsByMentor(Number(mentorId)),
        ]);
        setStudents(studentData);
        setEvaluations(evalData);
        if (evalData.length >= 3) {
          setLocked(evalData.every((e) => e.locked));
        }
      } catch (e: any) {
        console.error("Dashboard load error:", e);
        setError(e?.response?.data || e?.message || "Failed to load dashboard");
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [mentorId]);

  const onAddStudent = async (name: string, rollNumber: string) => {
    try {
      if (students.length >= 4) throw new Error("Mentor already has maximum (4) students.");
      if (students.some((s) => s.rollNumber === rollNumber)) {
        throw new Error("A student with this roll number already exists under this mentor.");
      }
      const s = await addStudent(Number(mentorId), { name, rollNumber });
      setStudents((prev) => [...prev, s]);
    } catch (e: any) {
      console.error("Add student error:", e);
      setError(e?.response?.data || e?.message || "Failed to add student");
    }
  };

  const onDeleteStudent = async (studentId: number) => {
    try {
      await deleteStudent(studentId, Number(mentorId));
      setStudents((prev) => prev.filter((s) => s.id !== studentId));
      setEvaluations((prev) => prev.filter((e) => e.student.id !== studentId));
    } catch (e: any) {
      console.error("Delete student error:", e);
      setError(e?.response?.data || e?.message || "Failed to remove student");
    }
  };

  const onSaveEvaluation = async (
    studentId: number,
    payload: { ideation: number; execution: number; vivaPitch: number }
  ) => {
    try {
      const saved = await saveEvaluation(studentId, payload);
      setEvaluations((prev) => {
        const others = prev.filter((e) => e.student.id !== studentId);
        return [...others, saved];
      });
    } catch (e: any) {
      console.error("Save evaluation error:", e);
      setError(e?.response?.data || e?.message || "Failed to save evaluation");
    }
  };

  const onLock = async () => {
    try {
      if (evaluations.length < 3) {
        setMessage("You must evaluate at least 3 students before locking.");
        return;
      }
      const res = await lockMarks(Number(mentorId));
      setLocked(true);
      setMessage(res);
    } catch (e: any) {
      console.error("Lock error:", e);
      setError(e?.response?.data || e?.message || "Failed to lock evaluations");
    }
  };

  return (
    <div className="dashboard">
      <h2>Mentor Dashboard</h2>
      <Link to="/">← Back to Mentors</Link>

      <div className="section">
        <Link to={`/mentor/${mentorId}/view`}>
          <button>📊 View Evaluation Summary</button>
        </Link>
      </div>

      {loading && <p>Loading...</p>}
      {error && typeof error === "string" && <p className="message-error">{error}</p>}
      {error && typeof error === "object" && (
        <div className="message-error">
          <p>{(error as any).error || "Something went wrong"}</p>
          <small>{(error as any).path}</small>
        </div>
      )}
      {message && <p className="message-success">{message}</p>}
      {!loading && !error && students.length === 0 && <p>No students assigned yet.</p>}

      <ul className="student-list">
        {students.map((s) => (
          <li key={s.id}>
            {s.name} — {s.rollNumber}
            <button
              onClick={() => onDeleteStudent(s.id)}
              title="Remove student"
              disabled={locked}
            >
              Remove
            </button>
          </li>
        ))}
      </ul>

      <hr />
      <div className="section">
        <h3>Add Student</h3>
        <AddStudentForm onAdd={onAddStudent} disabled={students.length >= 4 || locked} />
        {students.length >= 4 && <p style={{ color: "#555" }}>Maximum 4 students reached.</p>}
      </div>

      <hr />
      <div className={`section ${locked ? "locked" : ""}`}>
        <h3>Evaluations</h3>
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Roll</th>
              <th>Ideation</th>
              <th>Execution</th>
              <th>Viva/Pitch</th>
              <th>Total</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {students.map((s) => (
              <EvaluationRow
                key={s.id}
                student={s}
                existing={evaluations.find((e) => e.student.id === s.id)}
                onSave={onSaveEvaluation}
                locked={locked}
              />
            ))}
          </tbody>
        </table>
      </div>

      <hr />
      <button onClick={onLock} disabled={locked || evaluations.length < 3}>
        {locked ? "Marks Locked" : "Lock Marks"}
      </button>
    </div>
  );
}
