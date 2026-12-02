"use client";

import Image from "next/image";
import type { UseFormRegisterReturn } from "react-hook-form";
import type { TableData } from "./tables";

type Props = {
  table: TableData;
  selected: boolean;
  reserved?: boolean;
  registration: UseFormRegisterReturn;
};

export default function Table({
  table,
  selected,
  reserved = false,
  registration,
}: Props) {
  const image = `/images/table_${table.chairs.top ?? 1}.webp`;

  return (
    <label
      className={`relative inline-block ${
        reserved
          ? "cursor-not-allowed opacity-30"
          : "cursor-pointer"
      }`}
    >
      <input
        type="checkbox"
        {...registration}
        value={table.id}
        disabled={reserved}
        className="peer sr-only"
        aria-label={`Table ${table.id}${reserved ? " (reserved)" : ""}`}
      />

      <div
        className="relative flex items-center justify-center
                   peer-focus-visible:outline-2
                   peer-focus-visible:outline-white"
      >
        <Image
          src={image}
          alt=""
          width={240}
          height={150}
          draggable={false}
          className={`w-40 h-auto select-none
                      transition-all duration-300 ${
            selected
              ? "brightness-0 invert"
              : reserved
                ? ""
                : "hover:brightness-150"
          }`}
        />

        <span
          className={`absolute inset-0 flex items-center
                      justify-center pointer-events-none
                      text-2xl font-bold transition-colors ${
            selected ? "text-black" : "text-white"
          }`}
        >
          {table.id}
        </span>
      </div>
    </label>
  );
}