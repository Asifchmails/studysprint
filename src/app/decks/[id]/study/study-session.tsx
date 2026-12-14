"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { recordAnswerAction } from "../../../actions";
import {
  buildRound,
  confidenceGained,
  dotStatus,
  type AnswerOutcome,
} from "@/lib/round";
import { boxCounts, masteryPercent } from "@/lib/stats";
import { StudyArea } from "./study-area";
import { RoundSummary } from "./round-summary";
import { StudySidebar } from "./study-sidebar";
import type { SidebarTab } from "./round-tabs";

type StudyCard = { id: string; front: string; back: string; box: number };

export function StudySession({
  deckId,
  deckName,
  cards,
  token,
}: {
  deckId: string;
  deckName: string;
  cards: StudyCard[];
  token: string;
}) {
  const [allCards, setAllCards] = useState(cards);
  const [round, setRound] = useState(() => buildRound(cards));
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [results, setResults] = useState<AnswerOutcome[]>([]);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [tab, setTab] = useState<SidebarTab>("round");
  const [roundStart, setRoundStart] = useState(() => Date.now());
  const [elapsed, setElapsed] = useState(0);

  const done = index >= round.length;

  // A new request (a page refresh) sends a new token: start fresh.
  const seenToken = useRef(token);
  useEffect(() => {
    if (seenToken.current === token) return;
    seenToken.current = token;
    setAllCards(cards);
    setRound(buildRound(cards));
    setIndex(0);
    setFlipped(false);
    setResults([]);
    setRoundStart(Date.now());
    setElapsed(0);
    setError(null);
  }, [token, cards]);

  // The round timer runs until the round ends.
  useEffect(() => {
    if (done) return;
    const id = setInterval(() => {
      setElapsed(Math.floor((Date.now() - roundStart) / 1000));
    }, 1000);
    return () => clearInterval(id);
  }, [done, roundStart]);

  const flip = useCallback(() => {
    if (!saving) setFlipped((value) => !value);
  }, [saving]);

  const answer = useCallback(
    async (outcome: AnswerOutcome) => {
      if (saving) return;
      const card = round[index];
      setSaving(true);
      setError(null);
      const grade = outcome === "right" ? "correct" : "wrong";
      const result = await recordAnswerAction(card.id, grade);
      setSaving(false);

      if (result.status === "error") {
        setError("The answer was not saved. Try again.");
        return;
      }
      if (result.status === "ok") {
        const box = result.box;
        setAllCards((prev) =>
          prev.map((c) => (c.id === card.id ? { ...c, box } : c)),
        );
        setResults((prev) => [...prev, outcome]);
      }
      // "gone": the card was deleted, so skip it without counting.
      setFlipped(false);
      setIndex((prev) => prev + 1);
    },
    [saving, round, index],
  );

  function nextRound() {
    setRound(buildRound(allCards));
    setIndex(0);
    setFlipped(false);
    setResults([]);
    setRoundStart(Date.now());
    setElapsed(0);
    setError(null);
  }

  // Keyboard: Space flips (unless a button has focus), 1 = missed,
  // 2 = got it, once the card is flipped.
  useEffect(() => {
    if (done) return;
    function onKeyDown(event: KeyboardEvent) {
      const tag = document.activeElement?.tagName;
      if (event.code === "Space") {
        if (tag === "BUTTON" || tag === "INPUT" || tag === "TEXTAREA") return;
        event.preventDefault();
        flip();
        return;
      }
      if (!flipped || saving) return;
      if (event.key === "1") {
        event.preventDefault();
        answer("wrong");
      } else if (event.key === "2") {
        event.preventDefault();
        answer("right");
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [done, flipped, saving, flip, answer]);

  const gotIt = results.filter((r) => r === "right").length;
  const missed = results.length - gotIt;
  const gaugeValue =
    round.length > 0 ? Math.round(((gotIt - missed) / round.length) * 50) : 0;

  return (
    <div className="flex min-h-screen flex-col md:flex-row">
      <StudySidebar
        deckName={deckName}
        tab={tab}
        onTabChange={setTab}
        round={{
          gaugeValue,
          dots: round.map((_, i) => dotStatus(i, index, results)),
          seconds: elapsed,
        }}
        overall={{
          mastery: masteryPercent(allCards),
          counts: boxCounts(allCards),
          total: allCards.length,
          rated: results.length,
          roundSize: round.length,
        }}
      />

      <div className="flex-1 bg-[#F7F8FA] p-4 md:p-8">
        {done ? (
          <RoundSummary
            gotIt={gotIt}
            missed={missed}
            confidence={confidenceGained(results)}
            deckId={deckId}
            onNextRound={nextRound}
          />
        ) : (
          <StudyArea
            deckName={deckName}
            front={round[index].front}
            back={round[index].back}
            position={index + 1}
            total={round.length}
            flipped={flipped}
            saving={saving}
            error={error}
            onFlip={flip}
            onReveal={() => setFlipped(true)}
            onGotIt={() => answer("right")}
            onMissed={() => answer("wrong")}
          />
        )}
      </div>
    </div>
  );
}
