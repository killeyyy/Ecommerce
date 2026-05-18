import topics from "@/data/topics.json";
import planner from "@/data/planner.json";
import mockTests from "@/data/mock-tests.json";

export type Topic = (typeof topics)[number];
export type PlannerDay = (typeof planner)[number];
export type MockTest = (typeof mockTests)[number];

export const allTopics = topics as Topic[];
export const dailyPlan = planner as PlannerDay[];
export const allMockTests = mockTests as MockTest[];

export function daysUntilExam(today = new Date()) {
  const exam = new Date("2026-05-25T09:00:00+05:00");
  const diff = exam.getTime() - today.getTime();
  return Math.max(0, Math.ceil(diff / 86400000));
}

export function todayPlan(today = new Date()) {
  const iso = today.toISOString().slice(0, 10);
  return dailyPlan.find((day) => day.date === iso) ?? dailyPlan[0];
}

export function normalize(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]/g, "");
}

export function answerLooksClose(userAnswer: string, expected: string) {
  const user = normalize(userAnswer);
  const right = normalize(expected);
  return user.length > 0 && (user.includes(right) || right.includes(user));
}
