
"use client";

import { useState } from "react";

export type Workload = {
  id: string;
  provider: string;
  model: string;
  tier: string;
  requests: number;
  inputTokens: number;
  outputTokens: number;
  task: string;
  quality: string;
  repeatedPrefix: number;
  batchShare: number;
};

const providers: Record<
  string,
  { flagship: string; mid: string; small: string }
> = {
  OpenAI: {
    flagship: "GPT-6.3 Astra",
    mid: "GPT-6.2 Sol",
    small: "GPT-6 Luna",
  },
  Anthropic: {
    flagship: "Claude Fable 5.2",
    mid: "Claude Sonnet 5.6",
    small: "Claude Haiku 5.5",
  },
  Google: {
    flagship: "Gemini 4 Carbon",
    mid: "Gemini 4 Hydrogen",
    small: "Gemini 3.5 Flash-Lite",
  },
  Mistral: {
    flagship: "Mistral Large 4",
    mid: "Mistral Medium 3.5",
    small: "Mistral 5 Nano",
  },
  DeepSeek: {
    flagship: "DeepSeek V4 Pro",
    mid: "DeepSeek V4.1 Flash",
    small: "DeepSeek V4 Flash",
  },
  Groq: {
    flagship: "Llama 4 Maverick",
    mid: "Llama 4 Scout",
    small: "Llama 3.2 3B",
  },
};

const tasks = [
  "Chat",
  "Classification / Extraction",
  "Summarisation",
  "Code generation",
  "RAG / Q&A",
  "Agentic / Multi-step",
];

const qualityOptions = [
  "Must stay frontier",
  "Good enough is fine",
  "Cheapest that works",
];

const initialForm = {
  provider: "OpenAI",
  tier: "flagship",
  model: providers.OpenAI.flagship,
  requests: "",
  inputTokens: "",
  outputTokens: "",
  task: "Chat",
  quality: "Good enough is fine",
  repeatedPrefix: 0,
  batchShare: 0,
};

type Props = {
  onClose: () => void;
  onSave: (workload: Workload) => void;
};

