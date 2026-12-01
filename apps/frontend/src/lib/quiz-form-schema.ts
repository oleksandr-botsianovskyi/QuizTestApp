import { z } from "zod";
import type {
  CreateQuizOption,
  CreateQuizPayload,
  QuestionType,
} from "@/lib/quizzes";

export const questionTypes = [
  "BOOLEAN",
  "INPUT",
  "CHECKBOX",
] as const satisfies readonly QuestionType[];

export function isQuestionType(value: string): value is QuestionType {
  return questionTypes.some((type) => type === value);
}

const optionSchema = z.object({
  text: z
    .string()
    .max(256, "Option must be 256 characters or fewer.")
    .refine((text) => text.trim().length > 0, "Option text is required."),
  isCorrect: z.boolean(),
});

const questionSchema = z
  .object({
    text: z
      .string()
      .max(1024, "Question must be 1,024 characters or fewer.")
      .refine(
        (text) => text.trim().length >= 5,
        "Question must be at least 5 characters.",
      ),
    type: z.enum(questionTypes),
    options: z.array(optionSchema).optional(),
  })
  .superRefine((question, context) => {
    const options = question.options ?? [];

    if (question.type === "INPUT") {
      if (options.length > 0) {
        context.addIssue({
          code: "custom",
          path: ["options"],
          message: "Input questions cannot have options.",
        });
      }
      return;
    }

    if (question.type === "BOOLEAN") {
      const values = options.map((option) => option.text.trim().toLowerCase());
      const correctCount = options.filter((option) => option.isCorrect).length;

      if (
        options.length !== 2 ||
        correctCount !== 1 ||
        !values.includes("true") ||
        !values.includes("false")
      ) {
        context.addIssue({
          code: "custom",
          path: ["options"],
          message:
            "Boolean questions need True and False options, with exactly one correct answer.",
        });
      }
      return;
    }

    if (options.length < 2) {
      context.addIssue({
        code: "custom",
        path: ["options"],
        message: "Checkbox questions need at least two options.",
      });
    }

    if (!options.some((option) => option.isCorrect)) {
      context.addIssue({
        code: "custom",
        path: ["options"],
        message: "Select at least one correct answer.",
      });
    }
  });

export const quizSchema = z.object({
  title: z
    .string()
    .max(256, "Title must be 256 characters or fewer.")
    .refine(
      (title) => title.trim().length >= 5,
      "Title must be at least 5 characters.",
    ),
  questions: z.array(questionSchema).min(1, "Add at least one question."),
});

export type QuizFormValues = z.infer<typeof quizSchema>;

function defaultOptions(type: QuestionType): CreateQuizOption[] {
  if (type === "BOOLEAN") {
    return [
      { text: "True", isCorrect: true },
      { text: "False", isCorrect: false },
    ];
  }

  if (type === "CHECKBOX") {
    return [
      { text: "", isCorrect: false },
      { text: "", isCorrect: false },
    ];
  }

  return [];
}

export function createQuestionDefaults(
  type: QuestionType = "INPUT",
): QuizFormValues["questions"][number] {
  return {
    text: "",
    type,
    options: defaultOptions(type),
  };
}

export function toCreateQuizPayload(values: QuizFormValues): CreateQuizPayload {
  return {
    title: values.title.trim(),
    questions: values.questions.map((question) => ({
      text: question.text.trim(),
      type: question.type,
      ...(question.type === "INPUT"
        ? {}
        : {
            options: (question.options ?? []).map((option) => ({
              text: option.text.trim(),
              isCorrect: option.isCorrect,
            })),
          }),
    })),
  };
}
