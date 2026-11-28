"use client";

import { useEffect, useRef, useState } from "react";

interface FormValues {
  name: string;
  email: string;
  phone: string;
  date: string;
  notes: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

const EMPTY_VALUES: FormValues = {
  name: "",
  email: "",
  phone: "",
  date: "",
  notes: "",
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_PATTERN = /^[+()\d][\d\s().-]{6,}$/;

function todayISO() {
  const now = new Date();
  const local = new Date(now.getTime() - now.getTimezoneOffset() * 60_000);
  return local.toISOString().slice(0, 10);
}

function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {};

  if (values.name.trim().length < 2) {
    errors.name = "Enter your full name.";
  }

  if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = "Enter a valid email address.";
  }

  if (values.phone.trim() && !PHONE_PATTERN.test(values.phone.trim())) {
    errors.phone = "Enter a reachable phone number.";
  }

  if (!values.date) {
    errors.date = "Choose a preferred date.";
  } else if (values.date < todayISO()) {
    errors.date = "Choose today or a future date.";
  }

  return errors;
}

const INPUT_CLASS =
  "w-full rounded-lg border border-white/10 bg-white/[0.03] px-3.5 py-2.5 text-sm text-white transition placeholder:text-white/40 hover:border-white/20 focus:border-blue-500/70 focus:bg-white/[0.05] focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/25";

export default function ReservationForm() {
  const [values, setValues] = useState<FormValues>(EMPTY_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const dateInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    // The minimum bookable date is resolved on the client so prerendering
    // never captures a build-time "today".
    if (dateInputRef.current) dateInputRef.current.min = todayISO();
  }, []);

  const update = (field: keyof FormValues) => (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const next = { ...values, [field]: event.target.value };
    setValues(next);

    if (errors[field]) {
      const nextErrors = validate(next);
      setErrors((previous) => ({ ...previous, [field]: nextErrors[field] }));
    }
  };

  const blur = (field: keyof FormValues) => () => {
    const nextErrors = validate(values);
    setErrors((previous) => ({ ...previous, [field]: nextErrors[field] }));
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length === 0) {
      setSubmitted(true);
    }
  };

  if (submitted) {
    const formattedDate = new Date(`${values.date}T12:00:00`).toLocaleDateString("en-US", {
      weekday: "long",
      month: "long",
      day: "numeric",
    });

    return (
      <div className="flex h-full flex-col justify-center rounded-2xl border border-white/10 bg-raised p-8">
        <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-blue-400">
          Request received
        </span>
        <h3 className="mt-4 font-display text-2xl font-medium text-white">
          See you at the showroom, {values.name.trim().split(" ")[0]}.
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-white/60">
          A showroom specialist will confirm your slot for{" "}
          <span className="text-white/90">{formattedDate}</span> by email within one business
          day.
        </p>
        <dl className="mt-6 space-y-2 border-t border-white/10 pt-5 text-sm">
          <div className="flex justify-between gap-6">
            <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/55">
              Contact
            </dt>
            <dd className="text-white/85">{values.email}</dd>
          </div>
          {values.phone ? (
            <div className="flex justify-between gap-6">
              <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/55">
                Phone
              </dt>
              <dd className="tabular-nums text-white/85">{values.phone}</dd>
            </div>
          ) : null}
        </dl>
        <button
          type="button"
          onClick={() => {
            setValues(EMPTY_VALUES);
            setErrors({});
            setSubmitted(false);
          }}
          className="mt-8 min-h-11 self-start rounded-full border border-white/15 px-5 py-2.5 font-mono text-[10px] uppercase tracking-[0.2em] text-white/70 transition hover:border-white/50 hover:text-white active:scale-[0.98]"
        >
          Book another slot
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-2xl border border-white/10 bg-raised p-6 sm:p-8"
    >
      <div className="grid gap-6 sm:grid-cols-2">
        <Field
          id="reservation-name"
          label="Full name"
          error={errors.name}
          className="sm:col-span-2"
        >
          <input
            id="reservation-name"
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Alex Marchetti"
            value={values.name}
            onChange={update("name")}
            onBlur={blur("name")}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "reservation-name-error" : undefined}
            className={INPUT_CLASS}
          />
        </Field>

        <Field id="reservation-email" label="Email" error={errors.email}>
          <input
            id="reservation-email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="alex@example.com"
            value={values.email}
            onChange={update("email")}
            onBlur={blur("email")}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "reservation-email-error" : undefined}
            className={INPUT_CLASS}
          />
        </Field>

        <Field id="reservation-phone" label="Phone (optional)" error={errors.phone}>
          <input
            id="reservation-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder="+1 555 010 2040"
            value={values.phone}
            onChange={update("phone")}
            onBlur={blur("phone")}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "reservation-phone-error" : undefined}
            className={`${INPUT_CLASS} tabular-nums`}
          />
        </Field>

        <Field id="reservation-date" label="Preferred date" error={errors.date}>
          <input
            ref={dateInputRef}
            id="reservation-date"
            name="date"
            type="date"
            value={values.date}
            onChange={update("date")}
            onBlur={blur("date")}
            aria-invalid={Boolean(errors.date)}
            aria-describedby={errors.date ? "reservation-date-error" : undefined}
            className={`${INPUT_CLASS} tabular-nums [color-scheme:dark]`}
          />
        </Field>

        <div className="hidden sm:block" />

        <Field
          id="reservation-notes"
          label="Notes (optional)"
          className="sm:col-span-2"
        >
          <textarea
            id="reservation-notes"
            name="notes"
            rows={3}
            placeholder="Licence class, preferred time, the bike or helmet you would like to see…"
            value={values.notes}
            onChange={update("notes")}
            className={`${INPUT_CLASS} resize-none`}
          />
        </Field>
      </div>

      <div className="mt-7 flex flex-col gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-xs text-[11px] leading-relaxed text-white/50">
          No deposit required. Answers are validated instantly and nothing is sent to a
          server in this concept build.
        </p>
        <button
          type="submit"
          className="min-h-11 rounded-full bg-white px-7 py-3 font-mono text-[10px] uppercase tracking-[0.22em] text-void transition hover:bg-accent hover:text-white active:scale-[0.98] disabled:opacity-50"
        >
          Request a visit
        </button>
      </div>
    </form>
  );
}

function Field({
  id,
  label,
  error,
  className = "",
  children,
}: {
  id: string;
  label: string;
  error?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={className}>
      <label
        htmlFor={id}
        className="mb-2 block font-mono text-[10px] uppercase tracking-[0.2em] text-white/55"
      >
        {label}
      </label>
      {children}
      {error ? (
        <p
          id={`${id}-error`}
          role="alert"
          className="mt-1.5 font-mono text-[10px] tracking-wide text-red-400"
        >
          {error}
        </p>
      ) : null}
    </div>
  );
}
