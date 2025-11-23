import axios from "axios";
import type { Mentor, Student, Evaluation } from "./types";

export const api = axios.create({
  baseURL: "http://localhost:8080", // Update if your backend runs on a different port
  headers: { "Content-Type": "application/json" },
});

// 🔹 Mentors
export const getMentors = async (): Promise<Mentor[]> => {
  const { data } = await api.get("/api/mentors");
  return data;
};

// 🔹 Students
export const getStudentsByMentor = async (mentorId: number): Promise<Student[]> => {
  const { data } = await api.get(`/students/mentor/${mentorId}`);
  return data;
};

export const addStudent = async (
  mentorId: number,
  student: { name: string; rollNumber: string }
): Promise<Student> => {
  const { data } = await api.post(`/students/mentor/${mentorId}`, student);
  return data;
};

export const deleteStudent = async (studentId: number, mentorId: number): Promise<void> => {
  await api.delete(`/students/${studentId}/mentor/${mentorId}`);
};

// 🔹 Evaluations
export const getEvaluationsByMentor = async (mentorId: number): Promise<Evaluation[]> => {
  const { data } = await api.get(`/api/evaluations/mentor/${mentorId}/completed`);
  return data;
};

export const saveEvaluation = async (
  studentId: number,
  payload: { ideation: number; execution: number; vivaPitch: number }
): Promise<Evaluation> => {
  const { data } = await api.post(`/api/evaluations/student/${studentId}`, payload);
  return data;
};


export const lockMarks = async (mentorId: number): Promise<string> => {
  const { data } = await api.post(`/api/evaluations/mentor/${mentorId}/lock`);
  return data;
};

export const getPendingStudentsByMentor = async (mentorId: number): Promise<Student[]> => {
  const { data } = await api.get(`/api/evaluations/mentor/${mentorId}/pending`);
  return data;
};

