"use client";

import type { UseFormRegisterReturn } from "react-hook-form";
import type { TableData } from "./tables";

type Side = "top" | "bottom" | "left" | "right";

// ---------- One chair ----------
// A dark square with a lighter strip on the "back" side.
function Chair({ side, selected }: { side: Side; selected: boolean }) {
  const isSideChair = side === "left" || side === "right";

  const backrest = {
    top: "top-0 left-0 h-1 w-full",
    bottom: "bottom-0 left-0 h-1 w-full",
    left: "left-0 top-0 h-full w-1",
    right: "right-0 top-0 h-full w-1",
  }[side];

  return (
    <div
      className={`relative shrink-0 transition-colors ${
        selected ? "bg-white/60" : "bg-[#202020]"
      } ${isSideChair ? "h-9 w-10" : "h-10 w-9"}`}
    >
      <div
        className={`absolute transition-colors ${backrest} ${
          selected ? "bg-white" : "bg-[#383838]"
        }`}
      />
    </div>
  );
}

// ---------- A row (or column) of chairs ----------
function Chairs({
  side,
  count = 0,
  selected,
}: {
  side: Side;
  count?: number;
  selected: boolean;
}) {
  const vertical = side === "left" || side === "right";
  return (
    <div className={`flex gap-3 ${vertical ? "flex-col" : "flex-row"}`}>
      {Array.from({ length: count }, (_, i) => (
        <Chair key={i} side={side} selected={selected} />
      ))}
    </div>
  );
}

// ---------- The table ----------
type Props = {
  table: TableData;
  selected: boolean; // is it ticked right now?
  reserved?: boolean; // already booked, can't be picked
  registration: UseFormRegisterReturn; // comes from register("tables", ...)
};

export default function Table({
  table,
  selected,
  reserved = false,
  registration,
}: Props) {
  const { top, bottom, left, right } = table.chairs;

  return (
    // The <label> makes the whole picture clickable.
    <label
      className={`inline-block ${
        reserved ? "cursor-not-allowed opacity-30" : "cursor-pointer"
      }`}
    >
      {/* Real checkbox: hidden visually, but keyboard + screen reader friendly.
          `peer` lets the sibling below react to keyboard focus. */}
      <input
        type="checkbox"
        value={table.id}
        disabled={reserved}
        className="peer sr-only"
        aria-label={`Table ${table.id}${reserved ? " (reserved)" : ""}`}
        {...registration}
      />

      {/* 3x3 grid. The middle column is as wide as the widest chair row,
          so the table grows to fit its chairs automatically. */}
      <div
        className="inline-grid items-center justify-items-center gap-2.5 p-1 peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-white"
        style={{
          gridTemplateAreas: `". top ." "left table right" ". bottom ."`,
        }}
      >
        <div style={{ gridArea: "top" }}>
          <Chairs side="top" count={top} selected={selected} />
        </div>

        <div style={{ gridArea: "left" }}>
          <Chairs side="left" count={left} selected={selected} />
        </div>

        <div
          style={{ gridArea: "table" }}
          className={`flex h-14 min-w-16 items-center justify-center self-stretch justify-self-stretch text-3xl font-bold transition-colors ${
            selected ? "bg-white text-black" : "bg-[#18181b] text-white"
          }`}
        >
          {table.id}
        </div>

        <div style={{ gridArea: "right" }}>
          <Chairs side="right" count={right} selected={selected} />
        </div>

        <div style={{ gridArea: "bottom" }}>
          <Chairs side="bottom" count={bottom} selected={selected} />
        </div>
      </div>
    </label>
  );
}