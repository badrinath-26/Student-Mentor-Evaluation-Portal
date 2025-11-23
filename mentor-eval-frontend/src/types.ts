export type Mentor = {
  id: number;
  name: string;
  expertise: string;
  students?: Student[];
};

export type Student = {
  id: number;
  name: string;
  rollNumber: string;
  mentor?: Mentor;
};

export type Evaluation = {
  id: number;
  ideation: number;
  execution: number;
  vivaPitch: number;
  total: number;
  locked: boolean;
  student: Student;
};
