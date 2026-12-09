"use client";

import { useState, type FormEvent } from "react";
import { getContent, type Locale } from "@/lib/i18n";
import { GlassInput, GlassLayer, type GlassOptics } from "@/components/liquid-glass";
import Button from "./Button";
import Icon from "./Icon";

type Errors = Record<string, string>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// On the dark page the fields are a lighter pane with a faint white rim, so they stand off the ground.
const FIELD_DARK: GlassOptics = {
  dark: { tint: 0.6, tintColor: "#26262a", borderColor: "#ffffff", borderAlpha: 0.16 },
};

// The message box wears the same frosted glass as GlassInput (same optics values).
const FIELD_GLASS: GlassOptics = {
  outlineColor: "#000000",
  outlineAlpha: 0.13,
  outlineWidth: 0.85,
  inner: 0.25,
  reflection: 0.25,
  caustic: 0.25,
  rim: 0.75,
  mirror: 0.25,
  saturation: 2,
  shadow: 1.74,
  shadowSoftness: 4.17,
  shadowOffset: 1.82,
  shadowFlush: true,
  ...FIELD_DARK,
};

type Validation = {
  nameRequired: string;
  nameTooShort: string;
  emailRequired: string;
  emailInvalid: string;
  messageRequired: string;
  messageTooShort: string;
};

function validate(
  values: Record<string, string>,
  v: Validation,
): Errors {
  const errors: Errors = {};
  const name = (values.name ?? "").trim();
  const email = (values.email ?? "").trim();
  const message = (values.message ?? "").trim();

  if (!name) errors.name = v.nameRequired;
  else if (name.length < 2) errors.name = v.nameTooShort;

  if (!email) errors.email = v.emailRequired;
  else if (!EMAIL_RE.test(email)) errors.email = v.emailInvalid;

  if (!message) errors.message = v.messageRequired;
  else if (message.length < 10) errors.message = v.messageTooShort;

  return errors;
}

export default function ContactForm({ locale }: { locale: Locale }) {
  const { fields, submitLabel, validation } = getContent(locale).contact.form;
  const [errors, setErrors] = useState<Errors>({});

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    const form = e.currentTarget;
    const data = new FormData(form);
    const values: Record<string, string> = {};
    fields.forEach((f) => {
      values[f.id] = String(data.get(f.id) ?? "");
    });

    const nextErrors = validate(values, validation);
    if (Object.keys(nextErrors).length > 0) {
      e.preventDefault();
      setErrors(nextErrors);
      const firstInvalid = form.querySelector<HTMLElement>(
        `[name="${Object.keys(nextErrors)[0]}"]`,
      );
      firstInvalid?.focus();
    }
  }

  function clearError(id: string) {
    setErrors((prev) => {
      if (!prev[id]) return prev;
      const next = { ...prev };
      delete next[id];
      return next;
    });
  }

  return (
    <form
      className="space-y-6 max-w-[640px]"
      action="https://api.web3forms.com/submit"
      method="POST"
      noValidate
      onSubmit={handleSubmit}
    >
      <input
        type="hidden"
        name="access_key"
        value="9a7a3209-df37-44e6-af76-988488877d24"
      />
      <input
        type="hidden"
        name="apikey"
        value="9a7a3209-df37-44e6-af76-988488877d24"
      />
      <input
        type="hidden"
        name="redirect"
        value="https://web3forms.com/success"
      />
      {fields.map((field) => {
        const error = errors[field.id];
        const errorId = `${field.id}-error`;
        const shared = {
          id: field.id,
          name: field.id,
          placeholder: field.placeholder,
          "aria-invalid": error ? (true as const) : undefined,
          "aria-describedby": error ? errorId : undefined,
        };
        const prompt = (
          <span aria-hidden="true" className={`font-mono ${error ? "text-(--error)" : "text-accent"}`}>
            {field.prompt}
          </span>
        );
        return (
          <div key={field.id} className="flex flex-col">
            <label className="text-sm font-medium text-on-surface mb-2" htmlFor={field.id}>
              {field.label}
            </label>
            {field.type === "textarea" ? (
              // GlassInput is single-line, so the message box is built on the glass layer itself.
              <div
                data-glass-host=""
                className="relative flex items-start gap-2 rounded-3xl px-[18px] py-3 text-[16px] cursor-text border border-black/10 bg-white/70 text-neutral-900 backdrop-blur-md dark:border-white/15 dark:bg-neutral-900/70 dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900"
              >
                <GlassLayer material="clear" tint={0.74} blur={3.5} swell={false} optics={FIELD_GLASS} />
                <span className="opacity-60 select-none">{prompt}</span>
                <textarea
                  {...shared}
                  rows={field.rows}
                  onChange={() => clearError(field.id)}
                  className="flex-1 min-w-0 resize-none bg-transparent font-medium focus-visible:outline-none! placeholder:font-normal placeholder:text-current/50"
                />
              </div>
            ) : (
              <GlassInput
                {...shared}
                size="lg"
                optics={FIELD_DARK}
                className="w-full"
                inputClassName="focus-visible:outline-none!"
                type={field.type}
                start={prompt}
                clearLabel={`Clear ${field.label}`}
                autoComplete={field.id === "email" ? "email" : field.id === "name" ? "name" : undefined}
                onValueChange={() => clearError(field.id)}
              />
            )}
            {error && (
              <p id={errorId} role="alert" className="mt-2 text-sm text-(--error)">
                {error}
              </p>
            )}
          </div>
        );
      })}
      <div className="pt-2">
        <Button type="submit">
          {submitLabel}
          <Icon name="arrowRight" className="rtl:-scale-x-100" />
        </Button>
      </div>
    </form>
  );
}
