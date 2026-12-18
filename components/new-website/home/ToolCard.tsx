"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import { ArrowRight, Plane, Radar, Ship, Truck } from "lucide-react";

import { Input } from "@/components/ui/input";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldSet,
} from "@/components/ui/field";
import {
  trackSchema,
  quoteSchema,
  type TrackForm,
  type QuoteForm,
} from "@/lib/schemas/homepageSchemas";

type Tab = "track" | "quote";

const TABS: { key: Tab; label: string }[] = [
  { key: "track", label: "Track a shipment" },
  { key: "quote", label: "Quick quote" },
];

const MODES = [
  { value: "Air freight", label: "Air", Icon: Plane },
  { value: "Ocean freight", label: "Ocean", Icon: Ship },
  { value: "Road freight", label: "Road", Icon: Truck },
] as const;

const INPUT_CLS =
  "h-auto rounded-ctl border-border bg-white px-3.5 py-3 text-[15px] shadow-none " +
  "focus-visible:border-primary focus-visible:ring-0 focus:border-primary " +
  "aria-invalid:border-primary-red aria-invalid:ring-primary-red/15";

export function ToolCard() {
  const [tab, setTab] = useState<Tab>("track");
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const current = TABS.findIndex((t) => t.key === tab);
    const next =
      e.key === "ArrowRight"
        ? (current + 1) % TABS.length
        : (current - 1 + TABS.length) % TABS.length;
    setTab(TABS[next].key);
    tabRefs.current[next]?.focus();
  };

  return (
    <div className="relative overflow-hidden rounded-[22px] bg-white text-brand-black shadow-hero ring-1 ring-white/40">
      <div className="px-6 pt-4">
        <span className="inline-flex items-center gap-2 text-xs font-semibold text-brand-gray">
          <span className="size-2 rounded-full bg-[#35D07F] shadow-[0_0_0_4px_rgba(53,208,127,.18)]" />
          Connected to our booking engine
        </span>
      </div>

      {/* Tabs strip */}
      <div
        role="tablist"
        aria-label="Booking tools"
        onKeyDown={onKeyDown}
        className="relative mx-6 mt-3 grid grid-cols-2 rounded-xl bg-background-screen p-1"
      >
        {/* Single sliding ink — always mounted, positioned by `left` */}
        <motion.span
          aria-hidden
          className="pointer-events-none absolute bottom-1 top-1 z-0 w-[calc(50%_-_4px)] rounded-lg bg-white shadow-[0_2px_8px_rgba(15,18,38,.1)]"
          initial={false}
          animate={{ left: tab === "track" ? 4 : "50%" }}
          transition={{ type: "spring", bounce: 0.2, duration: 0.4 }}
        />

        {TABS.map((t, i) => {
          const active = tab === t.key;
          return (
            <button
              key={t.key}
              ref={(el) => {
                tabRefs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`tool-tab-${t.key}`}
              aria-selected={active}
              aria-controls={`tool-panel-${t.key}`}
              tabIndex={active ? 0 : -1}
              onClick={() => setTab(t.key)}
              className={`relative z-10 rounded-lg py-2.5 text-[14.5px] font-semibold transition-colors ${
                active
                  ? "text-brand-black"
                  : "text-brand-gray hover:text-brand-black"
              }`}
            >
              {t.label}
            </button>
          );
        })}
      </div>

      {/* Panels */}
      <div className="px-6 pb-6 pt-5">
        {tab === "track" ? (
          <div
            key="track"
            role="tabpanel"
            id="tool-panel-track"
            aria-labelledby="tool-tab-track"
            className="animate-in fade-in slide-in-from-bottom-1 duration-200"
          >
            <TrackPanel />
          </div>
        ) : (
          <div
            key="quote"
            role="tabpanel"
            id="tool-panel-quote"
            aria-labelledby="tool-tab-quote"
            className="animate-in fade-in slide-in-from-bottom-1 duration-200"
          >
            <QuotePanel />
          </div>
        )}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Track panel                                                         */
/* ------------------------------------------------------------------ */

function TrackPanel() {
  const router = useRouter();

  const form = useForm<TrackForm>({
    resolver: zodResolver(trackSchema),
    defaultValues: { trk: "" },
  });

  return (
    <form
      onSubmit={form.handleSubmit((d) =>
        router.push(`/track-shipment?id=${encodeURIComponent(d.trk)}`),
      )}
      noValidate
    >
      <FieldGroup>
        <Controller
          name="trk"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel
                htmlFor={field.name}
                className="text-[13px] font-semibold text-brand-gray"
              >
                Tracking number
              </FieldLabel>

              <div className="relative">
                <Radar className="pointer-events-none absolute left-3.5 top-3.5 size-[18px] text-muted-foreground" />
                <Input
                  {...field}
                  id={field.name}
                  autoComplete="off"
                  placeholder="e.g. CGL-240198"
                  aria-invalid={fieldState.invalid}
                  className={`${INPUT_CLS} pl-11`}
                />
              </div>

              {fieldState.invalid && (
                <FieldError
                  errors={[fieldState.error]}
                  className="text-[13px] text-primary-red"
                />
              )}
            </Field>
          )}
        />
      </FieldGroup>

      <button type="submit" className="btn btn-brand btn-block mt-3.5">
        Track shipment <ArrowRight />
      </button>

      {/* Static preview strip — prototype parity */}
      <div className="relative mt-5 grid grid-cols-4">
        <div className="pointer-events-none absolute inset-x-[12%] top-[6px] h-0.5 bg-gradient-to-r from-primary-red from-62% to-border" />
        {(
          [
            { label: "Booked", state: "done" },
            { label: "Received", state: "done" },
            { label: "In transit", state: "now" },
            { label: "Delivered", state: "todo" },
          ] as const
        ).map((s) => (
          <div
            key={s.label}
            className="relative text-center text-[12px] font-medium"
          >
            <i
              className={`mx-auto mb-2 block size-3.5 rounded-full border-2 ${
                s.state === "done"
                  ? "border-primary-red bg-primary-red"
                  : s.state === "now"
                    ? "border-primary-red bg-white ring-[5px] ring-primary-red/15"
                    : "border-border bg-white"
              }`}
            />
            <span
              className={
                s.state === "todo"
                  ? "text-muted-foreground"
                  : "text-brand-black"
              }
            >
              {s.label}
            </span>
          </div>
        ))}
      </div>

      <p className="mt-3 text-center text-[13px] text-muted-foreground">
        Follow each update from pickup to delivery.
      </p>
    </form>
  );
}

