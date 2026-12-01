import { Module } from '@nestjs/common';
import { QuizService } from './quiz.service.js';
import { QuizController } from './quiz.controller.js';

@Module({
  controllers: [QuizController],
  providers: [QuizService],
})
export class QuizModule {}
