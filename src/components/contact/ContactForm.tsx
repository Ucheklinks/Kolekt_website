"use client";

import React, { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { AlertCircle, CheckCircle2, Loader2, Send } from "lucide-react";

interface FormValues {
  fullName: string;
  email: string;
  companyName: string;
  subject: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

const INITIAL_VALUES: FormValues = {
  fullName: "",
  email: "",
  companyName: "",
  subject: "",
  message: "",
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateForm(values: FormValues): FormErrors {
  const errors: FormErrors = {};

  if (!values.fullName.trim()) {
    errors.fullName = "Enter your full name.";
  } else if (values.fullName.trim().length < 2) {
    errors.fullName = "Full name must be at least 2 characters.";
  }

  if (!values.email.trim()) {
    errors.email = "Enter your email address.";
  } else if (!EMAIL_REGEX.test(values.email.trim())) {
    errors.email = "Enter a valid email address.";
  }

  if (!values.companyName.trim()) {
    errors.companyName = "Enter your company or institution name.";
  }

  if (!values.subject.trim()) {
    errors.subject = "Enter a subject.";
  } else if (values.subject.trim().length < 3) {
    errors.subject = "Subject must be at least 3 characters.";
  }

  if (!values.message.trim()) {
    errors.message = "Share a brief overview of your inquiry.";
  } else if (values.message.trim().length < 15) {
    errors.message = "Provide at least 15 characters.";
  }

  return errors;
}

export function ContactForm() {
  const searchParams = useSearchParams();
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<
    Partial<Record<keyof FormValues, boolean>>
  >({});
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [serverMessage, setServerMessage] = useState<string>("");

  useEffect(() => {
    const subjectParam = searchParams.get("subject");
    if (subjectParam) {
      setValues((prev) =>
        prev.subject ? prev : { ...prev, subject: subjectParam }
      );
    }
  }, [searchParams]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    const field = name as keyof FormValues;
    const nextValues = { ...values, [field]: value };
    setValues(nextValues);

    if (touched[field]) {
      const nextErrors = validateForm(nextValues);
      setErrors((prev) => ({ ...prev, [field]: nextErrors[field] }));
    }
  };

  const handleBlur = (
    e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const field = e.target.name as keyof FormValues;
    setTouched((prev) => ({ ...prev, [field]: true }));
    const nextErrors = validateForm(values);
    setErrors((prev) => ({ ...prev, [field]: nextErrors[field] }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setServerMessage("");

    const validationErrors = validateForm(values);
    setErrors(validationErrors);
    setTouched({
      fullName: true,
      email: true,
      companyName: true,
      subject: true,
      message: true,
    });

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setStatus("submitting");

    try {
      const response = await fetch("/contact.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      const data = (await response.json()) as {
        success?: boolean;
        message?: string;
        errors?: FormErrors;
      };

      if (!response.ok || !data.success) {
        if (data.errors) {
          setErrors(data.errors);
        }
        setStatus("error");
        setServerMessage(
          data.message || "Unable to send your message. Check the fields above."
        );
        return;
      }

      setStatus("success");
      setServerMessage(
        data.message ||
          "Message received. Our team will respond shortly."
      );
      setValues(INITIAL_VALUES);
      setTouched({});
      setErrors({});
    } catch {
      setStatus("error");
      setServerMessage(
        "A network error prevented delivery. Check your connection and try again."
      );
    }
  };

  const inputBaseClass =
    "mt-1.5 block w-full rounded-lg border bg-surface-white px-4 py-3 text-sm text-ink-primary placeholder:text-ink-muted/70 transition-colors focus:outline-none focus:ring-2";

  const getFieldClass = (field: keyof FormValues) =>
    `${inputBaseClass} ${
      errors[field]
        ? "border-danger focus:border-danger focus:ring-danger/20"
        : "border-border-strong hover:border-ink-muted focus:border-brand-green focus:ring-brand-green/20"
    }`;

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-2xl border border-border-subtle bg-surface-white p-7 sm:p-9"
    >
      <h2 className="font-display text-xl font-bold text-ink-primary">
        Send a Message
      </h2>

      {status === "success" && (
        <div
          role="status"
          aria-live="polite"
          className="mt-5 flex items-start gap-3 rounded-xl border border-brand-green-border bg-brand-green-soft p-4 text-sm text-brand-green-deep"
        >
          <CheckCircle2
            className="mt-0.5 h-5 w-5 shrink-0 text-brand-green"
            aria-hidden="true"
          />
          <p>{serverMessage}</p>
        </div>
      )}

      {status === "error" && serverMessage && (
        <div
          role="alert"
          className="mt-5 flex items-start gap-3 rounded-xl border border-danger-border bg-danger-tint p-4 text-sm text-danger"
        >
          <AlertCircle
            className="mt-0.5 h-5 w-5 shrink-0 text-danger"
            aria-hidden="true"
          />
          <p>{serverMessage}</p>
        </div>
      )}

      <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="fullName"
            className="block text-sm font-medium text-ink-primary"
          >
            Full name <span className="text-brand-brown">*</span>
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            autoComplete="name"
            required
            value={values.fullName}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? "fullName-error" : undefined}
            placeholder="Your full name"
            className={getFieldClass("fullName")}
          />
          {errors.fullName && (
            <p id="fullName-error" className="mt-1 text-xs text-danger">
              {errors.fullName}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="email"
            className="block text-sm font-medium text-ink-primary"
          >
            Email <span className="text-brand-brown">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={values.email}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
            placeholder="name@company.com"
            className={getFieldClass("email")}
          />
          {errors.email && (
            <p id="email-error" className="mt-1 text-xs text-danger">
              {errors.email}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="companyName"
            className="block text-sm font-medium text-ink-primary"
          >
            Company <span className="text-brand-brown">*</span>
          </label>
          <input
            id="companyName"
            name="companyName"
            type="text"
            autoComplete="organization"
            required
            value={values.companyName}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={Boolean(errors.companyName)}
            aria-describedby={
              errors.companyName ? "companyName-error" : undefined
            }
            placeholder="Company or institution"
            className={getFieldClass("companyName")}
          />
          {errors.companyName && (
            <p id="companyName-error" className="mt-1 text-xs text-danger">
              {errors.companyName}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="subject"
            className="block text-sm font-medium text-ink-primary"
          >
            Subject <span className="text-brand-brown">*</span>
          </label>
          <input
            id="subject"
            name="subject"
            type="text"
            required
            value={values.subject}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={Boolean(errors.subject)}
            aria-describedby={errors.subject ? "subject-error" : undefined}
            placeholder="e.g., PayGrid demo, IT consultancy"
            className={getFieldClass("subject")}
          />
          {errors.subject && (
            <p id="subject-error" className="mt-1 text-xs text-danger">
              {errors.subject}
            </p>
          )}
        </div>
      </div>

      <div className="mt-5">
        <label
          htmlFor="message"
          className="block text-sm font-medium text-ink-primary"
        >
          Message <span className="text-brand-brown">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          value={values.message}
          onChange={handleChange}
          onBlur={handleBlur}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "message-error" : undefined}
          placeholder="How can we help?"
          className={getFieldClass("message")}
        />
        {errors.message && (
          <p id="message-error" className="mt-1 text-xs text-danger">
            {errors.message}
          </p>
        )}
      </div>

      <div className="mt-6 flex justify-end">
        <button
          type="submit"
          disabled={status === "submitting"}
          className="btn-press inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-brand-green-deep px-7 py-3 text-sm font-semibold text-ink-on-dark hover:bg-brand-green disabled:opacity-65 sm:w-auto"
        >
          {status === "submitting" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              <span>Sending...</span>
            </>
          ) : (
            <>
              <span>Send Message</span>
              <Send className="h-4 w-4" aria-hidden="true" />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
