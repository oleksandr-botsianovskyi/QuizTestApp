"use client";

import { createQuiz } from "@/lib/quizzes";
import {
  createQuestionDefaults,
  isQuestionType,
  quizSchema,
  toCreateQuizPayload,
  type QuizFormValues,
} from "@/lib/quiz-form-schema";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Controller, useFieldArray, useForm, useWatch } from "react-hook-form";

export default function CreateQuizPage() {
  const router = useRouter();

  const {
    control,
    setValue,
    setError,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<QuizFormValues>({
    resolver: zodResolver(quizSchema),
    mode: "onChange",
    defaultValues: {
      title: "",
      questions: [createQuestionDefaults()],
    },
  });

  const {
    fields: questionFields,
    append,
    remove,
  } = useFieldArray({
    control,
    name: "questions",
  });

  const questions = useWatch({ control, name: "questions" }) ?? [];

  async function onSubmit(values: QuizFormValues) {
    try {
      await createQuiz(toCreateQuizPayload(values));
      router.push("/quizzes");
    } catch (error) {
      console.error("Failed to create quiz:", error);
      setError("root.server", {
        type: "server",
        message: "Could not create the quiz. Please try again.",
      });
    }
  }

  return (
    <main className="mx-auto min-h-screen w-full max-w-4xl px-5 py-10 sm:px-8 sm:py-14">
      <Link
        href="/quizzes"
        className="inline-flex items-center gap-2 text-sm font-semibold text-slate-500 transition hover:text-violet-700"
      >
        <span aria-hidden="true">←</span>
        Back to quizzes
      </Link>

      <header className="mb-8 mt-7">
        <p className="inline-flex items-center gap-2 rounded-full border border-violet-200 bg-white/80 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-violet-700 shadow-sm">
          <span className="h-1.5 w-1.5 rounded-full bg-violet-500" />
          Quiz builder
        </p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
          Create a quiz
        </h1>
        <p className="mt-3 max-w-2xl text-base leading-7 text-slate-600">
          Write your questions, choose an answer format, and mark the correct
          answers.
        </p>
      </header>

      <form noValidate className="space-y-6" onSubmit={handleSubmit(onSubmit)}>
        <Controller
          control={control}
          name="title"
          render={({ field }) => (
            <label
              htmlFor="quiz-title"
              className="block space-y-2 rounded-2xl border border-slate-200/80 bg-white p-5 text-sm font-semibold text-slate-700 shadow-sm sm:p-6"
            >
              <span>Quiz title</span>
              <input
                id="quiz-title"
                value={field.value ?? ""}
                onChange={field.onChange}
                onBlur={field.onBlur}
                name={field.name}
                ref={field.ref}
                placeholder="e.g. Introduction to biology"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-normal text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-violet-400 focus:bg-white focus:ring-4 focus:ring-violet-100"
                maxLength={256}
              />
            </label>
          )}
        />
        {errors.title?.message && (
          <p
            role="alert"
            className="-mt-4 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700"
          >
            {errors.title.message}
          </p>
        )}

        {questionFields.map((field, questionIndex) => {
          const question = questions[questionIndex];
          const type = question?.type ?? "INPUT";
          const questionError = errors.questions?.[questionIndex];

          return (
            <section
              key={field.id}
              className="space-y-5 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-6"
            >
              <header className="flex items-center justify-between gap-4 border-b border-slate-100 pb-4">
                <div className="flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-violet-100 text-sm font-bold text-violet-700">
                    {String(questionIndex + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h2 className="font-semibold tracking-tight text-slate-900">
                      Question {questionIndex + 1}
                    </h2>
                    <p className="mt-0.5 text-xs text-slate-500">
                      Configure prompt and answer type
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  disabled={questionFields.length === 1 || isSubmitting}
                  className="rounded-lg px-3 py-2 text-sm font-medium text-slate-500 transition hover:bg-rose-50 hover:text-rose-700 disabled:cursor-not-allowed disabled:opacity-40"
                  onClick={() => remove(questionIndex)}
                >
                  Remove question
                </button>
              </header>

              <Controller
                control={control}
                name={`questions.${questionIndex}.text`}
                render={({ field }) => (
                  <label
                    htmlFor={`question-${questionIndex}`}
                    className="block space-y-2 text-sm font-semibold text-slate-700"
                  >
                    <span>Question text</span>
                    <textarea
                      id={`question-${questionIndex}`}
                      value={field.value ?? ""}
                      onChange={field.onChange}
                      onBlur={field.onBlur}
                      name={field.name}
                      ref={field.ref}
                      placeholder="Write a clear, concise question..."
                      rows={3}
                      maxLength={1024}
                      className="w-full resize-y rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-normal leading-6 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-violet-400 focus:bg-white focus:ring-4 focus:ring-violet-100"
                    />
                  </label>
                )}
              />
              {questionError?.text?.message && (
                <p
                  role="alert"
                  className="-mt-3 text-sm font-medium text-rose-700"
                >
                  {questionError.text.message}
                </p>
              )}
              <label className="block space-y-2 text-sm font-semibold text-slate-700">
                <span>Answer format</span>
                <Controller
                  control={control}
                  name={`questions.${questionIndex}.type`}
                  render={({ field: typeField }) => (
                    <select
                      {...typeField}
                      className="block w-full max-w-xs rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium text-slate-800 outline-none transition focus:border-violet-400 focus:bg-white focus:ring-4 focus:ring-violet-100"
                      disabled={isSubmitting}
                      onChange={(event) => {
                        const nextType = event.target.value;

                        if (!isQuestionType(nextType)) {
                          setError(`questions.${questionIndex}.type`, {
                            type: "validate",
                            message: "Select a valid question type.",
                          });
                          return;
                        }

                        typeField.onChange(nextType);
                        setValue(
                          `questions.${questionIndex}.options`,
                          createQuestionDefaults(nextType).options,
                          { shouldDirty: true, shouldValidate: true },
                        );
                      }}
                    >
                      <option value="BOOLEAN">Boolean</option>
                      <option value="INPUT">Input</option>
                      <option value="CHECKBOX">Checkbox</option>
                    </select>
                  )}
                />
              </label>
              {questionError?.type?.message && (
                <p role="alert" className="text-sm font-medium text-rose-700">
                  {questionError.type.message}
                </p>
              )}

              {type === "BOOLEAN" && (
                <Controller
                  control={control}
                  name={`questions.${questionIndex}.options`}
                  render={({ field: optionsField }) => {
                    const booleanOptions = optionsField.value ?? [];

                    return (
                      <fieldset className="space-y-3 rounded-xl border border-slate-200 bg-slate-50/80 p-4">
                        <legend className="px-1 text-sm font-semibold text-slate-700">
                          Select the correct answer
                        </legend>
                        {booleanOptions.map((option, optionIndex) => (
                          <label
                            key={option.text}
                            className="flex cursor-pointer items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-700 transition hover:border-violet-200 hover:bg-violet-50/50"
                          >
                            <input
                              type="radio"
                              name={`correct-answer-${field.id}`}
                              value={option.text}
                              checked={option.isCorrect}
                              disabled={isSubmitting}
                              onChange={() =>
                                optionsField.onChange(
                                  booleanOptions.map((current, index) => ({
                                    ...current,
                                    isCorrect: index === optionIndex,
                                  })),
                                )
                              }
                              className="h-4 w-4 accent-violet-600"
                            />
                            {option.text}
                          </label>
                        ))}
                        {questionError?.options?.message && (
                          <p role="alert" className="text-sm text-rose-700">
                            {questionError.options.message}
                          </p>
                        )}
                      </fieldset>
                    );
                  }}
                />
              )}

              {type === "INPUT" && (
                <div className="flex items-start gap-3 rounded-xl border border-sky-100 bg-sky-50/70 px-4 py-3 text-sm leading-6 text-sky-900">
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-sky-100 text-xs font-bold text-sky-700">
                    i
                  </span>
                  <p>
                    Respondents will enter a short text answer. No answer key is
                    stored for Input questions yet.
                  </p>
                </div>
              )}

              {type === "CHECKBOX" && (
                <Controller
                  control={control}
                  name={`questions.${questionIndex}.options`}
                  render={({ field: optionsField }) => {
                    const checkboxOptions = optionsField.value ?? [];

                    return (
                      <fieldset className="space-y-3 rounded-xl border border-slate-200 bg-slate-50/80 p-4">
                        <legend className="px-1 text-sm font-semibold text-slate-700">
                          Add options and select all correct answers
                        </legend>

                        {checkboxOptions.map((option, optionIndex) => (
                          <div
                            key={`${field.id}-option-${optionIndex}`}
                            className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-3 sm:flex-row sm:items-center"
                          >
                            <label className="inline-flex shrink-0 cursor-pointer items-center gap-2 text-sm font-medium text-slate-600">
                              <input
                                type="checkbox"
                                checked={option.isCorrect}
                                disabled={isSubmitting}
                                onChange={(event) =>
                                  optionsField.onChange(
                                    checkboxOptions.map((current, index) => ({
                                      ...current,
                                      isCorrect:
                                        index === optionIndex
                                          ? event.target.checked
                                          : current.isCorrect,
                                    })),
                                  )
                                }
                                className="h-4 w-4 accent-violet-600"
                              />
                              <span>Correct answer</span>
                            </label>

                            <label className="min-w-0 flex-1 space-y-1">
                              <span className="sr-only">
                                Option {optionIndex + 1}
                              </span>
                              <input
                                type="text"
                                value={option.text ?? ""}
                                maxLength={256}
                                placeholder={`Option ${optionIndex + 1}`}
                                disabled={isSubmitting}
                                className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-violet-400 focus:bg-white focus:ring-4 focus:ring-violet-100"
                                onChange={(event) =>
                                  optionsField.onChange(
                                    checkboxOptions.map((current, index) => ({
                                      ...current,
                                      text:
                                        index === optionIndex
                                          ? event.target.value
                                          : current.text,
                                    })),
                                  )
                                }
                              />
                            </label>

                            <button
                              type="button"
                              className="self-start rounded-lg px-3 py-2 text-sm font-medium text-slate-500 transition hover:bg-rose-50 hover:text-rose-700 disabled:cursor-not-allowed disabled:opacity-40 sm:self-auto"
                              disabled={
                                checkboxOptions.length <= 2 || isSubmitting
                              }
                              onClick={() =>
                                optionsField.onChange(
                                  checkboxOptions.filter(
                                    (_, index) => index !== optionIndex,
                                  ),
                                )
                              }
                            >
                              Remove option
                            </button>
                          </div>
                        ))}

                        {questionError?.options?.message && (
                          <p role="alert" className="text-sm text-rose-700">
                            {questionError.options.message}
                          </p>
                        )}

                        <button
                          type="button"
                          className="inline-flex items-center gap-2 self-start rounded-lg px-2 py-2 text-sm font-semibold text-violet-700 transition hover:bg-violet-50"
                          disabled={isSubmitting}
                          onClick={() =>
                            optionsField.onChange([
                              ...checkboxOptions,
                              { text: "", isCorrect: false },
                            ])
                          }
                        >
                          <span
                            aria-hidden="true"
                            className="text-lg leading-none"
                          >
                            +
                          </span>
                          Add option
                        </button>
                      </fieldset>
                    );
                  }}
                />
              )}
            </section>
          );
        })}

        {errors.questions?.message && (
          <p
            role="alert"
            className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700"
          >
            {errors.questions.message}
          </p>
        )}

        {errors.root?.server?.message && (
          <p
            role="alert"
            className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700"
          >
            {errors.root.server.message}
          </p>
        )}

        <footer className="flex flex-col-reverse gap-3 border-t border-slate-200 pt-5 sm:flex-row sm:items-center sm:justify-between">
          <button
            type="button"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-violet-200 hover:bg-violet-50 hover:text-violet-700 disabled:cursor-not-allowed disabled:opacity-50"
            disabled={isSubmitting}
            onClick={() => append(createQuestionDefaults())}
          >
            <span aria-hidden="true" className="text-lg leading-none">
              +
            </span>
            Add question
          </button>

          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-violet-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-600/20 transition hover:-translate-y-0.5 hover:bg-violet-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-600 disabled:cursor-wait disabled:opacity-60"
            disabled={isSubmitting}
          >
            {isSubmitting && (
              <span className="h-4 w-4 animate-spin rounded-full border-2 border-violet-300 border-t-white" />
            )}
            {isSubmitting ? "Creating quiz..." : "Create quiz"}
          </button>
        </footer>
      </form>
    </main>
  );
}
