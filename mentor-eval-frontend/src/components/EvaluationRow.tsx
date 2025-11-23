import { useState } from "react";
import type { Student, Evaluation } from "../types";

type Props = {
  student: Student;
  existing?: Evaluation;
  onSave: (studentId: number, payload: { ideation: number; execution: number; vivaPitch: number }) => Promise<void>;
  locked: boolean;
};

export default function EvaluationRow({ student, existing, onSave, locked }: Props) {
  const [ideation, setIdeation] = useState(existing?.ideation ?? 0);
  const [execution, setExecution] = useState(existing?.execution ?? 0);
  const [vivaPitch, setVivaPitch] = useState(existing?.vivaPitch ?? 0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | object | null>(null);
  const [success, setSuccess] = useState(false);

  const total = ideation + execution + vivaPitch;

  const save = async () => {
    if (
      isNaN(ideation) || isNaN(execution) || isNaN(vivaPitch) ||
      ideation < 0 || execution < 0 || vivaPitch < 0
    ) {
      setError("All fields must be filled with valid, non-negative numbers.");
      return;
    }

    try {
      setLoading(true);
      setError(null);
      setSuccess(false);
      await onSave(student.id, { ideation, execution, vivaPitch });
      setSuccess(true);
    } catch (e: any) {
      console.error("Save evaluation error:", e);
      setError(e?.response?.data || e?.message || "Failed to save evaluation");
    } finally {
      setLoading(false);
    }
  };

  return (
    <tr>
      <td>{student.name}</td>
      <td>{student.rollNumber}</td>
      <td>
        <input
          type="number"
          value={ideation}
          onChange={(e) => setIdeation(Number(e.target.value))}
          disabled={locked}
        />
      </td>
      <td>
        <input
          type="number"
          value={execution}
          onChange={(e) => setExecution(Number(e.target.value))}
          disabled={locked}
        />
      </td>
      <td>
        <input
          type="number"
          value={vivaPitch}
          onChange={(e) => setVivaPitch(Number(e.target.value))}
          disabled={locked}
        />
      </td>
      <td>{total}</td>
      <td>
        <button onClick={save} disabled={loading || locked}>Save</button>
        {success && <div style={{ color: "green" }}>Marks saved successfully!</div>}
        {error && typeof error === "string" && <div style={{ color: "crimson" }}>{error}</div>}
        {error && typeof error === "object" && (
          <div style={{ color: "crimson" }}>{JSON.stringify(error)}</div>
        )}
      </td>
    </tr>
  );
}
