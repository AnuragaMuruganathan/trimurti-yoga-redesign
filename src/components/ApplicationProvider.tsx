"use client";

import { createContext, type ReactNode, useCallback, useContext, useMemo, useState } from "react";
import { courseOptions, monthOptions, nextSession, schedules } from "@/data/training";

type ApplicationContextValue = {
  selectedCourse: string;
  selectedMonth: string;
  chooseTraining: (course: string, month?: string) => void;
  setSelectedMonth: (month: string) => void;
};

const ApplicationContext = createContext<ApplicationContextValue | null>(null);

export function useApplication() {
  const context = useContext(ApplicationContext);
  if (!context) throw new Error("useApplication must be used inside ApplicationProvider");
  return context;
}

export default function ApplicationProvider({ children }: { children: ReactNode }) {
  const [selectedCourse, setSelectedCourse] = useState(courseOptions[1]);
  const [selectedMonth, setSelectedMonth] = useState(nextSession.fullDate);

  const chooseTraining = useCallback((course: string, month?: string) => {
    setSelectedCourse(course);
    const defaultMonth = course === courseOptions[0]
      ? monthOptions[monthOptions.length - 1]
      : course === courseOptions[2]
        ? schedules["300"][0].fullDate
        : nextSession.fullDate;
    setSelectedMonth(month || defaultMonth);
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.getElementById("apply")?.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
  }, []);

  const value = useMemo(() => ({ selectedCourse, selectedMonth, chooseTraining, setSelectedMonth }), [selectedCourse, selectedMonth, chooseTraining]);
  return <ApplicationContext.Provider value={value}>{children}</ApplicationContext.Provider>;
}
