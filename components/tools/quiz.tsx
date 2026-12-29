"use client";
import { useState } from "react";
import { getJson, UserError } from "@/lib/api";
import { useLookup } from "@/lib/use-lookup";
import { Choices, Status } from "../ui";

type Raw = { response_code: number; results: { question: string; correct_answer: string; incorrect_answers: string[] }[] };
type Question = { text: string; right: string; options: string[] };
type Level = "easy" | "medium" | "hard";
const topics: [string, string][] = [["9", "General knowledge"], ["17", "Science aur prakriti"], ["18", "Computer"], ["21", "Khel"], ["22", "Geography"],
  ["23", "Itihaas"], ["11", "Filmein"], ["12", "Sangeet"], ["27", "Jaanwar"], ["20", "Mythology"]];

function shuffle<T>(list: T[]) {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

async function load(q: string, signal: AbortSignal): Promise<Question[]> {
  const [topic, level] = q.split("|");
  const ask = () => getJson<Raw>(`https://opentdb.com/api.php?amount=10&category=${topic}&difficulty=${level}&type=multiple&encode=url3986`, signal);
  let r = await ask().catch(() => null);
  if (!r || r.response_code === 5) {
    // One request is allowed every five seconds.
    await new Promise((ok) => setTimeout(ok, 5500));
    signal.throwIfAborted();
    r = await ask();
  }
  if (!r.results.length) throw new UserError("Is vishay mein is level ke 10 sawaal nahi hain. Doosra level ya vishay chuniye.");
  return r.results.map((x) => {
    const right = decodeURIComponent(x.correct_answer);
    return { text: decodeURIComponent(x.question), right, options: shuffle([right, ...x.incorrect_answers.map(decodeURIComponent)]) };
  });
}

export function QuizTool() {
  const [topic, setTopic] = useState("9");
  const [level, setLevel] = useState<Level>("easy");
  const [round, setRound] = useState("");
  const { data, error, loading, retry } = useLookup(load, round);
  const start = () => setRound(`${topic}|${level}|${Date.now()}`);
  if (data) return <Play key={round} questions={data} again={start} change={() => setRound("")} />;
  return (
    <>
      <div className="fields"><label>Vishay<select value={topic} onChange={(e) => setTopic(e.target.value)}>
        {topics.map(([id, name]) => <option key={id} value={id}>{name}</option>)}
      </select></label></div>
      <Choices<Level> label="Level" value={level} onChange={setLevel} options={[["easy", "Aasaan"], ["medium", "Theek-thaak"], ["hard", "Mushkil"]]} />
      {!loading && !error && <button className="btn" type="button" onClick={start}>Quiz shuru kijiye</button>}
      <Status loading={loading} error={error} retry={error ? start : retry} what="Sawaal la rahe hain" />
    </>
  );
}

/** Keyboard users go straight to the next button; the page moves only if it is out of view. */
function focusNext(el: HTMLButtonElement | null) {
  el?.focus({ preventScroll: true });
  el?.scrollIntoView({ block: "nearest" });
}

function Play({ questions, again, change }: { questions: Question[]; again: () => void; change: () => void }) {
  const [at, setAt] = useState(0);
  const [picks, setPicks] = useState<string[]>([]);
  const score = picks.filter((p, i) => p === questions[i].right).length;
  if (at === questions.length)
    return (
      <section className="result" aria-live="polite">
        <p className="big">{score} / {questions.length}</p>
        <p className="headline">{score >= 8 ? "Bahut badhiya!" : score >= 5 ? "Achha khela!" : "Ek baar aur khel kar dekhiye."}</p>
        <p className="row"><button className="btn" type="button" onClick={again}>Naye 10 sawaal</button><button className="btn quiet" type="button" onClick={change}>Vishay badliye</button></p>
        <h2>Aapke jawab</h2>
        <ol className="senses">
          {questions.map((q, i) => <li key={q.text}>{q.text} <b>{q.right}</b>{picks[i] !== q.right && <span className="hint">Aapne chuna: {picks[i]}</span>}</li>)}
        </ol>
      </section>
    );
  const q = questions[at];
  const pick = picks[at];
  return (
    <section className="quiz" key={at}>
      <p className="hint">Sawaal {at + 1} / {questions.length}, score {score}</p>
      <progress max={questions.length} value={at + (pick ? 1 : 0)} aria-label="Kitne sawaal ho gaye" />
      <p className="headline" lang="en">{q.text}</p>
      <ul className="answers" lang="en">
        {q.options.map((o) => (
          <li key={o}><button type="button" aria-disabled={Boolean(pick)} className={!pick ? undefined : o === q.right ? "right" : o === pick ? "wrong" : "rest"}
            onClick={() => pick || setPicks([...picks, o])}>{o}</button></li>
        ))}
      </ul>
      <p role="status" className="verdict">{pick && (pick === q.right ? "Sahi jawab!" : `Galat. Sahi jawab: ${q.right}`)}</p>
      {pick && <button className="btn" type="button" ref={focusNext} onClick={() => setAt(at + 1)}>{at + 1 === questions.length ? "Score dekhiye" : "Agla sawaal"}</button>}
    </section>
  );
}
