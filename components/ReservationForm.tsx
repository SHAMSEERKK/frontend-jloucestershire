"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from "react";
import { flushSync } from "react-dom";
import { bookingHandoff, confirmationPath, guestsLabel, toDay } from "./booking";
import { Arrow, primaryButton, secondaryButton } from "./Confirmation";
import { box, chip, divider, errorText, fieldLabel, input, label } from "./form-styles";

// placeholder — replace with NALA's real party sizes and service times
const guestOptions = ["1", "2", "3", "4", "5", "6", "7+"];
const timeOptions = ["18:00", "18:30", "19:00", "19:30", "20:00", "20:30", "21:00", "21:30"];

const weekdays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const monthFormat = new Intl.DateTimeFormat("en-GB", { month: "long", year: "numeric" });
const dayFormat = new Intl.DateTimeFormat("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
const summaryFormat = new Intl.DateTimeFormat("en-GB", { weekday: "long", day: "numeric", month: "long" });

type Field = "date" | "time" | "name" | "phone";

const startOfDay = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
const sameDay = (a: Date, b: Date) => startOfDay(a).getTime() === startOfDay(b).getTime();

// Only the weeks the month needs (Monday first), so short months leave no empty row.
function monthCells(month: Date) {
  const offset = (new Date(month.getFullYear(), month.getMonth(), 1).getDay() + 6) % 7;
  const length = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate();
  return Array.from({ length: Math.ceil((offset + length) / 7) * 7 }, (_, i) => {
    const day = i - offset + 1;
    return day >= 1 && day <= length ? new Date(month.getFullYear(), month.getMonth(), day) : null;
  });
}

const iconButton =
  "flex size-8 cursor-pointer items-center justify-center rounded-full text-ink transition-colors duration-150 ease-brand outline-green hover:bg-mint focus-visible:outline-2 disabled:cursor-not-allowed disabled:text-ink/25 disabled:hover:bg-transparent";

// Numbered so the four steps read in order at a glance, across both stages.
function Step({ n, children }: { n: number; children: ReactNode }) {
  return (
    <legend className={label}>
      <span aria-hidden className="mr-2 text-subtle tabular-nums">
        {String(n).padStart(2, "0")}
      </span>
      {children}
    </legend>
  );
}

function Chevron({ direction }: { direction: "left" | "right" }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className="size-4"
    >
      <path d={direction === "left" ? "M10 3 5 8l5 5" : "m6 3 5 5-5 5"} />
    </svg>
  );
}

