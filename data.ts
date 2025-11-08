import { Question } from "./store/useQuizstore";

export const quizData:Question[] = [
  {
    id: 1,
    question: "What is Zustand mainly used for in React?",
    options: [
      "Styling components",
      "Managing global state",
      "Handling API requests",
      "Rendering JSX faster",
    ],
    answer: "Managing global state",
  },
  {
    id: 2,
    question: "Which function is used to create a Zustand store?",
    options: ["createStore()", "useState()", "create()", "makeStore()"],
    answer: "create()",
  },
  {
    id: 3,
    question: "Supabase is built on top of which database system?",
    options: ["MySQL", "MongoDB", "PostgreSQL", "SQLite"],
    answer: "PostgreSQL",
  },
  {
    id: 4,
    question: "What can you store in Supabase Storage?",
    options: [
      "Only JSON data",
      "Images, videos, or any file",
      "Only text files",
      "Database queries",
    ],
    answer: "Images, videos, or any file",
  },
  {
    id: 5,
    question: "Which feature of Supabase lets you get live updates when data changes?",
    options: ["Edge Functions", "REST API", "Realtime", "Webhooks"],
    answer: "Realtime",
  },
];
