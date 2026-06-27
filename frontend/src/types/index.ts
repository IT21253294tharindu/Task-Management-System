export type UserRole = "admin" | "user";

export interface User {
  _id: string;
  username?: string;
  name?: string;
  email: string;
  role: UserRole;
}

export type TaskPriority = "Low" | "Medium" | "High";

export type TaskStatus =
  | "Open"
  | "In Progress"
  | "Blocked"
  | "Testing"
  | "Done";

export interface Task {
  _id: string;
  title: string;
  description?: string;
  Priority: TaskPriority;
  status: TaskStatus;
  DueDate?: string;
  assignedTo?: User | string;
  createdBy?: User | string;
  createdAt?: string;
  updatedAt?: string;
}

export interface LoginResponse {
  token: string;
  user: User;
}