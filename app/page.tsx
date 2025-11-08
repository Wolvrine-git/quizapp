"use client";

import QuizBox from "@/components/QuizBox";
import QuizButton from "@/components/QuizButton";
import {QuizScore} from "@/components/QuizScore";

import { useQuizstore } from "@/store/useQuizstore";

const Page = () => {
  const { showScore } = useQuizstore();

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
      {!showScore ? (
        <div className="w-full max-w-lg space-y-4">
          <QuizBox />
          <div className="flex justify-between">
            <QuizButton type="Prev" />
            <QuizButton type="Next" />
          </div>
        </div>
      ) : (
        <QuizScore />
      )}
    </div>
  );
};

export default Page;
