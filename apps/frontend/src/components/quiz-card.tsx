import { DeleteQuizButton } from "@/components/delete-quiz-button";
import type { Quiz } from "@/lib/quizzes";
import Link from "next/link";

interface QuizCardProps {
  quiz: Quiz;
  onDeleted: (id: string) => void;
}

export function QuizCard({ quiz, onDeleted }: QuizCardProps) {
  const questionCount = quiz._count?.questions ?? quiz.questions?.length ?? 0;

  return (
    <article className="flex items-center justify-between gap-4 rounded-lg border border-gray-200 px-4 py-3">
      <div>
        <Link
          href={`/quizzes/${quiz.id}`}
          className="font-medium hover:underline"
        >
          {quiz.title}
        </Link>
        <p className="mt-1 text-sm text-gray-600">
          Questions: {questionCount}
        </p>
      </div>
      <DeleteQuizButton quizId={quiz.id} onDeleted={onDeleted} />
    </article>
  );
}
