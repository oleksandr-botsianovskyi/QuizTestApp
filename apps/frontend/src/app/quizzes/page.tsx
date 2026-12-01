"use client";

import { QuizCard } from "@/components/quiz-card";
import { getQuizzes, type Quiz } from "@/lib/quizzes";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function QuizzesPage() {
  const [quizzes, setQuizzes] = useState<Quiz[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    let isActive = true;

    async function loadQuizzes() {
      try {
        const fetchedQuizzes = await getQuizzes();
        if (isActive) {
          setQuizzes(fetchedQuizzes);
        }
      } catch (error) {
        console.error("Failed to load quizzes:", error);
        if (isActive) {
          setHasError(true);
        }
      } finally {
        if (isActive) {
          setIsLoading(false);
        }
      }
    }

    void loadQuizzes();

    return () => {
      isActive = false;
    };
  }, []);

  function removeQuiz(id: string) {
    setQuizzes((currentQuizzes) =>
      currentQuizzes.filter((quiz) => quiz.id !== id),
    );
  }

  return (
    <main className="mx-auto w-full max-w-3xl px-6 py-12">
      <header className="mb-6 flex items-center justify-between gap-4">
        <h1 className="text-3xl font-semibold">Quizzes</h1>
        <Link
          href="/create"
          className="rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
        >
          Create quiz
        </Link>
      </header>

      {isLoading ? (
        <p>Loading quizzes...</p>
      ) : hasError ? (
        <p role="alert">Could not load quizzes. Please try again later.</p>
      ) : quizzes.length === 0 ? (
        <p>No quizzes yet.</p>
      ) : (
        <ul className="space-y-3">
          {quizzes.map((quiz) => (
            <li key={quiz.id}>
              <QuizCard quiz={quiz} onDeleted={removeQuiz} />
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
