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
    <main className="mx-auto w-full max-w-3xl px-6 py-12">
      <Link href="/quizzes" className="text-blue-700 hover:underline">
        Назад до квізів
      </Link>

      {isLoading ? (
        <p className="mt-6">Завантаження квізу...</p>
      ) : hasError || !quiz ? (
        <p className="mt-6" role="alert">
          Не вдалося завантажити квіз.
        </p>
      ) : (
        <>
          <h1 className="my-6 text-3xl font-semibold">{quiz.title}</h1>
          {quiz.questions?.length ? (
            <ol className="space-y-6">
              {quiz.questions.map((question) => (
                <li key={question.id}>
                  <h2 className="font-medium">{question.text}</h2>
                  {question.options.length > 0 && (
                    <ul className="mt-2 list-inside list-disc text-gray-700">
                      {question.options.map((option) => (
                        <li key={option.id}>{option.text}</li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ol>
          ) : (
            <p>У цьому квізі ще немає запитань.</p>
          )}
        </>
      )}
    </main>
  );
}
