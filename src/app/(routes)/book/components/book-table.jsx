"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { tables } from "./tables";

// Works whether NEXT_PUBLIC_API_URL is the base URL or ends in /reservations.
const API_BASE = (
  process.env.NEXT_PUBLIC_API_URL ?? "https://eksam-3-sem.onrender.com"
).replace(/\/reservations\/?$/, "");
const RESERVATIONS_URL = `${API_BASE}/reservations`;
const HEALTH_URL = `${API_BASE}/health`;

// Tables that are already booked. Later: load these from your API for the chosen night.
const RESERVED_TABLES = [];

const fieldStyles = `
  w-full border border-white/40 bg-transparent
  px-2 py-2.5 text-[11px] text-white
  placeholder:text-white/70
  outline-none transition-colors
  focus:border-white
  md:px-4 md:py-3 md:text-sm
`;

function FieldError({ error }) {
  if (!error) return null;
  return (
    <p role="alert" className="mt-1 text-xs text-red-400">
      {error.message}
    </p>
  );
}

/* ------------------------------------------------------------------ */
/* Table picker: Chair -> Chairs -> Table -> TablePicker               */
/* ------------------------------------------------------------------ */

// One chair: a dark square with a lighter strip on the "back" side.
function Chair({ side, selected }) {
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

// A row (top/bottom) or column (left/right) of chairs.
function Chairs({ side, count = 0, selected }) {
  const vertical = side === "left" || side === "right";
  return (
    <div className={`flex gap-3 ${vertical ? "flex-col" : "flex-row"}`}>
      {Array.from({ length: count }, (_, i) => (
        <Chair key={i} side={side} selected={selected} />
      ))}
    </div>
  );
}

// One table with its chairs. Works as a checkbox.
function Table({ table, selected, reserved = false, registration }) {
  const { top, bottom, left, right } = table.chairs;

  return (
    // The <label> makes the whole picture clickable.
    <label
      className={`inline-block ${
        reserved ? "cursor-not-allowed opacity-30" : "cursor-pointer"
      }`}
    >
      {/* Real checkbox: hidden visually, but keyboard and screen reader friendly. */}
      <input
        type="checkbox"
        value={table.id}
        disabled={reserved}
        className="peer sr-only"
        aria-label={`Table ${table.id}${reserved ? " (reserved)" : ""}`}
        {...registration}
      />

      {/* 3x3 grid: the middle column is as wide as the widest chair row,
          so the table grows to fit its chairs. */}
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

// All tables, plus the "Selected: ..." line and the error message.
function TablePicker({ register, selectedIds, reservedIds = [] }) {
  return (
    <fieldset>
      <legend className="sr-only">Choose one or more tables</legend>

      <div className="grid grid-cols-2 gap-x-8 gap-y-12 md:grid-cols-3 xl:grid-cols-5">
        {tables.map((table) => (
          <div key={table.id} className="flex items-center justify-center">
            <Table
              table={table}
              selected={selectedIds.includes(String(table.id))}
              reserved={reservedIds.includes(table.id)}
              // Every table registers under the SAME name, "tables".
              // React Hook Form then returns an array of the ticked values.
              registration={register("tables", {
                validate: (value) =>
                  value.length > 0 || "Choose at least one table",
              })}
            />
          </div>
        ))}
      </div>

      <p aria-live="polite" className="mt-6 text-center text-sm text-white/70">
        {selectedIds.length > 0
          ? `Selected: ${selectedIds.join(", ")}`
          : "Click a table to select it"}
      </p>
    </fieldset>
  );
}

/* ------------------------------------------------------------------ */
/* The booking page                                                    */
/* ------------------------------------------------------------------ */

/* ------------------------------------------------------------------ */
/* API error handling                                                  */
/* ------------------------------------------------------------------ */

// API field name -> form field name
const FIELD_MAP = {
  name: "name",
  email: "email",
  table: "tables",
  tables: "tables",
  guests: "guests",
  date: "night",
  phone: "phone",
  comment: "comment",
};

// Reads the error body from a failed response without crashing on non-JSON.
// Accepts { error: { code, message, details } } or { code, message, details }.
async function readApiError(response) {
  let body = null;
  try {
    body = await response.json();
  } catch {
    // body wasn't JSON (e.g. an HTML error page from a proxy)
  }
  const err = body?.error ?? body ?? {};
  return {
    status: response.status,
    code: err.code,
    message: typeof err.message === "string" ? err.message : undefined,
    details: err.details ?? err.errors,
  };
}

// Turns the API's error into something a guest can act on.
function friendlyMessage({ status, code, message }) {
  if (code === "VALIDATION_ERROR" || status === 400) {
    return message || "Some details look wrong. Check the form and try again.";
  }
  if (code === "NOT_FOUND" || status === 404) {
    return "The booking service couldn't be found. Try again later.";
  }
  if (status === 409) {
    return (
      message || "That table is already booked. Pick another table or night."
    );
  }
  if (status === 429) {
    return "Too many attempts. Wait a moment and try again.";
  }
  if (status >= 500) {
    return "Something went wrong on our side. Try again in a moment.";
  }
  return message || "Couldn't complete your reservation. Try again.";
}

// If the API says which fields are wrong, show the message under those fields.
// Handles [{ field, message }] and { field: "message" } shapes.
function applyFieldErrors(details, setError) {
  if (!details) return;
  const list = Array.isArray(details)
    ? details
    : Object.entries(details).map(([field, message]) => ({ field, message }));

  for (const item of list) {
    const field = FIELD_MAP[item.field ?? item.path ?? item.param];
    const message = typeof item.message === "string" ? item.message : item.msg;
    if (field && typeof message === "string") setError(field, { message });
  }
}

export default function BookTable() {
  const {
    register,
    handleSubmit,
    reset,
    setError,
    clearErrors,
    watch,
    formState: { errors, isSubmitting, isSubmitSuccessful },
  } = useForm({
    mode: "onTouched",
    defaultValues: {
      name: "",
      email: "",
      tables: [],
      guests: "",
      night: "",
      phone: "",
      comment: "",
    },
  });

  const selectedIds = watch("tables");

  // Ping /health on load. This also wakes a sleeping server (Render's free tier).
  const [apiStatus, setApiStatus] = useState("checking"); // "checking" | "ok" | "down"

  useEffect(() => {
    let cancelled = false;
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 10000);

    fetch(HEALTH_URL, { signal: controller.signal })
      .then((res) => !cancelled && setApiStatus(res.ok ? "ok" : "down"))
      .catch(() => !cancelled && setApiStatus("down"))
      .finally(() => clearTimeout(timeout));

    return () => {
      cancelled = true;
      controller.abort();
      clearTimeout(timeout);
    };
  }, []);

  const onSubmit = async (data) => {
    clearErrors("root");

    // Give up after 30s so the button doesn't stay on "Reserving..." forever.
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 30000);

    try {
      const response = await fetch(RESERVATIONS_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: controller.signal,
        body: JSON.stringify({
          name: data.name.trim(),
          email: data.email.trim(),
          tables: data.tables.map(Number), // your API needs to accept an array
          guests: data.guests,
          date: new Date(data.night).toISOString(),
          phone: data.phone.trim(),
          comment: data.comment.trim(),
        }),
      });

      if (!response.ok) {
        const apiError = await readApiError(response);
        applyFieldErrors(apiError.details, setError);
        setError("root", { message: friendlyMessage(apiError) });
        return;
      }

      reset();
    } catch (error) {
      // fetch only throws when no response arrived at all
      setError("root", {
        message:
          error.name === "AbortError"
            ? "The server is taking too long to respond. Try again in a moment."
            : "Can't reach the server. Check your connection and try again.",
      });
    } finally {
      clearTimeout(timeout);
    }
  };

  const nightOptions = Array.from({ length: 7 }, (_, index) => {
    const date = new Date();
    date.setHours(0, 0, 0, 0);
    date.setDate(date.getDate() + index);

    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return {
      value: `${year}-${month}-${day}`,
      label: date.toLocaleDateString(undefined, {
        weekday: "long",
        month: "long",
        day: "numeric",
      }),
    };
  });

  return (
    <section className="w-full bg-[#080808] text-white">
      <div
        className="relative flex h-11 items-center justify-center bg-cover bg-center md:h-28"
        style={{ backgroundImage: "url('/Rectangle%2031.svg')" }}
      >
        <h1 className="relative z-10 text-xl font-semibold uppercase tracking-[0.08em] md:text-4xl">
          Book Table
        </h1>
      </div>

      {apiStatus === "down" && (
        <p
          role="status"
          className="bg-red-950/60 px-4 py-2 text-center text-xs text-red-300 md:text-sm"
        >
          Booking is temporarily unavailable. You can fill in the form, but
          reserving may fail.
        </p>
      )}

      {/* One <form> wraps both the picker and the fields. */}
      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <div className="mx-auto max-w-[1600px] px-4 py-10">
          <TablePicker
            register={register}
            selectedIds={selectedIds}
            reservedIds={RESERVED_TABLES}
          />
        </div>

        <div className="mx-auto w-full max-w-full px-2.5 pt-6 pb-8 sm:max-w-md sm:px-5 md:max-w-2xl md:pt-14 md:pb-20">
          <h2 className="mb-4 text-xl font-semibold uppercase tracking-[0.08em] md:text-4xl">
            Book a table
          </h2>

          <div className="grid grid-cols-1 gap-2.5 md:grid-cols-2 md:gap-5">
            <div>
              <input
                className={fieldStyles}
                placeholder="Name"
                aria-label="Name"
                autoComplete="name"
                aria-invalid={!!errors.name}
                {...register("name", {
                  required: "Name is required",
                  minLength: { value: 2, message: "Min length is 2" },
                })}
              />
              <FieldError error={errors.name} />
            </div>

            <div>
              <input
                type="email"
                className={fieldStyles}
                placeholder="Email"
                aria-label="Email"
                autoComplete="email"
                aria-invalid={!!errors.email}
                {...register("email", {
                  required: "Email is required",
                  pattern: {
                    value: /^\S+@\S+\.\S+$/,
                    message: "Invalid email",
                  },
                })}
              />
              <FieldError error={errors.email} />
            </div>

            <div>
              <input
                readOnly
                className={`${fieldStyles} cursor-default`}
                placeholder="Choose Table"
                aria-label="Selected tables"
                aria-invalid={!!errors.tables}
                value={
                  selectedIds.length ? `Table ${selectedIds.join(", ")}` : ""
                }
              />
              <FieldError error={errors.tables} />
            </div>

            <div>
              <input
                type="number"
                inputMode="numeric"
                className={fieldStyles}
                placeholder="Number of Guests"
                aria-label="Number of guests"
                aria-invalid={!!errors.guests}
                {...register("guests", {
                  required: "Number of guests is required",
                  min: { value: 1, message: "At least 1 guest" },
                  max: { value: 76, message: "Max 76 guests" },
                })}
              />
              <FieldError error={errors.guests} />
            </div>

            <div>
              <select
                className={fieldStyles}
                aria-label="Night"
                aria-invalid={!!errors.night}
                {...register("night", {
                  required: "Choosing a date is required",
                })}
              >
                <option
                  value=""
                  disabled
                  className="bg-[#080808] text-white/70"
                >
                  Choose Night
                </option>
                {nightOptions.map((night) => (
                  <option
                    key={night.value}
                    value={night.value}
                    className="bg-[#080808] text-white"
                  >
                    {night.label}
                  </option>
                ))}
              </select>
              <FieldError error={errors.night} />
            </div>

            <div>
              <input
                type="tel"
                className={fieldStyles}
                placeholder="Your Contact Number"
                aria-label="Your contact number"
                autoComplete="tel"
                aria-invalid={!!errors.phone}
                {...register("phone", {
                  required: "Phone number is required",
                  pattern: {
                    value: /^\+?[\d\s-]{7,15}$/,
                    message: "Invalid phone number",
                  },
                })}
              />
              <FieldError error={errors.phone} />
            </div>

            <div className="col-span-full">
              <textarea
                className={`${fieldStyles} h-[220px] resize-y md:h-[300px]`}
                placeholder="Your Comment"
                aria-label="Your comment"
                {...register("comment")}
              />
            </div>

            <div className="col-span-full flex items-center justify-end gap-4">
              {errors.root && (
                <p role="alert" className="text-red-400">
                  {errors.root.message}
                </p>
              )}
              {isSubmitSuccessful && !errors.root && (
                <p role="status" className="text-green-400">
                  Your table has been reserved!
                </p>
              )}
              <button
                type="submit"
                disabled={isSubmitting}
                className="flex w-[108px] items-center justify-center border-y border-white py-2.5 text-sm uppercase text-white transition-colors hover:bg-white hover:text-black disabled:opacity-50 md:w-40"
              >
                {isSubmitting ? "Reserving..." : "Reserve"}
              </button>
            </div>
          </div>
        </div>
      </form>
    </section>
  );
}
