"use client";
import { useParam } from "@/lib/use-lookup";

const DAY = 86400_000;
const today = () => new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" });
export const move = (day: string, by: number) => new Date(Date.parse(day) + by * DAY).toISOString().slice(0, 10);
/** Dates such as 30 February do not exist, but some browsers read them as 1 March. */
const valid = (day: string) => /^(19[5-9]\d|20\d\d)-\d\d-\d\d$/.test(day) && !Number.isNaN(Date.parse(day)) && move(day, 0) === day;

/** The day in the address bar, or today in India. */
export function useDay() {
  const [din, setDin] = useParam("din");
  return [valid(din) ? din : today(), setDin] as const;
}

export function DayPicker({ day, onChange }: { day: string; onChange: (day: string) => void }) {
  return (
    <div className="fields">
      <label>Tareekh<input type="date" value={day} min="1950-01-01" max="2099-12-31" onChange={(e) => valid(e.target.value) && onChange(e.target.value)} /></label>
      <p className="acts">
        <button type="button" className="btn quiet" disabled={day === "1950-01-01"} onClick={() => onChange(move(day, -1))}>Pichhla din</button>
        <button type="button" className="btn quiet" disabled={day === "2099-12-31"} onClick={() => onChange(move(day, 1))}>Agla din</button>
      </p>
    </div>
  );
}
