const fired = new Set<string>();

export function reachGoal(goal: string): void {
  if (fired.has(goal)) return;
  fired.add(goal);

  if (typeof window !== "undefined" && typeof (window as any).ym === "function") {
    (window as any).ym(METRIKA_ID, "reachGoal", goal);
  }

  if (process.env.NODE_ENV === "development") {
    console.log(`[Metrika] reachGoal: ${goal}`);
  }
}

const METRIKA_ID = "XXXXXX";

export const GOALS = {
  FORM_SUBMIT: "form_submit",
  FORM_START: "form_start",
  CTA_CLICK: "cta_click",
  PHONE_CLICK: "phone_click",
  SCROLL_25: "scroll_25",
  SCROLL_50: "scroll_50",
  SCROLL_75: "scroll_75",
  SCROLL_100: "scroll_100",
  TIME_30S: "time_30s",
  TIME_60S: "time_60s",
  QUIZ_START: "quiz_start",
  QUIZ_COMPLETE: "quiz_complete",
  CALCULATOR_USE: "calculator_use",
} as const;
