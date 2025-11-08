"use client";

import { useQuizstore } from "@/store/useQuizstore";
import { Card, CardContent, CardHeader } from "./ui/card";
import { Button } from "./ui/button";
export const QuizScore = () => {
  const { questions, userAnswers, calculateScore, restartQuiz } = useQuizstore();

  const score = calculateScore();

  return (
    <Card className="p-4 w-full max-w-lg mx-auto">
      <CardHeader>
        <h3 className="text-xl font-bold">Quiz Completed!</h3>
      </CardHeader>
      <CardContent>
        <p className="text-lg mb-4">
          You scored <span className="font-semibold">{score}</span> out of {questions.length}
        </p>

        <div className="space-y-2">
          {questions.map((q, i) => (
            <div key={i} className="p-2 border rounded">
              <p className="font-medium">{q.question}</p>
              <p>
                Your answer:
                <span className={userAnswers[i] === q.answer ? "text-green-600" : "text-red-600"}>
                  {userAnswers[i] || "Not answered"}
                </span>
              </p>
              {userAnswers[i] !== q.answer && (
                <p className="text-green-600">Correct answer: {q.answer}</p>
              )}
            </div>
          ))}
        </div>

        <Button
          className="mt-4 bg-blue-500 text-white hover:bg-blue-600"
          onClick={restartQuiz} // call store action
        >
          Restart Quiz
        </Button>
      </CardContent>
    </Card>
  );
};
