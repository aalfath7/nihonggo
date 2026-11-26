export type UserRole = "student" | "admin";

export type User = {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  xp: number;
  streak: number;
};

export type Lesson = {
  id: string;
  title: string;
  description?: string;
  level: "beginner" | "intermediate" | "advanced";
  progressPercent: number;
};
