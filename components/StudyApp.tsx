"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { allMockTests, allTopics, answerLooksClose, dailyPlan, daysUntilExam, todayPlan } from "@/lib/study";

type Mode = "dashboard" | "roadmap" | "learn" | "practice" | "formulas" | "mistakes" | "mock" | "planner" | "resources";

type Mistake = {
  id: string;
  topic: string;
  type: string;
  correctMethod: string;
  repeatDate: string;
  confidence: string;
};

function useSavedState<T>(key: string, fallback: T) {
  const [value, setValue] = useState<T>(() => {
    if (typeof window === "undefined") return fallback;
    const saved = window.localStorage.getItem(key);
    return saved ? (JSON.parse(saved) as T) : fallback;
  });

  function save(next: T) {
    setValue(next);
    window.localStorage.setItem(key, JSON.stringify(next));
  }

  return [value, save] as const;
}

export function StudyApp({ mode }: { mode: Mode }) {
  const [topicState, setTopicState] = useSavedState<Record<string, string>>("bmla-topic-state", {});
  const [wrong, setWrong] = useSavedState<string[]>("bmla-wrong-questions", []);
  const [mistakes, setMistakes] = useSavedState<Mistake[]>("bmla-mistakes", []);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [selectedTopic, setSelectedTopic] = useState(allTopics[0].id);
  const [search, setSearch] = useState("");

  const activeTopic = allTopics.find((topic) => topic.id === selectedTopic) ?? allTopics[0];
  const weakTopics = allTopics.filter((topic) => (topicState[topic.id] ?? topic.status) === "weak");
  const doneCount = Object.values(topicState).filter((status) => status === "strong").length;
  const progress = Math.round((doneCount / allTopics.length) * 100);
  const plan = todayPlan();

  function markTopic(id: string, status: string) {
    setTopicState({ ...topicState, [id]: status });
  }

  function checkAnswer(id: string, expected: string) {
    const ok = answerLooksClose(answers[id] ?? "", expected);
    if (!ok && !wrong.includes(id)) setWrong([...wrong, id]);
    return ok;
  }

  if (mode === "dashboard") {
    return (
      <section className="stack">
        <div className="hero">
          <div>
            <h1>Study what matters first.</h1>
            <p>Your final is on 25 May 2026. Focus on weak and high-yield topics before anything else.</p>
            <div className="tagrow">
              <span className="tag bad">{weakTopics.length} weak topics</span>
              <span className="tag warn">8 hours today</span>
              <span className="tag good">{progress}% strong</span>
            </div>
            <Link className="btn" href="/learn">
              Study Now
            </Link>
          </div>
          <div className="panel">
            <p>Days left</p>
            <div className="stat">{daysUntilExam()}</div>
            <div className="meter">
              <span style={{ width: `${progress}%` }} />
            </div>
          </div>
        </div>
        <div className="grid two">
          <div className="panel">
            <h2>Today&apos;s Plan</h2>
            <p>{plan.focus}</p>
            <ol className="steps">
              {plan.blocks.map((block) => (
                <li key={block}>{block}</li>
              ))}
            </ol>
          </div>
          <div className="panel">
            <h2>Weak Topics</h2>
            <div className="list">
              {weakTopics.slice(0, 6).map((topic) => (
                <div className="row" key={topic.id}>
                  <strong>{topic.title}</strong>
                  <button className="ghost" onClick={() => markTopic(topic.id, "strong")}>
                    Mark Strong
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (mode === "roadmap") {
    return (
      <section className="stack">
        <h1>Topic Roadmap</h1>
        <div className="list">
          {allTopics.map((topic) => {
            const status = topicState[topic.id] ?? topic.status;
            return (
              <div className="row" key={topic.id}>
                <div>
                  <h3>{topic.title}</h3>
                  <div className="tagrow">
                    <span className={topic.highYield ? "tag warn" : "tag"}>{topic.highYield ? "High yield" : "Normal"}</span>
                    <span className={status === "weak" ? "tag bad" : "tag good"}>{status}</span>
                    <span className="tag">{topic.group}</span>
                  </div>
                </div>
                <div className="tagrow">
                  <button className="ghost" onClick={() => markTopic(topic.id, "weak")}>Weak</button>
                  <button className="btn" onClick={() => markTopic(topic.id, "strong")}>Strong</button>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    );
  }

  if (mode === "learn") {
    return (
      <section className="stack">
        <h1>Learn Mode</h1>
        <select className="input" value={selectedTopic} onChange={(event) => setSelectedTopic(event.target.value)}>
          {allTopics.map((topic) => (
            <option key={topic.id} value={topic.id}>{topic.title}</option>
          ))}
        </select>
        <TopicPanel topic={activeTopic} />
      </section>
    );
  }

  if (mode === "practice") {
    const questions = allTopics.filter((topic) => wrong.length === 0 || wrong.includes(topic.id));
    return (
      <section className="stack">
        <h1>Practice Mode</h1>
        <p>{wrong.length ? "Retrying questions you missed." : "Mixed practice from all important topics."}</p>
        {questions.map((topic) => {
          const checked = answers[`checked-${topic.id}`] === "yes";
          const ok = checked && answerLooksClose(answers[topic.id] ?? "", topic.practice.answer);
          return (
            <div className="panel" key={topic.id}>
              <h3>{topic.title}</h3>
              <p>{topic.practice.question}</p>
              <textarea className="answerbox" value={answers[topic.id] ?? ""} onChange={(event) => setAnswers({ ...answers, [topic.id]: event.target.value })} />
              <div className="tagrow">
                <button className="btn" onClick={() => {
                  checkAnswer(topic.id, topic.practice.answer);
                  setAnswers({ ...answers, [`checked-${topic.id}`]: "yes" });
                }}>Check</button>
                <span className="tag">Hint: {topic.practice.hint}</span>
              </div>
              {checked && <p>{ok ? "Correct enough. Move on." : `Correct answer: ${topic.practice.answer}`}</p>}
            </div>
          );
        })}
      </section>
    );
  }

  if (mode === "formulas") {
    const results = allTopics.filter((topic) => `${topic.title} ${topic.formula}`.toLowerCase().includes(search.toLowerCase()));
    return (
      <section className="stack">
        <h1>Formula Sheet</h1>
        <input className="input" placeholder="Search matrix, determinant, eigen, simplex..." value={search} onChange={(event) => setSearch(event.target.value)} />
        <div className="list">
          {results.map((topic) => (
            <div className="panel" key={topic.id}>
              <h3>{topic.title}</h3>
              <p>{topic.formula}</p>
            </div>
          ))}
        </div>
      </section>
    );
  }

  if (mode === "mistakes") {
    return <MistakeBook mistakes={mistakes} setMistakes={setMistakes} />;
  }

  if (mode === "mock") {
    return <MockTests />;
  }

  if (mode === "planner") {
    return (
      <section className="stack">
        <h1>8-Hour Study Planner</h1>
        {dailyPlan.map((day) => (
          <div className="panel" key={day.date}>
            <h3>{day.date}: {day.focus}</h3>
            <ol className="steps">
              {day.blocks.map((block) => <li key={block}>{block}</li>)}
            </ol>
          </div>
        ))}
      </section>
    );
  }

  return (
    <section className="stack">
      <h1>Resources</h1>
      <div className="panel">
        <h3>Google Drive</h3>
        <p>Course notes, worksheets, assignments, and PDFs are linked here instead of copied into the repo.</p>
        <a className="btn" href="https://drive.google.com/drive/folders/1-HoMUfT_LC4mGTszanVECL9BLfjRI8xV?usp=sharing">Open Drive Folder</a>
      </div>
      <div className="panel">
        <h3>Local Files</h3>
        <p>Source notes are tracked in the `sources` folder. Generated study notes are tracked in `outputs`.</p>
      </div>
    </section>
  );
}

function TopicPanel({ topic }: { topic: (typeof allTopics)[number] }) {
  return (
    <div className="panel">
      <div className="tagrow">
        <span className="tag warn">{topic.highYield ? "High yield" : "Normal yield"}</span>
        <span className="tag bad">{topic.status}</span>
      </div>
      <h2>{topic.title}</h2>
      <h3>Concept in one line</h3>
      <p>{topic.concept}</p>
      <h3>Formula / Rule</h3>
      <p>{topic.formula}</p>
      <h3>Steps</h3>
      <ol className="steps">
        {topic.method.map((step) => <li key={step}>{step}</li>)}
      </ol>
      <h3>Solved Example</h3>
      <p>{topic.example}</p>
      <h3>Exam Trap</h3>
      <p>{topic.trap}</p>
      <h3>Practice</h3>
      <p>{topic.practice.question}</p>
    </div>
  );
}

function MistakeBook({ mistakes, setMistakes }: { mistakes: Mistake[]; setMistakes: (mistakes: Mistake[]) => void }) {
  const [draft, setDraft] = useState<Mistake>({ id: "", topic: allTopics[0].title, type: "", correctMethod: "", repeatDate: "", confidence: "2" });

  function addMistake() {
    if (!draft.type || !draft.correctMethod) return;
    setMistakes([{ ...draft, id: String(Date.now()) }, ...mistakes]);
    setDraft({ ...draft, type: "", correctMethod: "", repeatDate: "" });
  }

  return (
    <section className="stack">
      <h1>Mistake Book</h1>
      <div className="panel stack">
        <select className="input" value={draft.topic} onChange={(event) => setDraft({ ...draft, topic: event.target.value })}>
          {allTopics.map((topic) => <option key={topic.id}>{topic.title}</option>)}
        </select>
        <input className="input" placeholder="Mistake type, example: sign error" value={draft.type} onChange={(event) => setDraft({ ...draft, type: event.target.value })} />
        <textarea className="answerbox" placeholder="Correct method" value={draft.correctMethod} onChange={(event) => setDraft({ ...draft, correctMethod: event.target.value })} />
        <input className="input" type="date" value={draft.repeatDate} onChange={(event) => setDraft({ ...draft, repeatDate: event.target.value })} />
        <select className="input" value={draft.confidence} onChange={(event) => setDraft({ ...draft, confidence: event.target.value })}>
          <option value="1">Confidence 1 - very weak</option>
          <option value="2">Confidence 2 - shaky</option>
          <option value="3">Confidence 3 - okay</option>
          <option value="4">Confidence 4 - strong</option>
        </select>
        <button className="btn" onClick={addMistake}>Save Mistake</button>
      </div>
      {mistakes.map((mistake) => (
        <div className="row" key={mistake.id}>
          <div>
            <strong>{mistake.topic}</strong>
            <p>{mistake.type}: {mistake.correctMethod}</p>
            <span className="tag">Repeat: {mistake.repeatDate || "soon"}</span>
            <span className="tag">Confidence: {mistake.confidence}</span>
          </div>
          <button className="danger" onClick={() => setMistakes(mistakes.filter((item) => item.id !== mistake.id))}>Delete</button>
        </div>
      ))}
    </section>
  );
}

function MockTests() {
  const [selected, setSelected] = useState(allMockTests[0].id);
  const [showKey, setShowKey] = useState(false);
  const mock = useMemo(() => allMockTests.find((item) => item.id === selected) ?? allMockTests[0], [selected]);
  const marks = mock.questions.reduce((total, question) => total + question.marks, 0);

  return (
    <section className="stack">
      <h1>Mock Test Mode</h1>
      <select className="input" value={selected} onChange={(event) => {
        setSelected(event.target.value);
        setShowKey(false);
      }}>
        {allMockTests.map((test) => <option key={test.id} value={test.id}>{test.title}</option>)}
      </select>
      <div className="panel">
        <h2>{mock.title}</h2>
        <p>Time: {mock.minutes} minutes. Marks: {marks}.</p>
        <ol className="steps">
          {mock.questions.map((question) => (
            <li key={question.question}>
              <strong>{question.topic} ({question.marks} marks):</strong> {question.question}
              {showKey && <p>Answer: {question.answer}</p>}
            </li>
          ))}
        </ol>
        <button className="btn" onClick={() => setShowKey(!showKey)}>{showKey ? "Hide Answer Key" : "Show Answer Key"}</button>
      </div>
    </section>
  );
}
