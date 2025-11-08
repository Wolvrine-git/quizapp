"use client";

import { useQuizstore } from "@/store/useQuizstore";
import { Card, CardContent, CardHeader } from "./ui/card";

const QuizBox = () => {
  const { questions, questionIndex, userAnswers, getuserAnswer } = useQuizstore();

  return (
    <Card className="p-4 w-full max-w-lg mx-auto">
      <CardHeader>
        <h3 className="text-lg font-semibold">{questions[questionIndex].question}</h3>
      </CardHeader>
      <CardContent>
        {questions[questionIndex].options.map((option, i) => (
          <div
            key={i}
            onClick={() => getuserAnswer(option)}
            className={`p-3 my-2 border rounded cursor-pointer transition-colors
              ${userAnswers[questionIndex] === option ? "bg-blue-100 border-blue-400" : "bg-white hover:bg-gray-100"}`}
          >
            {i + 1}. {option}
          </div>
        ))}
      </CardContent>
    </Card>
  );
};

export default QuizBox;
