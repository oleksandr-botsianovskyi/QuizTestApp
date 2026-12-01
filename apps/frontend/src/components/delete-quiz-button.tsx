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
    <div>
      <button
        type="button"
        onClick={handleDelete}
        disabled={isDeleting}
        className="rounded-lg border border-red-300 px-3 py-2 text-red-700 hover:bg-red-50 disabled:opacity-50"
      >
        {isDeleting ? "Deleting..." : "Delete"}
      </button>
      {hasError && (
        <p role="alert" className="mt-1 text-sm text-red-700">
          Failed to delete the quiz.
        </p>
      )}
    </div>
  );
}
