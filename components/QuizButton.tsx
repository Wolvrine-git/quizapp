"use client";

import { useQuizstore } from "@/store/useQuizstore";
import { Button } from "./ui/button";

const QuizButton = ({ type }: { type: "Next" | "Prev" }) => {
  const { gotoNext, gotoPrev, questionIndex, userAnswers } = useQuizstore();

  const isNextDisabled = type === "Next" && !userAnswers[questionIndex];

  return (
    <Button
      disabled={isNextDisabled}
      onClick={() => {
        type === "Next" ? gotoNext() : gotoPrev();
      }}
      className={`px-6 py-2 rounded ${isNextDisabled ? "bg-gray-300 cursor-not-allowed" : "bg-blue-500 text-white hover:bg-blue-600"}`}
    >
      {type}
    </Button>
  );
};

export default QuizButton;
