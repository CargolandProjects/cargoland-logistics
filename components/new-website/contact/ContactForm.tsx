// components/ContactForm.tsx
"use client";

import { useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight } from "lucide-react";

import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { contactSchema, type ContactForm } from "@/lib/schemas/homepageSchemas";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
// import { submitContact } from "@/app/actions/contact";

const TOPICS = [
  "A quote or booking",
  "Customs clearing",
  "Warehousing",
  "Airline partnership",
  "A delayed or lost shipment",
  "Something else",
] as const;

const INPUT_CLS =
  "h-auto w-full rounded-[12px] border border-border bg-white px-[14px] py-[13px] text-[15px] text-brand-black transition-[border-color,box-shadow] duration-200 focus:border-secondary focus:outline-none focus:ring-4 focus:ring-secondary/10 aria-invalid:border-primary-red";

const FIELD_CLS = "mb-[14px] flex flex-col gap-0";
const LABEL_CLS = "mb-[7px] text-[13px] font-semibold text-gray-600";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sent" | "error">("idle");

  const form = useForm<ContactForm>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      topic: "A quote or booking",
      name: "",
      company: "",
      email: "",
      phone: "",
      msg: "",
    },
  });

  const onSubmit = async (data: ContactForm) => {
    // console.log("Contact firn data:", data);
    setStatus("idle");
    // const res = await submitContact(data);
    // if (res.ok) {
    //   setStatus("sent");
    //   form.reset();
    // } else {
    //   setStatus("error");
    // }
  };

  return (
    <form
      onSubmit={form.handleSubmit(onSubmit)}
      noValidate
      className="rounded-[24px] border border-border bg-white p-9 shadow-card"
    >
      <h3 className="mb-[22px] font-heading text-2xl font-bold leading-[1.3] tracking-[-.01em]">
        Send us a message
      </h3>

      {/* Topic */}
      <Controller
        name="topic"
        control={form.control}
        render={({ field, fieldState }) => (
          <Field className={FIELD_CLS} data-invalid={fieldState.invalid}>
            <FieldLabel htmlFor={field.name} className={LABEL_CLS}>
              I&apos;m asking about
            </FieldLabel>

            <Select value={field.value} onValueChange={field.onChange}>
              <SelectTrigger
                id={field.name}
                aria-invalid={fieldState.invalid}
                className={
                  INPUT_CLS +
                  " h-auto data-[size=default]:h-auto [&>span]:line-clamp-1"
                }
              >
                <SelectValue placeholder="Choose a topic" />
              </SelectTrigger>

              <SelectContent>
                {TOPICS.map((t) => (
                  <SelectItem key={t} value={t}>
                    {t}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
          </Field>
        )}
      />

      <div className="grid grid-cols-1 gap-0 min-[601px]:grid-cols-2 min-[601px]:gap-3">
        <Controller
          name="name"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field className={FIELD_CLS} data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor={field.name} className={LABEL_CLS}>
                Name
              </FieldLabel>
              <input
                {...field}
                id={field.name}
                aria-invalid={fieldState.invalid}
                className={INPUT_CLS}
              />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />
        <Controller
          name="company"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field className={FIELD_CLS} data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor={field.name} className={LABEL_CLS}>
                Company
              </FieldLabel>
              <input
                {...field}
                id={field.name}
                aria-invalid={fieldState.invalid}
                className={INPUT_CLS}
              />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />
      </div>

      <div className="grid grid-cols-1 gap-0 min-[601px]:grid-cols-2 min-[601px]:gap-3">
        <Controller
          name="email"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field className={FIELD_CLS} data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor={field.name} className={LABEL_CLS}>
                Email
              </FieldLabel>
              <input
                {...field}
                id={field.name}
                type="email"
                aria-invalid={fieldState.invalid}
                className={INPUT_CLS}
              />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />
        <Controller
          name="phone"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field className={FIELD_CLS} data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor={field.name} className={LABEL_CLS}>
                Phone
              </FieldLabel>
              <input
                {...field}
                id={field.name}
                aria-invalid={fieldState.invalid}
                className={INPUT_CLS}
              />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />
      </div>

      <Controller
        name="msg"
        control={form.control}
        render={({ field, fieldState }) => (
          <Field className={FIELD_CLS} data-invalid={fieldState.invalid}>
            <FieldLabel htmlFor={field.name} className={LABEL_CLS}>
              Message
            </FieldLabel>
            <textarea
              {...field}
              id={field.name}
              rows={4}
              aria-invalid={fieldState.invalid}
              className={INPUT_CLS}
            />
            {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
          </Field>
        )}
      />

      <button
        type="submit"
        disabled={form.formState.isSubmitting}
        className="btn btn-brand btn-block disabled:opacity-60"
      >
        {form.formState.isSubmitting ? "Sending…" : "Send message"}{" "}
        <ArrowRight />
      </button>

      <p
        role="status"
        aria-live="polite"
        className="mt-3 text-center text-[13px] text-gray-500"
      >
        {status === "sent" && "Thanks — we'll reply within one working day."}
        {status === "error" &&
          "Something went wrong. Please try again or call us."}
      </p>
    </form>
  );
}
