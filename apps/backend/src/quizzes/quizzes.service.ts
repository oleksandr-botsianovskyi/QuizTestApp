import { BadRequestException, Injectable } from '@nestjs/common';
import { QuestionType } from '../../generated/prisma/client.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateQuizDto } from './dto/create-quiz.dto.js';
import { CreateQuestionDto } from './dto/create-question.dto.js';
import { CreateOptionDto } from './dto/create-option.dto.js';

@Injectable()
export class QuizzesService {
  constructor(private readonly prisma: PrismaService) {}

  async create(dto: CreateQuizDto) {
    this.validateQuestions(dto.questions);

    return this.prisma.quiz.create({
      data: {
        title: dto.title,
        questions: {
          create: dto.questions.map((question, index) =>
            this.toQuestionCreateInput(question, index),
          ),
        },
      },
      include: {
        questions: {
          orderBy: { order: 'asc' },
          include: {
            options: {
              orderBy: { order: 'asc' },
            },
          },
        },
      },
    });
  }

  private validateQuestions(questions: CreateQuestionDto[]) {
    questions.forEach((question, index) => {
      const questionNumber = index + 1;
      const options = question.options ?? [];

      switch (question.type) {
        case QuestionType.INPUT:
          this.validateInputQuestion(options, questionNumber);
          break;
        case QuestionType.BOOLEAN:
          this.validateBooleanQuestion(options, questionNumber);
          break;
        case QuestionType.CHECKBOX:
          this.validateCheckboxQuestion(options, questionNumber);
          break;
      }
    });
  }

  private validateInputQuestion(
    options: CreateOptionDto[],
    questionNumber: number,
  ) {
    if (options.length > 0) {
      throw new BadRequestException(
        `Question ${questionNumber}: INPUT questions cannot have options`,
      );
    }
  }

  private validateBooleanQuestion(
    options: CreateOptionDto[],
    questionNumber: number,
  ) {
    const values = options.map((option) => option.text.trim().toLowerCase());
    const correctCount = options.filter((option) => option.isCorrect).length;
    const hasTrueAndFalse = values.includes('true') && values.includes('false');

    if (options.length !== 2 || correctCount !== 1 || !hasTrueAndFalse) {
      throw new BadRequestException(
        `Question ${questionNumber}: BOOLEAN requires True and False options, with exactly one correct`,
      );
    }
  }

  private validateCheckboxQuestion(
    options: CreateOptionDto[],
    questionNumber: number,
  ) {
    const correctCount = options.filter((option) => option.isCorrect).length;

    if (options.length < 2 || correctCount < 1) {
      throw new BadRequestException(
        `Question ${questionNumber}: CHECKBOX requires at least two options and one correct answer`,
      );
    }
  }

  private toQuestionCreateInput(question: CreateQuestionDto, order: number) {
    return {
      text: question.text,
      type: question.type,
      order,
      options: {
        create: (question.options ?? []).map((option, index) => ({
          text: option.text,
          isCorrect: option.isCorrect,
          order: index,
        })),
      },
    };
  }

  findAll() {
    return this.prisma.quiz.findMany({
      include: {
        _count: {
          select: { questions: true },
        },
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  findOne(id: string) {
    return this.prisma.quiz.findUnique({
      where: { id },
      include: {
        questions: {
          orderBy: { order: 'asc' },
          include: {
            options: {
              orderBy: { order: 'asc' },
            },
          },
        },
      },
    });
  }

  remove(id: string) {
    return this.prisma.quiz.delete({
      where: { id },
    });
  }
}
