import { quizData } from "@/data";
import { create } from "zustand";

export interface Question {
  id: number;
  question: string;
  options: string[];
  answer: string; 
}

interface AllQuestions {
  questions: Question[];
  questionIndex: number;
  showScore: boolean;
}

interface QuizActions {
  gotoPrev: () => void;
  gotoNext: () => void;
  getuserAnswer: (value: string) => void;
  calculateScore: () => number;
  restartQuiz:()=>void;
}

interface UserAnswerList {
  userAnswers: string[];
}

export const useQuizstore = create<AllQuestions & QuizActions & UserAnswerList>((set, get) => ({
  questions: quizData,
  questionIndex: 0,
  showScore: false,
  userAnswers: [],

  gotoNext() {
    const { questionIndex, questions } = get();
    if (questionIndex < questions.length - 1) {
      set({ questionIndex: questionIndex + 1 });
    } else {
      set({ showScore: true }); 
    }
  },

  gotoPrev() {
    const { questionIndex } = get();
    if (questionIndex > 0) set({ questionIndex: questionIndex - 1 });
  },

  getuserAnswer(value: string) {
    const { questionIndex, userAnswers } = get();
    const updatedAnswers = [...userAnswers];
    updatedAnswers[questionIndex] = value;
    set({ userAnswers: updatedAnswers });
  },

  calculateScore() {
    const { questions, userAnswers } = get();
    let score = 0;
    questions.forEach((q, i) => {
      if (userAnswers[i] === q.answer) score++;
    });
    return score;
  },
    restartQuiz() {
    set({ questionIndex: 0, userAnswers: [], showScore: false });
  },
}));
