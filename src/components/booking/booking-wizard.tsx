"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { addDays, format, parseISO } from "date-fns";
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Check,
  CheckCircle2,
  Clock,
  Download,
  Loader2,
  Mail,
  Phone,
  Search,
  ShieldCheck,
  Sparkles,
  User,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { bookAppointmentAction } from "@/app/actions/bookings";
import type { AppointmentRecord, ServiceRecord } from "@/lib/types";
import {
  formatDateInZone,
  formatDateKeyLabel,
  formatDuration,
  formatPrice,
  formatTimeInZone,
  shortReference,
} from "@/lib/format";
import { cn } from "@/lib/utils";

type AvailabilityDay = { date: string; slots: string[] };

type FieldErrors = Partial<
  Record<"customerName" | "customerEmail" | "customerPhone" | "customerNotes", string>
>;

const steps = [
  { number: 1, label: "Style" },
  { number: 2, label: "Date & time" },
  { number: 3, label: "Details" },
  { number: 4, label: "Review" },
];

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phonePattern = /^[+()\d\s.-]{7,30}$/;

function groupSlots(slots: string[], timezone: string) {
  const groups: { label: string; slots: string[] }[] = [
    { label: "Morning", slots: [] },
    { label: "Afternoon", slots: [] },
    { label: "Evening", slots: [] },
  ];
  for (const slot of slots) {
    const hour = Number(formatTimeInZone(slot, timezone, "H"));
    if (hour < 12) groups[0].slots.push(slot);
    else if (hour < 17) groups[1].slots.push(slot);
    else groups[2].slots.push(slot);
  }
  return groups.filter((group) => group.slots.length > 0);
}

function Stepper({ step }: { step: number }) {
  return (
    <ol className="grid grid-cols-4 gap-1 border-b border-border pb-5">
      {steps.map((item) => {
        const state =
          item.number === step
            ? "current"
            : item.number < step
              ? "done"
              : "upcoming";
        return (
          <li key={item.number} className="min-w-0">
            <div
              className={cn(
                "h-0.5 w-full",
                state === "upcoming" ? "bg-border" : "bg-brand",
              )}
            />
            <div className="mt-2.5 flex items-center gap-1.5">
              <span
                className={cn(
                  "flex size-5 items-center justify-center text-[0.58rem] font-semibold",
                  state === "upcoming"
                    ? "bg-muted text-ink-soft"
                    : "bg-brand text-canvas",
                )}
              >
                {state === "done" ? (
                  <Check className="size-3" aria-hidden />
                ) : (
                  item.number
                )}
              </span>
              <span
                className={cn(
                  "truncate text-[0.6rem] font-semibold uppercase tracking-[0.1em] sm:text-[0.64rem]",
                  state === "current" ? "text-ink" : "text-ink-soft",
                )}
              >
                {item.label}
              </span>
            </div>
          </li>
        );
      })}
    </ol>
  );
}

