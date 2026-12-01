import Link from "next/link";

export default function CreateQuizPage() {
  return (
    <main className="mx-auto w-full max-w-3xl px-6 py-12">
      <Link href="/quizzes" className="text-blue-700 hover:underline">
        Back to quizzes
      </Link>
      <h1 className="my-6 text-3xl font-semibold">Quiz Builder</h1>
      <p>The quiz creation form will go here.</p>
    </main>
  );
}
