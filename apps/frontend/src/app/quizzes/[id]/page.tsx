"use client";

import { getQuiz, type Quiz } from "@/lib/quizzes";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";

export default function QuizDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const [quiz, setQuiz] = useState<Quiz | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    let isActive = true;

    async function loadQuiz() {
      try {
        const fetchedQuiz = await getQuiz(id);
        if (isActive) {
          setQuiz(fetchedQuiz);
        }
      } catch (error) {
        console.error("Failed to load quiz:", error);
        if (isActive) {
          setHasError(true);
        }
      } finally {
        if (isActive) {
          setIsLoading(false);
        }
      }
    }

    void loadQuiz();

    return () => {
      isActive = false;
    };
  }, [id]);

  return (
    <main className="mx-auto min-h-screen w-full max-w-4xl px-5 py-10 sm:px-8 sm:py-14">
      <Link
        href="/quizzes"
        className="inline-flex items-center gap-2 text-sm font-semibold text-slate-500 transition hover:text-violet-700"
      >
        <span aria-hidden="true">←</span>
        All quizzes
      </Link>

      {isLoading ? (
        <div
          aria-busy="true"
          className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 text-sm text-slate-500 shadow-sm"
        >
          Loading quiz...
        </div>
      ) : hasError || !quiz ? (
        <p
          className="mt-8 rounded-2xl border border-rose-200 bg-rose-50 px-5 py-4 text-sm text-rose-700"
          role="alert"
        >
          Could not load this quiz.
        </p>
      ) : (
        <>
          <header className="relative mt-7 overflow-hidden rounded-3xl bg-linear-to-br from-slate-950 via-indigo-950 to-violet-900 px-6 py-8 text-white shadow-xl shadow-indigo-950/15 sm:px-9 sm:py-10">
            <div className="relative">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-violet-200">
                Quiz details
              </p>
              <h1 className="mt-3 max-w-2xl text-3xl font-semibold tracking-tight sm:text-4xl">
                {quiz.title}
              </h1>
              <p className="mt-4 text-sm text-indigo-100">
                {quiz.questions?.length ?? 0}{" "}
                {(quiz.questions?.length ?? 0) === 1 ? "question" : "questions"}
              </p>
            </div>
          </header>

          {quiz.questions?.length ? (
            <ol className="mt-7 space-y-4">
              {quiz.questions.map((question) => (
                <li
                  key={question.id}
                  className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-6"
                >
                  <div className="flex items-start gap-4">
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-violet-100 text-sm font-bold text-violet-700">
                      {question.order + 1}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="mb-3 flex flex-wrap items-center gap-2">
                        <span className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                          Question {question.order + 1}
                        </span>
                        <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-600">
                          {question.type}
                        </span>
                      </div>
                      <h2 className="text-base font-semibold leading-7 text-slate-900 sm:text-lg">
                        {question.text}
                      </h2>
                    </div>
                  </div>
                  {question.options.length > 0 && (
                    <ul className="ml-13 mt-4 grid gap-2 sm:grid-cols-2">
                      {question.options.map((option) => (
                        <li
                          key={option.id}
                          className="flex items-center gap-3 rounded-xl border border-slate-100 bg-slate-50/80 px-4 py-3 text-sm text-slate-700"
                        >
                          <span className="h-2 w-2 shrink-0 rounded-full bg-violet-400" />
                          {option.text}
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ol>
          ) : (
            <p className="mt-7 rounded-2xl border border-dashed border-slate-300 bg-white/70 px-6 py-12 text-center text-sm text-slate-500">
              This quiz has no questions yet.
            </p>
          )}
        </>
      )}
    </main>
  );
}