export function BookingWizard({
  services,
  initialServiceId,
  todayDateKey,
  timezone,
}: {
  services: ServiceRecord[];
  initialServiceId?: string;
  todayDateKey: string;
  timezone: string;
}) {
  const [step, setStep] = useState(1);
  const [serviceId, setServiceId] = useState(
    initialServiceId && services.some((service) => service.id === initialServiceId)
      ? initialServiceId
      : "",
  );
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [days, setDays] = useState<AvailabilityDay[]>([]);
  const [loading, setLoading] = useState(false);
  const [availabilityError, setAvailabilityError] = useState("");
  const [dateKey, setDateKey] = useState("");
  const [startAt, setStartAt] = useState("");
  const [windowOffset, setWindowOffset] = useState(0);
  const [form, setForm] = useState({
    customerName: "",
    customerEmail: "",
    customerPhone: "",
    customerNotes: "",
  });
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [acceptedPolicies, setAcceptedPolicies] = useState(false);
  const [policyError, setPolicyError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [appointment, setAppointment] = useState<AppointmentRecord | null>(null);
  const topRef = useRef<HTMLDivElement>(null);

  const service = services.find((item) => item.id === serviceId);
  const categories = useMemo(
    () => ["All", ...Array.from(new Set(services.map((item) => item.category)))],
    [services],
  );
  const filteredServices = useMemo(() => {
    const query = search.trim().toLowerCase();
    return services.filter((item) => {
      const matchesCategory = category === "All" || item.category === category;
      const matchesQuery =
        !query ||
        item.name.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query);
      return matchesCategory && matchesQuery;
    });
  }, [category, search, services]);

  const selectedDay = days.find((day) => day.date === dateKey);
  const availableDays = days.filter((day) => day.slots.length > 0);

  const refreshWindow = useCallback(
    async (serviceIdValue: string, offset: number) => {
      setLoading(true);
      setAvailabilityError("");
      try {
        const from = formatDateKeyOffset(todayDateKey, offset);
        const response = await fetch(
          `/api/availability?serviceId=${encodeURIComponent(serviceIdValue)}&from=${from}&days=28`,
          { cache: "no-store" },
        );
        if (!response.ok) throw new Error("Availability request failed");
        const data = (await response.json()) as { days: AvailabilityDay[] };
        setDays(data.days);
        const first = data.days.find((day) => day.slots.length > 0);
        setDateKey((current) => {
          const stillValid = data.days.some(
            (day) => day.date === current && day.slots.length > 0,
          );
          return stillValid ? current : (first?.date ?? "");
        });
        if (!first) setStartAt("");
      } catch {
        setAvailabilityError(
          "We could not load live availability. Please try again, or call the salon.",
        );
        setDays([]);
      } finally {
        setLoading(false);
      }
    },
    [todayDateKey],
  );

  useEffect(() => {
    if (step !== 2 || !serviceId) return;
    // Availability is a remote system; the refresh sets loading and slots.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void refreshWindow(serviceId, windowOffset);
  }, [refreshWindow, serviceId, step, windowOffset]);

  const goToStep = (next: number) => {
    setStep(next);
    requestAnimationFrame(() => {
      const element = topRef.current;
      if (!element) return;
      const reduce = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      // scroll-mt on the wrapper clears the sticky header at every breakpoint.
      element.scrollIntoView({
        behavior: reduce ? "auto" : "smooth",
        block: "start",
      });
    });
  };

  const validateDetails = () => {
    const errors: FieldErrors = {};
    if (form.customerName.trim().length < 2) {
      errors.customerName = "Enter your full name.";
    }
    if (!emailPattern.test(form.customerEmail.trim())) {
      errors.customerEmail = "Enter a valid email address.";
    }
    if (!phonePattern.test(form.customerPhone.trim())) {
      errors.customerPhone = "Enter a phone number we can reach you on.";
    }
    if (form.customerNotes.length > 1000) {
      errors.customerNotes = "Please use 1,000 characters or fewer.";
    }
    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const submit = async () => {
    if (!service || !startAt) return;
    if (!acceptedPolicies) {
      setPolicyError("Please accept the salon policies to continue.");
      return;
    }
    setPolicyError("");
    setSubmitError("");
    setSubmitting(true);
    try {
      const result = await bookAppointmentAction({
        serviceId: service.id,
        startAt,
        customerName: form.customerName,
        customerEmail: form.customerEmail,
        customerPhone: form.customerPhone,
        customerNotes: form.customerNotes,
      });
      if (!result.ok) {
        setSubmitError(result.error);
        if (result.fieldErrors) {
          setFieldErrors({
            customerName: result.fieldErrors.customerName?.[0],
            customerEmail: result.fieldErrors.customerEmail?.[0],
            customerPhone: result.fieldErrors.customerPhone?.[0],
            customerNotes: result.fieldErrors.customerNotes?.[0],
          });
          if (
            result.fieldErrors.customerName ||
            result.fieldErrors.customerEmail ||
            result.fieldErrors.customerPhone ||
            result.fieldErrors.customerNotes
          ) {
            setStep(3);
          }
        }
        return;
      }
      setAppointment(result.appointment);
      goToStep(5);
    } catch {
      setSubmitError(
        "Something went wrong while confirming. Please try again, or call the salon.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (step === 5 && appointment) {
    return (
      <Confirmation appointment={appointment} timezone={timezone} />
    );
  }

  const summary = (
    <aside className="border border-border bg-card lg:sticky lg:top-32">
      <div className="border-b border-border p-5">
        <p className="eyebrow text-brand">Your appointment</p>
      </div>
      <div className="p-5">
        {service ? (
          <div className="flex gap-3">
            <div className="relative h-20 w-16 shrink-0 overflow-hidden bg-sand">
              <Image
                src={service.imageUrl}
                alt=""
                fill
                sizes="64px"
                className="object-cover"
              />
            </div>
            <div className="min-w-0">
              <p className="font-display text-[1.05rem] leading-tight tracking-[-0.02em] text-ink">
                {service.name}
              </p>
              <p className="mt-1 text-[0.7rem] text-ink-soft">
                {formatDuration(service.durationMinutes)}
              </p>
              <p className="mt-1.5 text-sm font-semibold text-ink">
                {formatPrice(service.priceAmount, service.currencyCode)}
              </p>
            </div>
          </div>
        ) : (
          <p className="text-sm text-ink-soft">
            Choose a style to see the price and appointment time.
          </p>
        )}

        <dl className="mt-5 space-y-2.5 border-t border-border pt-4 text-sm">
          <div className="flex items-start justify-between gap-4">
            <dt className="text-ink-soft">Date</dt>
            <dd className="text-right font-medium text-ink">
              {dateKey ? formatDateKeyLabel(dateKey) : "Not chosen"}
            </dd>
          </div>
          <div className="flex items-start justify-between gap-4">
            <dt className="text-ink-soft">Time</dt>
            <dd className="text-right font-medium text-ink">
              {startAt
                ? formatTimeInZone(startAt, timezone)
                : "Not chosen"}
            </dd>
          </div>
          {startAt && service ? (
            <div className="flex items-start justify-between gap-4">
              <dt className="text-ink-soft">Est. finish</dt>
              <dd className="text-right font-medium text-ink">
                {formatTimeInZone(
                  new Date(
                    new Date(startAt).getTime() +
                      service.durationMinutes * 60_000,
                  ),
                  timezone,
                )}
              </dd>
            </div>
          ) : null}
        </dl>
      </div>
      <div className="border-t border-border bg-canvas/60 p-5">
        <p className="flex items-start gap-2 text-[0.7rem] leading-relaxed text-ink-soft">
          <ShieldCheck className="mt-0.5 size-3.5 shrink-0 text-brand" aria-hidden />
          A $30 non-refundable deposit secures the appointment. The salon will
          arrange it with you; the balance is paid on the day.
        </p>
      </div>
    </aside>
  );

  return (
    <div ref={topRef} className="scroll-mt-32">
      <div className="grid gap-8 lg:grid-cols-[1.55fr_0.85fr] lg:items-start lg:gap-10">
        <div className="min-w-0 border border-border bg-card">
          <div className="p-5 sm:p-6">
            <Stepper step={step} />
          </div>

          <div className="border-t border-border p-5 sm:p-6">
            {step === 1 ? (
              <div>
                <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <h2 className="font-display text-[1.6rem] leading-tight tracking-[-0.03em] text-ink">
                      Choose your style
                    </h2>
                    <p className="mt-1 text-sm text-ink-soft">
                      {services.length} styles. Prices and times are shown for
                      each.
                    </p>
                  </div>
                  <div className="relative w-full sm:w-60">
                    <Search
                      className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-ink-soft"
                      aria-hidden
                    />
                    <Input
                      value={search}
                      onChange={(event) => setSearch(event.target.value)}
                      placeholder="Search styles"
                      aria-label="Search styles"
                      className="h-10 rounded-none border-border bg-canvas pl-9 text-sm"
                    />
                  </div>
                </div>

                <div className="no-scrollbar -mx-5 mt-4 flex gap-1.5 overflow-x-auto px-5 sm:mx-0 sm:flex-wrap sm:px-0">
                  {categories.map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setCategory(item)}
                      aria-pressed={category === item}
                      className={cn(
                        "h-8 shrink-0 border px-3 text-[0.6rem] font-semibold uppercase tracking-[0.1em] transition-colors",
                        category === item
                          ? "border-ink bg-ink text-canvas"
                          : "border-border text-ink-soft hover:border-ink hover:text-ink",
                      )}
                    >
                      {item}
                    </button>
                  ))}
                </div>

                <div
                  role="radiogroup"
                  aria-label="Choose a service"
                  className="mt-4 max-h-[30rem] space-y-2 overflow-y-auto pr-1"
                >
                  {filteredServices.length === 0 ? (
                    <p className="py-8 text-center text-sm text-ink-soft">
                      No styles match that search. Try another word or clear the
                      filter.
                    </p>
                  ) : (
                    filteredServices.map((item) => {
                      const selected = item.id === serviceId;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          role="radio"
                          aria-checked={selected}
                          onClick={() => {
                            setServiceId(item.id);
                            setStartAt("");
                            setDateKey("");
                          }}
                          className={cn(
                            "flex w-full items-center gap-3 border p-2.5 text-left transition-colors sm:p-3",
                            selected
                              ? "border-ink bg-canvas"
                              : "border-border bg-transparent hover:border-ink/40 hover:bg-canvas/60",
                          )}
                        >
                          <div className="relative h-16 w-14 shrink-0 overflow-hidden bg-sand">
                            <Image
                              src={item.imageUrl}
                              alt=""
                              fill
                              sizes="56px"
                              className="object-cover"
                            />
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="text-[0.9rem] font-semibold leading-snug text-ink">
                              {item.name}
                            </p>
                            <p className="mt-0.5 text-[0.66rem] uppercase tracking-[0.08em] text-ink-soft">
                              {item.category} · {formatDuration(item.durationMinutes)}
                            </p>
                          </div>
                          <div className="shrink-0 text-right">
                            <p className="text-sm font-semibold text-ink">
                              {formatPrice(item.priceAmount, item.currencyCode)}
                            </p>
                            <span
                              className={cn(
                                "mt-1.5 inline-flex size-4 items-center justify-center rounded-full border",
                                selected
                                  ? "border-brand bg-brand text-canvas"
                                  : "border-border",
                              )}
                            >
                              {selected ? (
                                <Check className="size-2.5" aria-hidden />
                              ) : null}
                            </span>
                          </div>
                        </button>
                      );
                    })
                  )}
                </div>

                <div className="mt-5 flex flex-col gap-3 border-t border-border pt-5 sm:flex-row sm:justify-end">
                  <Button
                    type="button"
                    disabled={!serviceId}
                    onClick={() => goToStep(2)}
                    className="h-12 rounded-none bg-ink px-6 text-[0.7rem] font-semibold uppercase tracking-[0.12em] text-canvas hover:bg-brand disabled:opacity-40"
                  >
                    Choose date &amp; time
                    <ArrowRight className="size-4" aria-hidden />
                  </Button>
                </div>
              </div>
            ) : null}

            {step === 2 ? (
              <div>
                <div className="flex flex-wrap items-end justify-between gap-3">
                  <div>
                    <h2 className="font-display text-[1.6rem] leading-tight tracking-[-0.03em] text-ink">
                      Pick a date and time
                    </h2>
                    <p className="mt-1 text-sm text-ink-soft">
                      Live availability for {service?.name}.
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => {
                        setWindowOffset((offset) => Math.max(0, offset - 28));
                        setDateKey("");
                        setStartAt("");
                      }}
                      disabled={windowOffset === 0 || loading}
                      className="flex size-9 items-center justify-center border border-border text-ink transition-colors hover:border-ink disabled:opacity-30"
                      aria-label="Previous four weeks"
                    >
                      <ArrowLeft className="size-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setWindowOffset((offset) => offset + 28);
                        setDateKey("");
                        setStartAt("");
                      }}
                      disabled={loading}
                      className="flex size-9 items-center justify-center border border-border text-ink transition-colors hover:border-ink disabled:opacity-30"
                      aria-label="Next four weeks"
                    >
                      <ArrowRight className="size-4" />
                    </button>
                  </div>
                </div>

                <p className="mt-3 text-[0.62rem] font-semibold uppercase tracking-[0.12em] text-ink-soft">
                  {days.length > 0
                    ? `${formatDateKeyLabel(days[0].date)} – ${formatDateKeyLabel(days[days.length - 1].date)}`
                    : "Next four weeks"}
                </p>

                {loading ? (
                  <div className="mt-4 flex items-center gap-2 py-10 text-sm text-ink-soft" aria-live="polite">
                    <Loader2 className="size-4 animate-spin text-brand" aria-hidden />
                    Checking the calendar…
                  </div>
                ) : availabilityError ? (
                  <div className="mt-4 border border-destructive/30 bg-destructive/5 p-4" role="alert">
                    <p className="text-sm text-destructive">{availabilityError}</p>
                    <button
                      type="button"
                      onClick={() => void refreshWindow(serviceId, windowOffset)}
                      className="mt-3 text-[0.66rem] font-semibold uppercase tracking-[0.1em] text-brand underline underline-offset-4"
                    >
                      Try again
                    </button>
                  </div>
                ) : availableDays.length === 0 ? (
                  <div className="mt-4 border border-border bg-canvas/60 p-5">
                    <p className="text-sm leading-relaxed text-ink-soft">
                      There are no open slots in this period. Try the next four
                      weeks, or call the salon and we will find a time.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setWindowOffset((offset) => offset + 28);
                        setDateKey("");
                        setStartAt("");
                      }}
                      className="mt-3 inline-flex h-10 items-center gap-2 border border-ink/20 px-4 text-[0.64rem] font-semibold uppercase tracking-[0.1em] text-ink hover:border-ink"
                    >
                      Look at the next four weeks
                      <ArrowRight className="size-3.5" aria-hidden />
                    </button>
                  </div>
                ) : (
                  <>
                    <div className="no-scrollbar -mx-5 mt-4 flex gap-2 overflow-x-auto px-5 pb-2 sm:mx-0 sm:px-0">
                      {days.map((day) => {
                        const hasSlots = day.slots.length > 0;
                        const selected = day.date === dateKey;
                        return (
                          <button
                            key={day.date}
                            type="button"
                            disabled={!hasSlots}
                            onClick={() => {
                              setDateKey(day.date);
                              setStartAt("");
                            }}
                            aria-pressed={selected}
                            className={cn(
                              "flex w-[4.6rem] shrink-0 flex-col items-center border px-2 py-3 transition-colors",
                              selected
                                ? "border-ink bg-ink text-canvas"
                                : hasSlots
                                  ? "border-border bg-canvas text-ink hover:border-ink"
                                  : "cursor-not-allowed border-border/60 bg-transparent text-ink-soft/40",
                            )}
                          >
                            <span className="text-[0.56rem] font-semibold uppercase tracking-[0.12em] opacity-70">
                              {formatDateKeyLabel(day.date).split(",")[0]}
                            </span>
                            <span className="mt-1 font-display text-[1.5rem] leading-none tracking-[-0.04em]">
                              {parseISO(day.date).getDate()}
                            </span>
                            <span className="mt-1 text-[0.54rem] uppercase tracking-[0.08em] opacity-70">
                              {hasSlots ? `${day.slots.length} times` : "Full"}
                            </span>
                          </button>
                        );
                      })}
                    </div>

                    {selectedDay && selectedDay.slots.length > 0 ? (
                      <div className="mt-4 border-t border-border pt-4">
                        <div className="flex items-center justify-between gap-3">
                          <p className="font-display text-[1.1rem] tracking-[-0.02em] text-ink">
                            {formatDateKeyLabel(selectedDay.date)}
                          </p>
                          <p className="text-[0.6rem] font-semibold uppercase tracking-[0.1em] text-ink-soft">
                            All times {timezone.split("/").pop()?.replace("_", " ")}
                          </p>
                        </div>
                        <div className="mt-3 space-y-4">
                          {groupSlots(selectedDay.slots, timezone).map((group) => (
                            <div key={group.label}>
                              <p className="text-[0.58rem] font-semibold uppercase tracking-[0.14em] text-ink-soft">
                                {group.label}
                              </p>
                              <div className="mt-2 grid grid-cols-3 gap-2 sm:grid-cols-4">
                                {group.slots.map((slot) => {
                                  const selected = slot === startAt;
                                  return (
                                    <button
                                      key={slot}
                                      type="button"
                                      onClick={() => setStartAt(slot)}
                                      aria-pressed={selected}
                                      className={cn(
                                        "h-10 border text-[0.78rem] font-medium tabular-nums transition-colors",
                                        selected
                                          ? "border-brand bg-brand text-canvas"
                                          : "border-border bg-canvas text-ink hover:border-ink",
                                      )}
                                    >
                                      {formatTimeInZone(slot, timezone)}
                                    </button>
                                  );
                                })}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    ) : (
                      <p className="mt-4 border-t border-border pt-4 text-sm text-ink-soft">
                        Select a date with open times.
                      </p>
                    )}
                  </>
                )}

                <div className="mt-6 flex flex-col-reverse gap-2 border-t border-border pt-5 sm:flex-row sm:justify-between">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => goToStep(1)}
                    className="h-12 rounded-none border-border px-5 text-[0.68rem] font-semibold uppercase tracking-[0.1em]"
                  >
                    <ArrowLeft className="size-4" aria-hidden />
                    Back to styles
                  </Button>
                  <Button
                    type="button"
                    disabled={!startAt}
                    onClick={() => goToStep(3)}
                    className="h-12 rounded-none bg-ink px-6 text-[0.7rem] font-semibold uppercase tracking-[0.12em] text-canvas hover:bg-brand disabled:opacity-40"
                  >
                    Add your details
                    <ArrowRight className="size-4" aria-hidden />
                  </Button>
                </div>
              </div>
            ) : null}

            {step === 3 ? (
              <form
                onSubmit={(event) => {
                  event.preventDefault();
                  if (validateDetails()) goToStep(4);
                }}
                noValidate
              >
                <h2 className="font-display text-[1.6rem] leading-tight tracking-[-0.03em] text-ink">
                  Your details
                </h2>
                <p className="mt-1 text-sm text-ink-soft">
                  No account needed. We only use these details for this
                  appointment.
                </p>

                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <Label htmlFor="customerName" className="text-[0.62rem] font-semibold uppercase tracking-[0.12em] text-ink-soft">
                      Full name
                    </Label>
                    <Input
                      id="customerName"
                      autoComplete="name"
                      value={form.customerName}
                      onChange={(event) =>
                        setForm((current) => ({ ...current, customerName: event.target.value }))
                      }
                      aria-invalid={Boolean(fieldErrors.customerName)}
                      aria-describedby={fieldErrors.customerName ? "customerName-error" : undefined}
                      className="mt-1.5 h-11 rounded-none border-border bg-canvas text-sm"
                      placeholder="First and last name"
                    />
                    {fieldErrors.customerName ? (
                      <p id="customerName-error" className="mt-1.5 text-xs text-destructive">
                        {fieldErrors.customerName}
                      </p>
                    ) : null}
                  </div>

                  <div>
                    <Label htmlFor="customerEmail" className="text-[0.62rem] font-semibold uppercase tracking-[0.12em] text-ink-soft">
                      Email
                    </Label>
                    <Input
                      id="customerEmail"
                      type="email"
                      autoComplete="email"
                      value={form.customerEmail}
                      onChange={(event) =>
                        setForm((current) => ({ ...current, customerEmail: event.target.value }))
                      }
                      aria-invalid={Boolean(fieldErrors.customerEmail)}
                      aria-describedby={fieldErrors.customerEmail ? "customerEmail-error" : undefined}
                      className="mt-1.5 h-11 rounded-none border-border bg-canvas text-sm"
                      placeholder="you@example.com"
                    />
                    {fieldErrors.customerEmail ? (
                      <p id="customerEmail-error" className="mt-1.5 text-xs text-destructive">
                        {fieldErrors.customerEmail}
                      </p>
                    ) : null}
                  </div>

                  <div>
                    <Label htmlFor="customerPhone" className="text-[0.62rem] font-semibold uppercase tracking-[0.12em] text-ink-soft">
                      Phone
                    </Label>
                    <Input
                      id="customerPhone"
                      type="tel"
                      autoComplete="tel"
                      value={form.customerPhone}
                      onChange={(event) =>
                        setForm((current) => ({ ...current, customerPhone: event.target.value }))
                      }
                      aria-invalid={Boolean(fieldErrors.customerPhone)}
                      aria-describedby={fieldErrors.customerPhone ? "customerPhone-error" : undefined}
                      className="mt-1.5 h-11 rounded-none border-border bg-canvas text-sm"
                      placeholder="(862) 000-0000"
                    />
                    {fieldErrors.customerPhone ? (
                      <p id="customerPhone-error" className="mt-1.5 text-xs text-destructive">
                        {fieldErrors.customerPhone}
                      </p>
                    ) : null}
                  </div>

                  <div className="sm:col-span-2">
                    <Label htmlFor="customerNotes" className="text-[0.62rem] font-semibold uppercase tracking-[0.12em] text-ink-soft">
                      Notes <span className="font-normal normal-case tracking-normal text-ink-soft/70">(optional)</span>
                    </Label>
                    <Textarea
                      id="customerNotes"
                      value={form.customerNotes}
                      onChange={(event) =>
                        setForm((current) => ({ ...current, customerNotes: event.target.value }))
                      }
                      rows={4}
                      maxLength={1000}
                      aria-invalid={Boolean(fieldErrors.customerNotes)}
                      aria-describedby={fieldErrors.customerNotes ? "customerNotes-error" : undefined}
                      className="mt-1.5 min-h-24 rounded-none border-border bg-canvas text-sm"
                      placeholder="Reference photo, preferred length, colour, your child's age — anything we should know."
                    />
                    <div className="mt-1 flex justify-between gap-3">
                      {fieldErrors.customerNotes ? (
                        <p id="customerNotes-error" className="text-xs text-destructive">
                          {fieldErrors.customerNotes}
                        </p>
                      ) : (
                        <span className="text-[0.68rem] text-ink-soft">
                          Hair is not included unless stated.
                        </span>
                      )}
                      <span className="text-[0.68rem] tabular-nums text-ink-soft/70">
                        {form.customerNotes.length}/1000
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex flex-col-reverse gap-2 border-t border-border pt-5 sm:flex-row sm:justify-between">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => goToStep(2)}
                    className="h-12 rounded-none border-border px-5 text-[0.68rem] font-semibold uppercase tracking-[0.1em]"
                  >
                    <ArrowLeft className="size-4" aria-hidden />
                    Back
                  </Button>
                  <Button
                    type="submit"
                    className="h-12 rounded-none bg-ink px-6 text-[0.7rem] font-semibold uppercase tracking-[0.12em] text-canvas hover:bg-brand"
                  >
                    Review booking
                    <ArrowRight className="size-4" aria-hidden />
                  </Button>
                </div>
              </form>
            ) : null}

            {step === 4 ? (
              <div>
                <h2 className="font-display text-[1.6rem] leading-tight tracking-[-0.03em] text-ink">
                  Review &amp; confirm
                </h2>
                <p className="mt-1 text-sm text-ink-soft">
                  One last look before we save your appointment.
                </p>

                {service && startAt ? (
                  <div className="mt-5 flex flex-col gap-3 border border-border bg-canvas/60 p-4 sm:flex-row sm:items-center">
                    <div className="relative h-24 w-20 shrink-0 overflow-hidden bg-sand">
                      <Image
                        src={service.imageUrl}
                        alt=""
                        fill
                        sizes="80px"
                        className="object-cover"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="font-display text-[1.2rem] leading-tight tracking-[-0.02em] text-ink">
                        {service.name}
                      </p>
                      <p className="mt-1 text-sm text-ink-soft">
                        {formatDateInZone(startAt, timezone)} ·{" "}
                        {formatTimeInZone(startAt, timezone)}
                      </p>
                      <p className="mt-1 text-[0.72rem] text-ink-soft">
                        {formatDuration(service.durationMinutes)} estimated ·{" "}
                        {formatPrice(service.priceAmount, service.currencyCode)}
                      </p>
                    </div>
                  </div>
                ) : null}

                <dl className="mt-4 divide-y divide-border border-y border-border text-sm">
                  <div className="flex gap-4 py-3">
                    <dt className="flex w-24 shrink-0 items-center gap-2 text-ink-soft">
                      <User className="size-3.5 text-brand" aria-hidden /> Name
                    </dt>
                    <dd className="text-ink">{form.customerName}</dd>
                  </div>
                  <div className="flex gap-4 py-3">
                    <dt className="flex w-24 shrink-0 items-center gap-2 text-ink-soft">
                      <Mail className="size-3.5 text-brand" aria-hidden /> Email
                    </dt>
                    <dd className="min-w-0 break-all text-ink">{form.customerEmail}</dd>
                  </div>
                  <div className="flex gap-4 py-3">
                    <dt className="flex w-24 shrink-0 items-center gap-2 text-ink-soft">
                      <Phone className="size-3.5 text-brand" aria-hidden /> Phone
                    </dt>
                    <dd className="text-ink">{form.customerPhone}</dd>
                  </div>
                  {form.customerNotes ? (
                    <div className="flex gap-4 py-3">
                      <dt className="w-24 shrink-0 text-ink-soft">Notes</dt>
                      <dd className="whitespace-pre-wrap text-ink">{form.customerNotes}</dd>
                    </div>
                  ) : null}
                </dl>

                <label className="mt-5 flex cursor-pointer items-start gap-3 border border-border bg-canvas/60 p-4">
                  <input
                    type="checkbox"
                    checked={acceptedPolicies}
                    onChange={(event) => {
                      setAcceptedPolicies(event.target.checked);
                      if (event.target.checked) setPolicyError("");
                    }}
                    className="mt-0.5 size-4 accent-[#a34b2a]"
                  />
                  <span className="text-[0.78rem] leading-relaxed text-ink-soft">
                    I understand a $30 non-refundable deposit is required to
                    secure this appointment, that the balance is paid on the day,
                    and that the appointment must be confirmed 24 hours ahead. I
                    accept the{" "}
                    <Link href="/policies" target="_blank" className="text-brand underline underline-offset-2">
                      salon policies
                    </Link>
                    .
                  </span>
                </label>
                {policyError ? (
                  <p className="mt-2 text-xs text-destructive" role="alert">
                    {policyError}
                  </p>
                ) : null}

                {submitError ? (
                  <div className="mt-4 border border-destructive/30 bg-destructive/5 p-4" role="alert">
                    <p className="text-sm text-destructive">{submitError}</p>
                  </div>
                ) : null}

                <div className="mt-6 flex flex-col-reverse gap-2 border-t border-border pt-5 sm:flex-row sm:justify-between">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => goToStep(3)}
                    className="h-12 rounded-none border-border px-5 text-[0.68rem] font-semibold uppercase tracking-[0.1em]"
                  >
                    <ArrowLeft className="size-4" aria-hidden />
                    Edit details
                  </Button>
                  <Button
                    type="button"
                    onClick={() => void submit()}
                    disabled={submitting}
                    className="h-12 rounded-none bg-brand px-6 text-[0.7rem] font-semibold uppercase tracking-[0.12em] text-canvas hover:bg-brand-deep disabled:opacity-60"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="size-4 animate-spin" aria-hidden />
                        Confirming…
                      </>
                    ) : (
                      <>
                        Confirm appointment
                        <Check className="size-4" aria-hidden />
                      </>
                    )}
                  </Button>
                </div>
                <p className="mt-3 text-center text-[0.66rem] leading-relaxed text-ink-soft sm:text-right">
                  You will receive a confirmation email. The salon will follow up
                  about the deposit.
                </p>
              </div>
            ) : null}
          </div>
        </div>

        <div>{summary}</div>
      </div>
    </div>
  );
}

