import { useState } from "react";

type Props = {
  onAdd: (name: string, roll: string) => Promise<void>;
  disabled: boolean;
};

export default function AddStudentForm({ onAdd, disabled }: Props) {
  const [name, setName] = useState("");
  const [roll, setRoll] = useState("");
  const [error, setError] = useState<string | object | null>(null);
  const [loading, setLoading] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !roll.trim()) return;
    try {
      setLoading(true);
      setError(null);
      await onAdd(name.trim(), roll.trim());
      setName("");
      setRoll("");
    } catch (e: any) {
      console.error("Add student error:", e);
      setError(e?.response?.data || e?.message || "Failed to add student");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={submit} style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
      <input placeholder="Student name" value={name} onChange={(e) => setName(e.target.value)} />
      <input placeholder="Roll number" value={roll} onChange={(e) => setRoll(e.target.value)} />
      <button type="submit" disabled={disabled || loading}>Add</button>

      {error && typeof error === "string" && <span style={{ color: "crimson" }}>{error}</span>}
      {error && typeof error === "object" && (
        <span style={{ color: "crimson" }}>{JSON.stringify(error)}</span>
      )}
    </form>
  );
}