export default function WorkloadModal({
  onClose,
  onSave,
}: Props) {
  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState("");

  const update = (field: string, value: string | number) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setError("");
  };

  const changeProvider = (provider: string) => {
    const model = providers[provider];

    setForm((prev) => ({
      ...prev,
      provider,
      tier: "flagship",
      model: model.flagship,
    }));
  };

  const changeTier = (tier: string) => {
    setForm((prev) => ({
      ...prev,
      tier,
      model:
        providers[prev.provider][
          tier as keyof typeof providers.OpenAI
        ],
    }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (
      !form.requests ||
      !form.inputTokens ||
      !form.outputTokens ||
      !Number.isFinite(Number(form.requests)) ||
      !Number.isFinite(Number(form.inputTokens)) ||
      !Number.isFinite(Number(form.outputTokens)) ||
      Number(form.requests) <= 0 ||
      Number(form.inputTokens) <= 0 ||
      Number(form.outputTokens) <= 0
    ) {
      setError(
        "Please enter valid positive values for all usage fields."
      );
      return;
    }

    const workload: Workload = {
      id: crypto.randomUUID(),
      provider: form.provider,
      model: form.model,
      tier: form.tier,
      requests: Number(form.requests),
      inputTokens: Number(form.inputTokens),
      outputTokens: Number(form.outputTokens),
      task: form.task,
      quality: form.quality,
      repeatedPrefix: form.repeatedPrefix,
      batchShare: form.batchShare,
    };

    onSave(workload);
  };

  const inputClass =
    "mt-2 w-full min-w-0 rounded-xl border border-[var(--input-border)] bg-[var(--input-bg)] px-3.5 py-3 text-sm text-[var(--foreground)] outline-none transition placeholder:text-[var(--muted)] focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent)]/15";

  const labelClass =
    "block text-xs font-semibold text-[var(--foreground)]";

  const sectionClass =
    "rounded-xl border border-[var(--border)] bg-[var(--background)]/50 p-4 sm:p-5";

  return (
    <div
      className="tokopt-overlay fixed inset-0 z-50 flex items-center justify-center p-3 backdrop-blur-sm sm:p-5"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="workload-modal-title"
        className="tokopt-modal flex max-h-[92dvh] w-full max-w-[680px] flex-col overflow-hidden"
      >
        {/* HEADER */}
        <div className="flex shrink-0 items-center justify-between border-b border-[var(--border)] bg-[var(--card)] px-5 py-4 sm:px-7">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-xl font-bold text-[var(--accent)]">
              +
            </div>

            <div>
              <h2
                id="workload-modal-title"
                className="text-base font-bold tracking-tight text-[var(--foreground)] sm:text-lg"
              >
                Add AI workload
              </h2>
              <p className="mt-1 text-xs text-[var(--muted)]">
                Configure your application's AI usage.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="flex h-9 w-9 items-center justify-center rounded-xl text-xl text-[var(--muted)] transition hover:bg-[var(--hover)] hover:text-[var(--foreground)]"
          >
            ×
          </button>
        </div>

        {/* FORM BODY */}
        <form
          id="workload-form"
          onSubmit={handleSubmit}
          className="min-h-0 flex-1 space-y-5 overflow-y-auto bg-[var(--card)] p-4 sm:p-6"
        >
          {/* SECTION 01 */}
          <section className={sectionClass}>
            <div className="mb-5 flex items-start gap-3">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[var(--accent-soft)] text-xs font-bold text-[var(--accent)]">
                01
              </span>

              <div>
                <h3 className="text-sm font-bold text-[var(--foreground)]">
                  Model configuration
                </h3>
                <p className="mt-1 text-xs text-[var(--muted)]">
                  Select your current AI provider and model.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className={labelClass}>AI provider</label>
                <select
                  className={inputClass}
                  value={form.provider}
                  onChange={(e) => changeProvider(e.target.value)}
                >
                  {Object.keys(providers).map((provider) => (
                    <option key={provider} value={provider}>
                      {provider === "Groq"
                        ? "Groq (Hosted Llama)"
                        : provider}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className={labelClass}>Model tier</label>
                <select
                  className={inputClass}
                  value={form.tier}
                  onChange={(e) => changeTier(e.target.value)}
                >
                  <option value="flagship">Flagship</option>
                  <option value="mid">Mid-tier</option>
                  <option value="small">Smallest</option>
                </select>
              </div>
            </div>

            <div className="mt-4">
              <label className={labelClass}>Selected model</label>
              <input
                className={inputClass}
                value={form.model}
                onChange={(e) => update("model", e.target.value)}
                required
              />
              <p className="mt-2 text-[11px] text-[var(--muted)]">
                You can edit the model ID if your provider uses a different version.
              </p>
            </div>
          </section>

          {/* SECTION 02 */}
          <section className={sectionClass}>
            <div className="mb-5 flex items-start gap-3">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[var(--accent-soft)] text-xs font-bold text-[var(--accent)]">
                02
              </span>

              <div>
                <h3 className="text-sm font-bold text-[var(--foreground)]">
                  Monthly usage
                </h3>
                <p className="mt-1 text-xs text-[var(--muted)]">
                  Estimate your application's average monthly consumption.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div>
                <label className={labelClass}>
                  Requests / month
                </label>
                <input
                  type="number"
                  min="1"
                  step="1"
                  placeholder="40000"
                  className={inputClass}
                  value={form.requests}
                  onChange={(e) => update("requests", e.target.value)}
                  required
                />
              </div>

              <div>
                <label className={labelClass}>
                  Input tokens / request
                </label>
                <input
                  type="number"
                  min="1"
                  step="1"
                  placeholder="2000"
                  className={inputClass}
                  value={form.inputTokens}
                  onChange={(e) => update("inputTokens", e.target.value)}
                  required
                />
              </div>

              <div>
                <label className={labelClass}>
                  Output tokens / request
                </label>
                <input
                  type="number"
                  min="1"
                  step="1"
                  placeholder="500"
                  className={inputClass}
                  value={form.outputTokens}
                  onChange={(e) => update("outputTokens", e.target.value)}
                  required
                />
              </div>
            </div>
          </section>

          {/* SECTION 03 */}
          <section className={sectionClass}>
            <div className="mb-5 flex items-start gap-3">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[var(--accent-soft)] text-xs font-bold text-[var(--accent)]">
                03
              </span>

              <div>
                <h3 className="text-sm font-bold text-[var(--foreground)]">
                  Task and quality requirements
                </h3>
                <p className="mt-1 text-xs text-[var(--muted)]">
                  Tell us what the model does and how accurate it needs to be.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className={labelClass}>Task type</label>
                <select
                  className={inputClass}
                  value={form.task}
                  onChange={(e) => update("task", e.target.value)}
                >
                  {tasks.map((task) => (
                    <option key={task}>{task}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className={labelClass}>
                  Quality requirement
                </label>
                <select
                  className={inputClass}
                  value={form.quality}
                  onChange={(e) => update("quality", e.target.value)}
                >
                  {qualityOptions.map((quality) => (
                    <option key={quality}>{quality}</option>
                  ))}
                </select>
              </div>
            </div>
          </section>

          {/* SECTION 04 */}
          <section className={sectionClass}>
            <div className="mb-5 flex items-start gap-3">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[var(--accent-soft)] text-xs font-bold text-[var(--accent)]">
                04
              </span>

              <div>
                <h3 className="text-sm font-bold text-[var(--foreground)]">
                  Optimization opportunities
                </h3>
                <p className="mt-1 text-xs text-[var(--muted)]">
                  These values help calculate caching and batch savings.
                </p>
              </div>
            </div>

            <div className="space-y-6">
              {/* REPEATED PREFIX */}
              <div>
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <label className={labelClass}>
                    Repeated input prefix
                  </label>

                  <span className="rounded-lg bg-[var(--accent-soft)] px-3 py-1 text-sm font-bold tabular-nums text-[var(--accent)]">
                    {form.repeatedPrefix}%
                  </span>
                </div>

                <input
                  type="range"
                  min="0"
                  max="100"
                  step="5"
                  value={form.repeatedPrefix}
                  onChange={(e) =>
                    update("repeatedPrefix", Number(e.target.value))
                  }
                  className="w-full cursor-pointer accent-[#18B68A]"
                />

                <div className="mt-2 flex justify-between text-[10px] text-[var(--muted)]">
                  <span>0%</span>
                  <span>100%</span>
                </div>

                <p className="mt-2 text-[11px] leading-5 text-[var(--muted)]">
                  How much of your input is a repeated system prompt or shared context?
                </p>
              </div>

              <div className="h-px bg-[var(--border)]" />

              {/* BATCH SHARE */}
              <div>
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <label className={labelClass}>
                    Requests that can wait up to 24 hours
                  </label>

                  <span className="rounded-lg bg-[var(--accent-soft)] px-3 py-1 text-sm font-bold tabular-nums text-[var(--accent)]">
                    {form.batchShare}%
                  </span>
                </div>

                <input
                  type="range"
                  min="0"
                  max="100"
                  step="5"
                  value={form.batchShare}
                  onChange={(e) =>
                    update("batchShare", Number(e.target.value))
                  }
                  className="w-full cursor-pointer accent-[#18B68A]"
                />

                <div className="mt-2 flex justify-between text-[10px] text-[var(--muted)]">
                  <span>0%</span>
                  <span>100%</span>
                </div>

                <p className="mt-2 text-[11px] leading-5 text-[var(--muted)]">
                  What percentage of requests can be processed asynchronously?
                </p>
              </div>
            </div>
          </section>

          {/* VALIDATION */}
          {error && (
            <div
              role="alert"
              className="flex items-start gap-2 rounded-xl border border-red-500/20 bg-red-500/10 p-3 text-xs text-red-500"
            >
              <span className="font-bold">!</span>
              {error}
            </div>
          )}
        </form>

        {/* FOOTER ACTIONS */}
        <div className="flex shrink-0 flex-col-reverse gap-3 border-t border-[var(--border)] bg-[var(--card)] p-4 sm:flex-row sm:justify-end sm:px-7 sm:py-4">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-[var(--border)] bg-[var(--card)] px-6 py-3 text-sm font-semibold text-[var(--foreground)] transition hover:bg-[var(--hover)]"
          >
            Cancel
          </button>

          <button
            type="submit"
            form="workload-form"
            onClick={(e) => {
              const formElement = e.currentTarget.form;
              formElement?.requestSubmit();
            }}
            className="tokopt-button rounded-xl px-6 py-3 text-sm font-semibold shadow-sm"
          >
            Save workload
          </button>
        </div>
      </div>
    </div>
  );
}
