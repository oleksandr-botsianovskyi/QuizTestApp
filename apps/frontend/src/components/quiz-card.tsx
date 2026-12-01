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
    <article className="group flex h-full flex-col rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-violet-200 hover:shadow-xl hover:shadow-slate-900/5">
      <header className="flex items-start justify-between gap-4">
        <div className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-violet-500 to-indigo-600 text-lg font-bold text-white shadow-md shadow-violet-500/20">
          Q
        </div>
        <DeleteQuizButton quizId={quiz.id} onDeleted={onDeleted} />
      </header>

      <div className="mt-5 flex-1">
        <Link
          href={`/quizzes/${quiz.id}`}
          className="text-lg font-semibold tracking-tight text-slate-900 transition group-hover:text-violet-700"
        >
          {quiz.title}
        </Link>
        <p className="mt-2 text-sm text-slate-500">
          {questionCount} {questionCount === 1 ? "question" : "questions"}
        </p>
      </div>

      <Link
        href={`/quizzes/${quiz.id}`}
        className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 text-sm font-semibold text-violet-700"
      >
        View quiz
        <span
          aria-hidden="true"
          className="transition-transform group-hover:translate-x-1"
        >
          →
        </span>
      </Link>
    </article>
  );
}
