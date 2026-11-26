import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  CheckCircle,
  EnvelopeSimple,
  PaperPlaneTilt,
  WarningCircle,
} from "@phosphor-icons/react";
import { cn } from "@/lib/utils";

interface FormState {
  name: string;
  email: string;
  topic: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

const TOPICS = [
  "Hardware & Embedded Collaboration",
  "Software / AI Engineering",
  "Research & Computer Vision",
  "ALGORA BIO SYSTEMS Inquiry",
  "General Discussion",
];

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactPage() {
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    topic: TOPICS[0]!,
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = (next: FormState): FormErrors => {
    const out: FormErrors = {};
    if (!next.name.trim()) {
      out.name = "Enter your full name.";
    }
    if (!next.email.trim()) {
      out.email = "Enter an email address.";
    } else if (!EMAIL_PATTERN.test(next.email.trim())) {
      out.email = "Enter a valid email address such as name@domain.com.";
    }
    if (next.message.trim().length < 15) {
      out.message = "Include at least 15 characters describing your inquiry.";
    }
    return out;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validation = validate(form);
    setErrors(validation);

    if (Object.keys(validation).length > 0) {
      setSubmitted(false);
      return;
    }

    setSubmitted(true);
  };

  return (
    <div id="main-content" className="min-h-dvh bg-[#000000] pb-24 pt-28 text-white">
      <div className="mx-auto flex max-w-5xl flex-col gap-12 px-4 sm:px-6">
        <header className="max-w-2xl">
          <div className="mb-3 flex items-center gap-2">
            <EnvelopeSimple size={18} weight="regular" className="text-white" aria-hidden="true" />
            <span className="caption-4 font-mono uppercase tracking-widest text-[#A3A3A3]">
              Contact · Collaborate
            </span>
          </div>
          <h1 className="heading-3 sm:heading-1 hero-text-gradient">
            Start a conversation across hardware, AI, or CleanTech.
          </h1>
          <p className="body-3 mt-4 text-[#A3A3A3]">
            Whether you are exploring embedded instrumentation, research collaboration, or ALGORA BIO SYSTEMS partnerships, share your context below.
          </p>
        </header>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Inquiry Form with strict client side validation */}
          <form
            noValidate
            onSubmit={handleSubmit}
            className="flex flex-col gap-5 rounded-2xl border border-[#272727] bg-[#181818] p-6 lg:col-span-7"
          >
            <div>
              <label htmlFor="contact-name" className="title-4 mb-2 block text-white">
                Name
              </label>
              <input
                id="contact-name"
                type="text"
                required
                value={form.name}
                onChange={(e) => {
                  const next = { ...form, name: e.target.value };
                  setForm(next);
                  if (errors.name) setErrors(validate(next));
                }}
                placeholder="Your full name"
                className={cn(
                  "body-6 min-h-11 w-full rounded-xl border bg-[#1F1F1F] px-4 py-2 text-white placeholder:text-[#737373]",
                  errors.name ? "border-[#EF4444]" : "border-[#272727]"
                )}
              />
              {errors.name ? (
                <p role="alert" className="caption-4 mt-1.5 flex items-center gap-1.5 text-[#EF4444]">
                  <WarningCircle size={14} weight="regular" aria-hidden="true" />
                  <span>{errors.name}</span>
                </p>
              ) : null}
            </div>

            <div>
              <label htmlFor="contact-email" className="title-4 mb-2 block text-white">
                Email
              </label>
              <input
                id="contact-email"
                type="email"
                required
                value={form.email}
                onChange={(e) => {
                  const next = { ...form, email: e.target.value };
                  setForm(next);
                  if (errors.email) setErrors(validate(next));
                }}
                placeholder="you@organization.com"
                className={cn(
                  "body-6 min-h-11 w-full rounded-xl border bg-[#1F1F1F] px-4 py-2 text-white placeholder:text-[#737373]",
                  errors.email ? "border-[#EF4444]" : "border-[#272727]"
                )}
              />
              {errors.email ? (
                <p role="alert" className="caption-4 mt-1.5 flex items-center gap-1.5 text-[#EF4444]">
                  <WarningCircle size={14} weight="regular" aria-hidden="true" />
                  <span>{errors.email}</span>
                </p>
              ) : null}
            </div>

            <div>
              <label htmlFor="contact-topic" className="title-4 mb-2 block text-white">
                Focus Area
              </label>
              <select
                id="contact-topic"
                value={form.topic}
                onChange={(e) => setForm({ ...form, topic: e.target.value })}
                className="body-6 min-h-11 w-full rounded-xl border border-[#272727] bg-[#1F1F1F] px-4 py-2 text-white"
              >
                {TOPICS.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="contact-message" className="title-4 mb-2 block text-white">
                Message
              </label>
              <textarea
                id="contact-message"
                rows={4}
                required
                value={form.message}
                onChange={(e) => {
                  const next = { ...form, message: e.target.value };
                  setForm(next);
                  if (errors.message) setErrors(validate(next));
                }}
                placeholder="Outline the system, research problem, or collaboration goal"
                className={cn(
                  "body-6 w-full rounded-xl border bg-[#1F1F1F] p-4 text-white placeholder:text-[#737373]",
                  errors.message ? "border-[#EF4444]" : "border-[#272727]"
                )}
              />
              {errors.message ? (
                <p role="alert" className="caption-4 mt-1.5 flex items-center gap-1.5 text-[#EF4444]">
                  <WarningCircle size={14} weight="regular" aria-hidden="true" />
                  <span>{errors.message}</span>
                </p>
              ) : null}
            </div>

            <button
              type="submit"
              className="interactive-press button-md inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-white px-4 py-2 text-black hover:bg-white/90"
            >
              <span>Prepare message</span>
              <PaperPlaneTilt size={18} weight="regular" aria-hidden="true" />
            </button>

            {submitted ? (
              <div
                role="status"
                aria-live="polite"
                className="flex items-start gap-3 rounded-xl border border-[#272727] bg-[#1F1F1F] p-4"
              >
                <CheckCircle
                  size={18}
                  weight="regular"
                  className="mt-0.5 shrink-0 text-[#3B82F6]"
                  aria-hidden="true"
                />
                <div className="flex flex-col gap-1">
                  <p className="title-4 text-white">Inquiry validated for {form.name}</p>
                  <p className="caption-2 text-[#A3A3A3]">
                    Client side validation passed. Connect a verified backend endpoint or email target in the contact channel configuration to enable live delivery.
                  </p>
                </div>
              </div>
            ) : null}
          </form>

          {/* Direct Channels & Placeholders (Zero fabricated URLs/emails) */}
          <aside className="flex flex-col gap-6 lg:col-span-5">
            <div className="rounded-2xl border border-[#272727] bg-[#181818] p-6">
              <span className="caption-4 font-mono uppercase tracking-widest text-[#A3A3A3]">
                Verified Channels
              </span>
              <h2 className="heading-5 mt-2 text-white">Direct Handles</h2>
              <p className="body-6 mt-2 text-[#A3A3A3]">
                Direct endpoints are kept as explicit slots so no unverified handles or external addresses are published.
              </p>

              <div className="mt-5 flex flex-col gap-3">
                <div className="rounded-xl border border-[#272727] bg-[#1F1F1F] p-4">
                  <span className="caption-5 block text-[#A3A3A3]">Direct Email</span>
                  <span className="title-4 font-mono text-white">
                    {"{{Verified Email Address Slot}}"}
                  </span>
                </div>
                <div className="rounded-xl border border-[#272727] bg-[#1F1F1F] p-4">
                  <span className="caption-5 block text-[#A3A3A3]">GitHub</span>
                  <a
                    href="https://github.com/GHReddy456"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="title-4 inline-flex items-center gap-1.5 font-mono text-white transition-colors duration-300 hover:text-[#3B82F6]"
                  >
                    <span>github.com/GHReddy456</span>
                    <ArrowUpRight size={16} weight="regular" aria-hidden="true" />
                  </a>
                </div>
                <div className="rounded-xl border border-[#272727] bg-[#1F1F1F] p-4">
                  <span className="caption-5 block text-[#A3A3A3]">LinkedIn</span>
                  <span className="title-4 font-mono text-white">
                    {"{{LinkedIn Profile URL Slot}}"}
                  </span>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-[#272727] bg-[#181818] p-6">
              <span className="caption-4 font-mono uppercase tracking-widest text-[#A3A3A3]">
                Institution
              </span>
              <p className="title-3 mt-2 text-white">
                Vellore Institute of Technology, Andhra Pradesh
              </p>
              <p className="caption-2 mt-1 text-[#A3A3A3]">
                Integrated M.Tech in Software Engineering
              </p>
              <Link
                to="/about"
                className="caption-3 mt-4 inline-block text-white underline underline-offset-4 hover:text-[#A3A3A3]"
              >
                Read biography and skills
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
