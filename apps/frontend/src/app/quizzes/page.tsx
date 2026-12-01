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
    <main className="mx-auto min-h-screen w-full max-w-5xl px-5 py-10 sm:px-8 sm:py-14">
      <header className="mb-10 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full border border-violet-200 bg-white/80 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-violet-700 shadow-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-violet-500" />
            Quiz studio
          </p>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
            Your quizzes
          </h1>
          <p className="mt-3 max-w-xl text-base leading-7 text-slate-600">
            Create, organize, and review your quiz collection.
          </p>
        </div>
        <Link
          href="/create"
          className="inline-flex items-center justify-center gap-2 self-start rounded-xl bg-violet-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-600/20 transition hover:-translate-y-0.5 hover:bg-violet-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-600 sm:self-auto"
        >
          <span aria-hidden="true" className="text-lg leading-none">
            +
          </span>
          Create quiz
        </Link>
      </header>

      {isLoading ? (
        <div
          aria-busy="true"
          className="rounded-2xl border border-slate-200 bg-white/80 p-6 text-sm text-slate-500 shadow-sm"
        >
          Loading your quizzes...
        </div>
      ) : hasError ? (
        <p
          role="alert"
          className="rounded-2xl border border-rose-200 bg-rose-50 px-5 py-4 text-sm text-rose-700"
        >
          Could not load your quizzes. Please try again later.
        </p>
      ) : quizzes.length === 0 ? (
        <section className="rounded-3xl border border-dashed border-slate-300 bg-white/70 px-6 py-16 text-center shadow-sm sm:px-12">
          <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-violet-100 text-2xl text-violet-700">
            ✦
          </div>
          <h2 className="mt-5 text-xl font-semibold text-slate-900">
            Your first quiz starts here
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-600">
            Build a quiz with different question types and keep it all in one
            place.
          </p>
          <Link
            href="/create"
            className="mt-6 inline-flex rounded-xl bg-violet-600 px-5 py-3 text-sm font-semibold text-white shadow-md shadow-violet-600/20 transition hover:-translate-y-0.5 hover:bg-violet-700"
          >
            Create your first quiz
          </Link>
        </section>
      ) : (
        <ul className="grid gap-4 sm:grid-cols-2">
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
