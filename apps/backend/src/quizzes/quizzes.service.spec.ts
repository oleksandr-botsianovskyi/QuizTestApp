import { Test, TestingModule } from '@nestjs/testing';
import { BadRequestException } from '@nestjs/common';
import { QuestionType } from '../../generated/prisma/client.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { QuizzesService } from './quizzes.service.js';

describe('QuizzesService', () => {
  let service: QuizzesService;
  let createQuiz: ReturnType<typeof vi.fn>;

  beforeEach(async () => {
    createQuiz = vi.fn();
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        QuizzesService,
        {
          provide: PrismaService,
          useValue: { quiz: { create: createQuiz } },
        },
      ],
    }).compile();

    service = module.get<QuizzesService>(QuizzesService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('rejects INPUT questions that contain options', async () => {
    await expect(
      service.create({
        title: 'A sample quiz',
        questions: [
          {
            text: 'An input question',
            type: QuestionType.INPUT,
            options: [{ text: 'Option', isCorrect: true }],
          },
        ],
      }),
    ).rejects.toThrow(BadRequestException);

    expect(createQuiz).not.toHaveBeenCalled();
  });

  it('requires exactly one correct True/False option for BOOLEAN questions', async () => {
    await expect(
      service.create({
        title: 'A sample quiz',
        questions: [
          {
            text: 'A boolean question',
            type: QuestionType.BOOLEAN,
            options: [
              { text: 'True', isCorrect: true },
              { text: 'False', isCorrect: true },
            ],
          },
        ],
      }),
    ).rejects.toThrow(BadRequestException);

    expect(createQuiz).not.toHaveBeenCalled();
  });

  it('requires at least two options and one correct answer for CHECKBOX questions', async () => {
    await expect(
      service.create({
        title: 'A sample quiz',
        questions: [
          {
            text: 'A checkbox question',
            type: QuestionType.CHECKBOX,
            options: [{ text: 'Option', isCorrect: false }],
          },
        ],
      }),
    ).rejects.toThrow(BadRequestException);

    expect(createQuiz).not.toHaveBeenCalled();
  });

  it('creates a quiz with questions and options in their given order', async () => {
    const quiz = {
      title: 'A sample quiz',
      questions: [
        {
          text: 'A boolean question',
          type: QuestionType.BOOLEAN,
          options: [
            { text: ' true ', isCorrect: true },
            { text: 'False', isCorrect: false },
          ],
        },
      ],
    };
    createQuiz.mockResolvedValue(quiz);

    await expect(
      service.create({
        title: quiz.title,
        questions: quiz.questions,
      }),
    ).resolves.toBe(quiz);

    expect(createQuiz).toHaveBeenCalledWith(
      expect.objectContaining({
        data: {
          title: quiz.title,
          questions: {
            create: [
              {
                text: 'A boolean question',
                type: QuestionType.BOOLEAN,
                order: 0,
                options: {
                  create: [
                    { text: ' true ', isCorrect: true, order: 0 },
                    { text: 'False', isCorrect: false, order: 1 },
                  ],
                },
              },
            ],
          },
        },
      }),
    );
  });
});
