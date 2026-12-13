import React, { useEffect, useRef, useState } from "react";
import { questions, text } from "../data/quizData";
import { sendQuiz } from "../lib/sendQuiz";
import { QuizContact } from "./QuizContact";
import { SupstratQuizResult } from "./SupstratQuizResult";

export function SupstratQuizModal({close}: {close: () => void}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const [contact, setContact] = useState<FormData>();
  const [answers, setAnswers] = useState<number[]>([]);
  const [status, setStatus] = useState<"sending" | "sent" | "failed">("sending");
  const step = answers.length;
  const question = questions[step];
  const finished = step === questions.length;
  const sending = useRef(false);

  useEffect(() => {
    const el = dialog.current!;
    const overflow = document.body.style.overflow;
    el.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      el.close();
      document.body.style.overflow = overflow;
    };
  }, []);

  useEffect(() => {
    heading.current?.focus();
  }, [step, contact]);

  async function deliver(values: number[]) {
    if (!contact || sending.current) return;
    sending.current = true;
    setStatus("sending");
    try {
      await sendQuiz(contact, values);
      setStatus("sent");
    } catch {
      sending.current = false;
      setStatus("failed");
    }
  }

  function answer(index: number) {
    const next = [...answers, index];
    setAnswers(next);
    if (next.length === questions.length) void deliver(next);
  }

  const title = !contact ? text("Koji supstrat vam treba?", "Which substrate do you need?")
    : finished ? text("Naša preporuka", "Our recommendation") : question.title;
  return (
    <dialog ref={dialog} aria-labelledby="quiz-heading" onCancel={close}
      className="fixed inset-0 z-50 m-auto w-[min(94vw,560px)] max-h-[92dvh] overflow-y-auto rounded-2xl bg-white text-pine-900 shadow-2xl backdrop:bg-pine-950/75">
      <div className="flex items-center justify-between bg-pine-900 text-cream pl-6 pr-3 py-2">
        <span className="font-mono text-xs tracking-widest">INSA REMMY · {text("KVIZ", "QUIZ")} · 30 s</span>
        <button onClick={close} className="size-11 text-3xl" aria-label={text("Zatvori", "Close")}>×</button>
      </div>
      <div className="p-5 sm:p-8">
        {contact && !finished && (
          <div className="flex gap-4 items-center mb-4 font-semibold">
            <progress aria-label={text("Napredak", "Progress")} className="flex-1 w-full h-2 accent-rasp-600"
              value={step+1} max={questions.length} />
            {step+1}/{questions.length}
          </div>
        )}
        <h2 id="quiz-heading" ref={heading} tabIndex={-1} className="outline-none text-2xl font-display font-bold mb-4">{title}</h2>
        <div hidden={!!contact}><QuizContact start={setContact} /></div>
        {contact && !finished && (
          <div key={step} className="grid gap-3">
            {question.answers.map((option, i) => (
              <button key={option} onClick={() => answer(i)}
                className="p-4 border border-pine-900/20 text-left font-semibold rounded-lg hover:bg-sage-100 hover:border-moss-500">
                {option}
              </button>
            ))}
            <button className="justify-self-start py-2" onClick={() => step ? setAnswers(answers.slice(0,-1)) : setContact(undefined)}>
              ← {text("Nazad", "Back")}
            </button>
          </div>
        )}
        {finished && <SupstratQuizResult answers={answers} status={status} retry={() => deliver(answers)} close={close} />}
      </div>
    </dialog>
  );
}
