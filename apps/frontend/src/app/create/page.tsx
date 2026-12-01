import Link from "next/link";

export default function CreateQuizPage() {
  return (
    <main className="mx-auto w-full max-w-3xl px-6 py-12">
      <Link href="/quizzes" className="text-blue-700 hover:underline">
        Назад до квізів
      </Link>
      <h1 className="my-6 text-3xl font-semibold">Конструктор квізів</h1>
      <p>Форма створення квізу буде тут.</p>
    </main>
  );
}