/* ------------------------------------------------------------------ */
/* Quote panel                                                         */
/* ------------------------------------------------------------------ */

function QuotePanel() {
  const router = useRouter();

  const form = useForm<QuoteForm>({
    resolver: zodResolver(quoteSchema),
    defaultValues: { mode: "Air freight", from: "", to: "", kg: "" },
  });

  const onSubmit = (d: QuoteForm) => {
    const params = new URLSearchParams({
      mode: d.mode,
      from: d.from,
      to: d.to,
      kg: String(Number(d.kg)), // "050" → "50", "50.5" → "50.5"
    });
    router.push(`/estimate?${params}`);
  };

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} noValidate>
      {/* Mode picker — RadioGroup inside Controller, per current docs */}
      <Controller
        name="mode"
        control={form.control}
        render={({ field, fieldState }) => (
          <FieldSet className="mb-3.5">
            <RadioGroup
              name={field.name}
              value={field.value}
              onValueChange={field.onChange}
              aria-invalid={fieldState.invalid}
              className="grid grid-cols-3 gap-2"
            >
              {MODES.map((m) => (
                <FieldLabel
                  key={m.value}
                  htmlFor={`mode-${m.value}`}
                  className="relative flex flex-col p-0.5 justify-center cursor-pointer has-[[data-state=checked]]:text-primary has-[[data-state=checked]]:border-transparent"
                >
                  <Field
                    orientation="horizontal"
                    data-invalid={fieldState.invalid}
                    className="m-0 border-0 p-3! flex flex-col rounded-md has-[[data-state=checked]]:border has-[[data-state=checked]]:border-primary/90"
                  >
                    <RadioGroupItem
                      value={m.value}
                      id={`mode-${m.value}`}
                      aria-invalid={fieldState.invalid}
                      className="peer sr-only hidden"
                    />

                    <m.Icon className="size-[22px]" />
                    {m.label}
                  </Field>
                </FieldLabel>
              ))}
            </RadioGroup>

            {fieldState.invalid && (
              <FieldError
                errors={[fieldState.error]}
                className="text-[13px] text-primary-red"
              />
            )}
          </FieldSet>
        )}
      />

      {/* From / To */}
      <FieldGroup className="grid grid-cols-2 gap-3">
        <Controller
          name="from"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel
                htmlFor={field.name}
                className="text-[13px] font-semibold text-brand-gray"
              >
                From
              </FieldLabel>
              <Input
                {...field}
                id={field.name}
                placeholder="Lagos, Nigeria"
                aria-invalid={fieldState.invalid}
                className={INPUT_CLS}
              />
              {fieldState.invalid && (
                <FieldError
                  errors={[fieldState.error]}
                  className="text-[13px] text-primary-red"
                />
              )}
            </Field>
          )}
        />

        <Controller
          name="to"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel
                htmlFor={field.name}
                className="text-[13px] font-semibold text-brand-gray"
              >
                To
              </FieldLabel>
              <Input
                {...field}
                id={field.name}
                placeholder="Accra, Ghana"
                aria-invalid={fieldState.invalid}
                className={INPUT_CLS}
              />
              {fieldState.invalid && (
                <FieldError
                  errors={[fieldState.error]}
                  className="text-[13px] text-primary-red"
                />
              )}
            </Field>
          )}
        />
      </FieldGroup>

      {/* Weight */}
      <Controller
        name="kg"
        control={form.control}
        render={({ field, fieldState }) => (
          <Field data-invalid={fieldState.invalid} className="mt-3.5">
            <FieldLabel
              htmlFor={field.name}
              className="text-[13px] font-semibold text-brand-gray"
            >
              Weight (kg)
            </FieldLabel>
            <Input
              type="number"
              inputMode="decimal"
              step="any"
              placeholder="50"
              {...field}
              id={field.name}
              aria-invalid={fieldState.invalid}
              className={INPUT_CLS}
            />
            {fieldState.invalid && (
              <FieldError
                errors={[fieldState.error]}
                className="text-[13px] text-primary-red"
              />
            )}
          </Field>
        )}
      />

      <button type="submit" className="btn btn-brand btn-block mt-3.5">
        See live price <ArrowRight />
      </button>

      <p className="mt-3 text-center text-[13px] text-muted-foreground">
        Opens our estimate page with live rates.
      </p>
    </form>
  );
}