function formatDateKeyOffset(todayKey: string, offset: number) {
  return format(addDays(parseISO(`${todayKey}T12:00:00`), offset), "yyyy-MM-dd");
}

function Confirmation({
  appointment,
  timezone,
}: {
  appointment: AppointmentRecord;
  timezone: string;
}) {
  const duration = Math.round(
    (new Date(appointment.endAt).getTime() -
      new Date(appointment.startAt).getTime()) /
      60000,
  );

  const downloadCalendar = () => {
    const stamp = (value: string) =>
      new Date(value).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
    const ics = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Joyful Joy African Hair Braiding//Booking//EN",
      "BEGIN:VEVENT",
      `UID:${appointment.id}`,
      `DTSTAMP:${stamp(new Date().toISOString())}`,
      `DTSTART:${stamp(appointment.startAt)}`,
      `DTEND:${stamp(appointment.endAt)}`,
      `SUMMARY:${appointment.serviceNameSnapshot} — Joyful Joy`,
      "LOCATION:East Orange\\, New Jersey",
      `DESCRIPTION:Reference ${shortReference(appointment.id)}. A $30 non-refundable deposit secures this appointment.`,
      "END:VEVENT",
      "END:VCALENDAR",
    ].join("\r\n");
    const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `joyful-joy-${shortReference(appointment.id)}.ics`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="mx-auto max-w-2xl">
      <div className="border border-border bg-card">
        <div className="border-b border-border p-6 text-center sm:p-10">
          <span className="mx-auto flex size-14 items-center justify-center rounded-full bg-brand/10 text-brand">
            <CheckCircle2 className="size-7" aria-hidden />
          </span>
          <p className="eyebrow mt-5 text-brand">Appointment confirmed</p>
          <h2 className="mt-2 font-display text-[2rem] leading-tight tracking-[-0.04em] text-ink sm:text-[2.5rem]">
            Your chair is booked.
          </h2>
          <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-ink-soft">
            A confirmation is on its way to{" "}
            <span className="font-medium text-ink">{appointment.customerEmail}</span>.
            Keep the reference below — it makes any change easier.
          </p>
          <p className="mt-4 inline-flex items-center gap-2 border border-border bg-canvas px-3 py-1.5 text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-ink">
            <Sparkles className="size-3.5 text-brand" aria-hidden />
            {shortReference(appointment.id)}
          </p>
        </div>

        <div className="p-6 sm:p-8">
          <dl className="grid gap-x-6 gap-y-4 sm:grid-cols-2">
            {[
              ["Style", appointment.serviceNameSnapshot],
              ["When", formatDateInZone(appointment.startAt, timezone)],
              ["Time", formatTimeInZone(appointment.startAt, timezone)],
              ["Estimated finish", formatTimeInZone(appointment.endAt, timezone)],
              [
                "Price",
                formatPrice(appointment.priceSnapshot, appointment.currencySnapshot),
              ],
              ["Estimated time", formatDuration(duration)],
            ].map(([label, value]) => (
              <div key={label} className="border-t border-border pt-3">
                <dt className="text-[0.6rem] font-semibold uppercase tracking-[0.13em] text-ink-soft">
                  {label}
                </dt>
                <dd className="mt-1 text-sm font-medium text-ink">{value}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-6 space-y-3 border border-border bg-canvas/60 p-4 text-[0.8rem] leading-relaxed text-ink-soft">
            <p className="flex items-start gap-2">
              <Clock className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden />
              A $30 non-refundable deposit secures this appointment. The salon
              will contact you about it; the remaining balance is paid on the day.
            </p>
            <p className="flex items-start gap-2">
              <Mail className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden />
              Please confirm the appointment at least 24 hours ahead when the
              salon sends your reminder. If you need to reschedule, call as soon
              as you can.
            </p>
          </div>

          <div className="mt-6 flex flex-col gap-2 sm:flex-row">
            <button
              type="button"
              onClick={downloadCalendar}
              className="inline-flex h-11 flex-1 items-center justify-center gap-2 border border-ink/20 px-4 text-[0.66rem] font-semibold uppercase tracking-[0.11em] text-ink transition-colors hover:border-ink hover:bg-canvas"
            >
              <Download className="size-4" aria-hidden />
              Add to calendar
            </button>
            <Link
              href="/services"
              className="inline-flex h-11 flex-1 items-center justify-center gap-2 bg-ink px-4 text-[0.66rem] font-semibold uppercase tracking-[0.11em] text-canvas transition-colors hover:bg-brand"
            >
              <CalendarDays className="size-4" aria-hidden />
              Back to the menu
            </Link>
          </div>
          <p className="mt-4 text-center text-[0.66rem] text-ink-soft">
            Need to change something? Call the salon — have your reference ready.
          </p>
        </div>
      </div>
    </div>
  );
}
