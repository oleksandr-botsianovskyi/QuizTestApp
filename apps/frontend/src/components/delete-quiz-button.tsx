"use client";

import { deleteQuiz } from "@/lib/quizzes";
import { useState } from "react";

interface DeleteQuizButtonProps {
  quizId: string;
  onDeleted: (id: string) => void;
}

export function DeleteQuizButton({ quizId, onDeleted }: DeleteQuizButtonProps) {
  const [isDeleting, setIsDeleting] = useState(false);
  const [hasError, setHasError] = useState(false);

  async function handleDelete() {
    if (!window.confirm("Are you sure you want to delete this quiz?")) {
      return;
    }

    setIsDeleting(true);
    setHasError(false);

    try {
      await deleteQuiz(quizId);
      onDeleted(quizId);
    } catch (error) {
      console.error("Failed to delete quiz:", error);
      setHasError(true);
    } finally {
      setIsDeleting(false);
    }
  }

  return (
    <div className="text-right">
      <button
        type="button"
        onClick={handleDelete}
        disabled={isDeleting}
        aria-label={isDeleting ? "Deleting quiz" : "Delete quiz"}
        title={isDeleting ? "Deleting quiz" : "Delete quiz"}
        className="grid h-9 w-9 place-items-center rounded-lg text-slate-400 transition hover:bg-rose-50 hover:text-rose-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-500 disabled:cursor-wait disabled:opacity-50"
      >
        {isDeleting ? (
          <span className="h-4 w-4 animate-spin rounded-full border-2 border-rose-300 border-t-rose-600" />
        ) : (
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            className="h-4 w-4"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M4 7h16M10 11v6m4-6v6M5.5 7l1 13h11l1-13M9 7V4h6v3"
            />
          </svg>
        )}
      </button>
      {hasError && (
        <p role="alert" className="mt-2 max-w-40 text-xs text-rose-700">
          Failed to delete the quiz.
        </p>
      )}
    </div>
  );
}