// In two stages, to keep the card compact: the date, guests and time, then the guest's details. Both
// stay mounted (the other hidden), so going back keeps what was typed. A valid request is stored for
// the confirmation page, which then opens; `onBooked` runs first (the booking dialog closes itself
// there). `intro` heads the form, inside its card; `className` replaces the card's own styles.
export default function ReservationForm({
  intro,
  onBooked,
  className = box,
}: {
  intro?: ReactNode;
  onBooked?: () => void;
  className?: string;
}) {
  const router = useRouter();
  // Read in an effect, never while prerendering: Cache Components forbids the current time in render.
  const [now, setNow] = useState<Date | null>(null);
  const [month, setMonth] = useState<Date | null>(null);
  const [guests, setGuests] = useState("2");
  const [date, setDate] = useState<Date | null>(null);
  const [time, setTime] = useState<string | null>(null);
  const [stage, setStage] = useState<1 | 2>(1);
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const stageOne = useRef<HTMLDivElement>(null);
  // Unique per instance: the form appears twice on the homepage (the section and the booking dialog).
  const id = useId();

  useEffect(() => {
    const current = new Date();
    setNow(current);
    setMonth(new Date(current.getFullYear(), current.getMonth(), 1));
  }, []);

  const today = now && startOfDay(now);
  const canGoBack = !!(month && today && month > new Date(today.getFullYear(), today.getMonth(), 1));

  const slotPassed = (slot: string, day: Date | null = date) => {
    if (!day || !now || !sameDay(day, now)) return false;
    const [h, m] = slot.split(":").map(Number);
    return h * 60 + m <= now.getHours() * 60 + now.getMinutes();
  };

  function selectDate(day: Date) {
    setDate(day);
    if (time && slotPassed(time, day)) setTime(null);
    setErrors(({ date: _, ...rest }) => rest);
  }

  function shiftMonth(by: number) {
    setMonth((m) => m && new Date(m.getFullYear(), m.getMonth() + by, 1));
  }

  // Back keeps focus in the form: its button leaves with the second stage.
  function back() {
    flushSync(() => setStage(1));
    stageOne.current?.focus({ preventScroll: true });
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    // The first stage needs only a date and time; then on to the details, starting at the name.
    if (stage === 1) {
      const next: Partial<Record<Field, string>> = {};
      if (!date) next.date = "Choose a date.";
      if (!time) next.time = "Choose a time.";
      setErrors(next);
      if (!date || !time) return;
      flushSync(() => setStage(2));
      document.getElementById(`${id}-name`)?.focus();
      return;
    }

    const form = new FormData(e.currentTarget);
    const name = String(form.get("name") ?? "").trim();
    const phone = String(form.get("phone") ?? "").trim();
    const notes = String(form.get("notes") ?? "").trim();

    const next: Partial<Record<Field, string>> = {};
    if (!date) next.date = "Choose a date.";
    if (!time) next.time = "Choose a time.";
    if (name.length < 2) next.name = "Please enter your name.";
    if (phone.replace(/\D/g, "").length < 7) next.phone = "Please enter a number we can call.";
    setErrors(next);

    if (next.name) document.getElementById(`${id}-name`)?.focus();
    else if (next.phone) document.getElementById(`${id}-phone`)?.focus();
    if (!date || !time || Object.keys(next).length) return;

    // TODO: send the booking to the restaurant (email or booking system). Nothing is sent yet.
    bookingHandoff.store({ name, phone, guests, date: toDay(date), time, notes });

    // Start afresh for the next booking: this form stays mounted after the navigation (the
    // dialog lives in the layout, and pages keep their state for the back button).
    e.currentTarget.reset();
    setGuests("2");
    setDate(null);
    setTime(null);
    setStage(1);
    onBooked?.();
    router.push(confirmationPath);
  }

  return (
    <form onSubmit={handleSubmit} noValidate className={className}>
      {intro && <div className="lg:flex lg:items-end lg:justify-between lg:gap-10">{intro}</div>}

      <div
        ref={stageOne}
        hidden={stage !== 1}
        tabIndex={-1}
        role="group"
        aria-label="Date, guests and time"
        className={`grid gap-8 outline-none sm:grid-cols-2 ${intro ? `mt-6 border-t pt-6 ${divider}` : ""}`}
      >
        <fieldset aria-describedby={errors.date ? `${id}-date-error` : undefined}>
          <Step n={1}>Date</Step>
          {/* the calendar on its own white card */}
          <div className="mt-3 rounded-2xl bg-card p-3">
            <div className="flex items-center justify-between gap-4 pl-1">
              <p aria-live="polite" className="font-heading text-24 text-ink">
                {month ? monthFormat.format(month) : " "}
              </p>
              <div className="-mr-1.5 flex">
                <button type="button" aria-label="Previous month" disabled={!canGoBack} onClick={() => shiftMonth(-1)} className={iconButton}>
                  <Chevron direction="left" />
                </button>
                <button type="button" aria-label="Next month" disabled={!month} onClick={() => shiftMonth(1)} className={iconButton}>
                  <Chevron direction="right" />
                </button>
              </div>
            </div>

            <div className="mt-2 grid grid-cols-7 gap-0.5">
              {weekdays.map((d) => (
                <span key={d} aria-hidden className="pb-1 text-center text-12 text-subtle">
                  {d}
                </span>
              ))}
              {month
                ? monthCells(month).map((day, i) => {
                    if (!day) return <span key={i} aria-hidden className="h-8" />;
                    const past = !!today && day < today;
                    const selected = !!date && sameDay(day, date);
                    const isToday = !!today && sameDay(day, today);
                    return (
                      <button
                        key={i}
                        type="button"
                        disabled={past}
                        aria-pressed={selected}
                        aria-current={isToday ? "date" : undefined}
                        aria-label={dayFormat.format(day)}
                        onClick={() => selectDate(day)}
                        className={`relative mx-auto flex size-8 cursor-pointer items-center justify-center rounded-full text-14 outline-green transition-colors duration-150 ease-brand focus-visible:outline-2 disabled:cursor-not-allowed ${
                          selected ? "bg-primary text-on-primary" : past ? "text-ink/25" : "text-ink hover:bg-mint"
                        }`}
                      >
                        {day.getDate()}
                        {isToday && (
                          <span
                            aria-hidden
                            className={`absolute bottom-0.5 left-1/2 size-1 -translate-x-1/2 rounded-full ${selected ? "bg-on-primary" : "bg-green"}`}
                          />
                        )}
                      </button>
                    );
                  })
                : Array.from({ length: 35 }, (_, i) => <span key={i} aria-hidden className="h-8" />)}
            </div>
          </div>
          {errors.date && (
            <p id={`${id}-date-error`} className={errorText}>
              {errors.date}
            </p>
          )}
        </fieldset>

        <div className="grid content-start gap-6">
          <fieldset>
            <Step n={2}>Guests</Step>
            <div className="mt-3 grid grid-cols-7 gap-1.5">
              {guestOptions.map((g) => (
                <label key={g}>
                  <input
                    type="radio"
                    name="guests"
                    value={g}
                    checked={guests === g}
                    onChange={() => setGuests(g)}
                    className="peer sr-only"
                  />
                  <span className={chip}>{g}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset aria-describedby={errors.time ? `${id}-time-error` : undefined}>
            <Step n={3}>Time</Step>
            <div className="mt-3 grid grid-cols-4 gap-1.5">
              {timeOptions.map((t) => (
                <label key={t}>
                  <input
                    type="radio"
                    name="time"
                    value={t}
                    checked={time === t}
                    disabled={slotPassed(t)}
                    onChange={() => {
                      setTime(t);
                      setErrors(({ time: _, ...rest }) => rest);
                    }}
                    className="peer sr-only"
                  />
                  <span className={chip}>{t}</span>
                </label>
              ))}
            </div>
            {errors.time && (
              <p id={`${id}-time-error`} className={errorText}>
                {errors.time}
              </p>
            )}
          </fieldset>
        </div>
      </div>

      <fieldset hidden={stage !== 2} className={intro ? `mt-6 border-t pt-6 ${divider}` : ""}>
        <Step n={4}>Your details</Step>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          <div>
            <label htmlFor={`${id}-name`} className={fieldLabel}>
              Name
            </label>
            <input
              id={`${id}-name`}
              name="name"
              autoComplete="name"
              required
              aria-invalid={!!errors.name}
              aria-describedby={errors.name ? `${id}-name-error` : undefined}
              className={input}
            />
            {errors.name && (
              <p id={`${id}-name-error`} className={errorText}>
                {errors.name}
              </p>
            )}
          </div>
          <div>
            <label htmlFor={`${id}-phone`} className={fieldLabel}>
              Phone number
            </label>
            <input
              id={`${id}-phone`}
              name="phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              required
              aria-invalid={!!errors.phone}
              aria-describedby={errors.phone ? `${id}-phone-error` : undefined}
              className={input}
            />
            {errors.phone && (
              <p id={`${id}-phone-error`} className={errorText}>
                {errors.phone}
              </p>
            )}
          </div>
          <div className="sm:col-span-2">
            <label htmlFor={`${id}-notes`} className={fieldLabel}>
              Occasion or allergies <span className="text-subtle">(optional)</span>
            </label>
            <input id={`${id}-notes`} name="notes" className={input} />
          </div>
        </div>
      </fieldset>

      <div className={`mt-6 flex flex-col gap-4 border-t pt-5 sm:flex-row sm:items-center sm:justify-between ${divider}`}>
        <div>
          <p className="font-heading text-24 text-ink">
            {date ? `${summaryFormat.format(date)}${time ? `, ${time}` : ""}` : "Choose a date and time"}
          </p>
          <p className="mt-1 text-14 text-body">{guestsLabel(guests)}</p>
        </div>
        <div className="flex gap-2">
          {stage === 2 && (
            <button type="button" onClick={back} className={`${secondaryButton} cursor-pointer`}>
              Back
            </button>
          )}
          <button type="submit" className={`${primaryButton} cursor-pointer`}>
            {stage === 1 ? "Continue" : "Reserve"}
            <Arrow />
          </button>
        </div>
      </div>
      {/* the privacy notice where the details are collected; new tab, so a booking in progress isn't lost */}
      <p hidden={stage !== 2} className="mt-4 text-12 leading-[1.5] text-pretty text-subtle">
        We use your details to manage your booking. See our{" "}
        <Link href="/privacy" target="_blank" className="text-body underline decoration-green/40 underline-offset-4 transition-colors duration-150 ease-brand hover:text-ink hover:decoration-green">
          Privacy Policy<span className="sr-only"> (opens in a new tab)</span>
        </Link>{" "}
        and{" "}
        <Link href="/booking-policy" target="_blank" className="text-body underline decoration-green/40 underline-offset-4 transition-colors duration-150 ease-brand hover:text-ink hover:decoration-green">
          Booking Policy<span className="sr-only"> (opens in a new tab)</span>
        </Link>
        .
      </p>
    </form>
  );
}
