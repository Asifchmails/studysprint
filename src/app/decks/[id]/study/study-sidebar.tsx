"use client";

import { useState } from "react";
import Link from "next/link";
import type { DotStatus } from "@/lib/round";
import type { BoxCounts } from "@/lib/stats";
import { RoundTabs, type SidebarTab } from "./round-tabs";
import { ConfidenceGainedGauge } from "./confidence-gained-gauge";
import { CardDots } from "./card-dots";
import { RoundTimer } from "./round-timer";
import { MasteryRing } from "./mastery-ring";
import { BoxBars } from "./box-bars";

export type RoundStats = {
  gaugeValue: number;
  dots: DotStatus[];
  seconds: number;
};

export type OverallStats = {
  mastery: number;
  counts: BoxCounts;
  total: number;
  rated: number;
  roundSize: number;
};

export function StudySidebar(props: {
  deckName: string;
  tab: SidebarTab;
  onTabChange: (tab: SidebarTab) => void;
  round: RoundStats;
  overall: OverallStats;
}) {
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <>
      {/* Desktop: a fixed navy column. */}
      <aside className="hidden w-[300px] shrink-0 bg-[#2E4A6B] p-5 text-white md:block">
        <Content {...props} />
      </aside>

      {/* Phone: a compact strip with a button that opens the drawer. */}
      <div className="flex items-center justify-between bg-[#2E4A6B] p-3 text-white md:hidden">
        <div className="flex min-w-0 items-center gap-2">
          <Link href="/" aria-label="Back to the deck list" className="text-xl">
            ←
          </Link>
          <span className="truncate font-medium">{props.deckName}</span>
        </div>
        <button
          type="button"
          onClick={() => setDrawerOpen(true)}
          className="min-h-[44px] rounded-lg bg-white/15 px-3 text-sm font-medium"
        >
          Stats
        </button>
      </div>

      {drawerOpen && (
        <div className="fixed inset-0 z-20 md:hidden">
          <button
            type="button"
            aria-label="Close stats"
            onClick={() => setDrawerOpen(false)}
            className="absolute inset-0 bg-black/40"
          />
          <aside className="absolute top-0 left-0 h-full w-[300px] max-w-[85%] overflow-y-auto bg-[#2E4A6B] p-5 text-white">
            <button
              type="button"
              onClick={() => setDrawerOpen(false)}
              className="mb-3 min-h-[44px] text-sm text-white/70"
            >
              ✕ Close
            </button>
            <Content {...props} />
          </aside>
        </div>
      )}
    </>
  );
}

function Content({
  deckName,
  tab,
  onTabChange,
  round,
  overall,
}: {
  deckName: string;
  tab: SidebarTab;
  onTabChange: (tab: SidebarTab) => void;
  round: RoundStats;
  overall: OverallStats;
}) {
  return (
    <div className="space-y-5">
      <div className="hidden items-center gap-2 md:flex">
        <Link href="/" aria-label="Back to the deck list" className="text-xl">
          ←
        </Link>
        <span className="truncate font-medium">{deckName}</span>
      </div>

      <RoundTabs tab={tab} onTabChange={onTabChange} />

      {tab === "round" ? (
        <div className="space-y-5">
          <ConfidenceGainedGauge value={round.gaugeValue} />
          <CardDots statuses={round.dots} />
          <RoundTimer seconds={round.seconds} />
        </div>
      ) : (
        <div className="space-y-5">
          <MasteryRing percent={overall.mastery} />
          <BoxBars counts={overall.counts} total={overall.total} />
          <p className="text-center text-sm text-white/80">
            Cards rated in round: {overall.rated} / {overall.roundSize}
          </p>
        </div>
      )}
    </div>
  );
}
