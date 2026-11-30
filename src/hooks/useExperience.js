import { useEffect, useState } from 'react';

const daysInMonth = (year, month) => new Date(year, month, 0).getDate(); // month: 1-12

/** Calendar-accurate difference between a start date and `now`. */
export function calculateExperience(start, now = new Date()) {
  let years = now.getFullYear() - start.year;
  let months = now.getMonth() + 1 - start.month;
  let days = now.getDate() - start.day;

  if (days < 0) {
    months -= 1;
    const prevMonth = now.getMonth() === 0 ? 12 : now.getMonth();
    const prevYear = now.getMonth() === 0 ? now.getFullYear() - 1 : now.getFullYear();
    days += daysInMonth(prevYear, prevMonth);
  }
  if (months < 0) {
    years -= 1;
    months += 12;
  }
  return { years: Math.max(0, years), months: Math.max(0, months), days: Math.max(0, days) };
}

/** Recomputes at midnight so a long-open tab stays correct. */
export default function useExperience(start) {
  const [value, setValue] = useState(() => calculateExperience(start));

  useEffect(() => {
    let timer;
    const schedule = () => {
      const now = new Date();
      const next = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1, 0, 0, 5);
      timer = setTimeout(() => {
        setValue(calculateExperience(start));
        schedule();
      }, next - now);
    };
    setValue(calculateExperience(start));
    schedule();
    return () => clearTimeout(timer);
  }, [start]);

  return value;
}
