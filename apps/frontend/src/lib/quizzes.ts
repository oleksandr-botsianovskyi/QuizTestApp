import { api } from "./api";

export type QuestionType = "BOOLEAN" | "INPUT" | "CHECKBOX";

export interface QuizOption {
  id: string;
  questionId: string;
  text: string;
  isCorrect: boolean;
  order: number;
}

export interface QuizQuestion {
  id: string;
  quizId: string;
  text: string;
  type: QuestionType;
  order: number;
  options: QuizOption[];
}

export interface Quiz {
  id: string;
  title: string;
  createdAt: string;
  UpdatedAt: string;
  questions?: QuizQuestion[];
  _count?: {
    questions: number;
  };
}

export interface CreateQuizOption {
  text: string;
  isCorrect: boolean;
}

export interface CreateQuizQuestion {
  text: string;
  type: QuestionType;
  options?: CreateQuizOption[];
}

export interface CreateQuizPayload {
  title: string;
  questions: CreateQuizQuestion[];
}

export async function getQuizzes(): Promise<Quiz[]> {
  const { data } = await api.get<Quiz[]>("/quizzes");
  return data;
}

export async function getQuiz(id: string): Promise<Quiz> {
  const { data } = await api.get<Quiz>(`/quizzes/${id}`);
  return data;
}

export async function createQuiz(payload: CreateQuizPayload): Promise<Quiz> {
  const { data } = await api.post<Quiz>("/quizzes", payload);
  return data;
}

export async function deleteQuiz(id: string): Promise<void> {
  await api.delete(`/quizzes/${id}`);
}
