
"use client";

import WorkloadModal, {
  type Workload,
} from "./components/WorkloadModal";

import { useEffect, useState } from "react";

const navigation = [
  { label: "Dashboard", icon: "▦", section: "MONITOR" },
  { label: "Workloads", icon: "☷", section: "MONITOR" },
  { label: "Model Explorer", icon: "◇", section: "MONITOR" },
  { label: "Optimization", icon: "↗", section: "OPTIMIZE" },
  { label: "Insights", icon: "♧", section: "OPTIMIZE" },
  { label: "Reports", icon: "▤", section: "OPTIMIZE" },
  { label: "Settings", icon: "⚙", section: "ACCOUNT" },
];

const metrics = [
  { label: "Monthly AI spend", value: "—", note: "Awaiting workload data" },
  { label: "Potential savings", value: "—", note: "Calculated after analysis" },
  { label: "Total requests", value: "0", note: "No requests recorded" },
  { label: "Active workloads", value: "0", note: "No workloads added" },
];

function Logo({ size = 38 }: { size?: number }) {
  return (
    <img
      src="/tokopt-logo.webp"
      alt="TokOpt"
      width={size}
      height={size}
      className="shrink-0 object-contain"
    />
  );
}

function ThemeIcon({ dark }: { dark: boolean }) {
  return dark ? (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.7" className="h-5 w-5">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3
      1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42
      m11.3-11.3 1.42-1.42" />
    </svg>
  ) : (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.7" className="h-5 w-5">
      <path d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5
      8.5 8.5 0 1 0 20.5 14.2Z" />
    </svg>
  );
}

function CostChart({ dark }: { dark: boolean }) {
  const muted = dark ? "#8B98AA" : "#8B9590";
  const grid = dark ? "#303746" : "#E8ECE9";
  const accent = "#18B68A";

  return (
    <svg viewBox="0 0 600 230" className="h-full w-full"
      preserveAspectRatio="none">
      {[30, 75, 120, 165, 210].map((y) => (
        <g key={y}>
          <line x1="55" y1={y} x2="590" y2={y}
            stroke={grid} strokeDasharray="4 5" />
          <text x="45" y={y + 4} textAnchor="end"
            fill={muted} fontSize="11">
            ${((210 - y) / 180 * 100).toFixed(0)}
          </text>
        </g>
      ))}
      <path
        d="M55 75 C95 45 115 60 150 95 S220 125 260 100
        S325 70 360 110 S420 155 460 130 S525 85 590 95"
        fill="none" stroke={accent} strokeWidth="3"
        strokeLinecap="round"
      />
      {["Dec 10", "Dec 14", "Dec 18", "Dec 23"].map((v, i) => (
        <text key={v} x={55 + i * 178} y="228"
          textAnchor="middle" fill={muted} fontSize="11">
          {v}
        </text>
      ))}
    </svg>
  );
}

export default function Home() {
  const [dark, setDark] = useState(false);
  const [active, setActive] = useState("Dashboard");
  const [showAdd, setShowAdd] = useState(false);
  const [workloads, setWorkloads] = useState<Workload[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem("tokopt-workloads");

    if (saved) {
      setWorkloads(JSON.parse(saved));
    }
  }, []);

  const handleSaveWorkload = (workload: Workload) => {
    const updated = [...workloads, workload];

    setWorkloads(updated);
    localStorage.setItem("tokopt-workloads", JSON.stringify(updated));
    setShowAdd(false);
  };

  useEffect(() => {
    const saved = localStorage.getItem("tokopt-theme");
    if (saved) setDark(saved === "dark");
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    localStorage.setItem("tokopt-theme", dark ? "dark" : "light");
  }, [dark]);

  const bg = dark ? "bg-[#11151D]" : "bg-[#F7F9F8]";
  const panel = dark ? "bg-[#191F2A]" : "bg-white";
  const border = dark ? "border-[#2C3442]" : "border-[#E7ECE8]";
  const primary = dark ? "text-[#F0F4F2]" : "text-[#172A23]";
  const muted = dark ? "text-[#929EAE]" : "text-[#87938C]";

  return (
    <main className={`min-h-screen ${bg} ${primary} transition-colors duration-200`}>
      <div className="flex min-h-screen w-full">

        {/* SIDEBAR */}
        <aside className={`hidden w-[220px] shrink-0 flex-col border-r ${border}
          ${dark ? "bg-[#171C26]" : "bg-white"} md:flex`}>

          <div className="flex h-[68px] items-center gap-2.5 border-b px-5"
            style={{ borderColor: dark ? "#2C3442" : "#E7ECE8" }}>
            <Logo size={37} />
            <div>
              <h1 className="text-[19px] font-bold tracking-tight">TokOpt</h1>
              <p className={`text-[9px] tracking-[2px] ${muted}`}>
                AI COST OPTIMIZER
              </p>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto px-3 py-5">
            {["MONITOR", "OPTIMIZE", "ACCOUNT"].map((section) => (
              <div key={section} className="mb-5">
                <p className={`mb-2 px-3 text-[10px] font-bold tracking-[2px] ${muted}`}>
                  {section}
                </p>

                <div className="space-y-1">
                  {navigation.filter(item => item.section === section).map(item => (
                    <button
                      key={item.label}
                      onClick={() => setActive(item.label)}
                      className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5
                        text-[13px] transition-colors ${
                        active === item.label
                          ? "bg-[#18B68A] text-white font-semibold"
                          : `${muted} hover:bg-[#18B68A]/10 hover:text-[#18B68A]`
                      }`}
                    >
                      <span className="w-5 text-center text-lg">{item.icon}</span>
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className={`border-t p-4 ${border}`}>
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg
                bg-[#18B68A]/15 text-sm font-bold text-[#18B68A]">
                U
              </div>
              <div>
                <p className="text-xs font-semibold">Your workspace</p>
                <p className={`text-[10px] ${muted}`}>Free account</p>
              </div>
            </div>
          </div>
        </aside>

        {/* MAIN AREA */}
        <section className="flex min-w-0 flex-1 flex-col">

          {/* HEADER */}
          <header className={`flex h-[68px] shrink-0 items-center justify-between
            border-b px-4 sm:px-6 lg:px-8 ${panel} ${border}`}>

            <div className="flex items-center gap-2 md:hidden">
              <Logo size={32} />
              <span className="font-bold">TokOpt</span>
            </div>

            <div className={`hidden h-9 w-64 items-center gap-2 rounded-lg
              border px-3 sm:flex ${border} ${bg}`}>
              <span className={muted}>⌕</span>
              <span className={`text-xs ${muted}`}>Search anything...</span>
            </div>

            <div className="ml-auto flex items-center gap-4">
              <span className={`hidden text-xs sm:block ${muted}`}>
                AI Cost Intelligence
              </span>

              <button
                onClick={() => setDark(!dark)}
                aria-label="Toggle theme"
                title="Toggle theme"
                className={`flex h-9 w-9 items-center justify-center rounded-full
                  border transition hover:text-[#18B68A] ${border}`}
              >
                <ThemeIcon dark={dark} />
              </button>

              <div className="flex h-8 w-8 items-center justify-center
                rounded-full border border-[#18B68A]/20 bg-[#18B68A]/10
                text-xs font-semibold text-[#18B68A]">
                U
              </div>
            </div>
          </header>

          {/* DASHBOARD CONTENT */}
          <div className="mx-auto w-full max-w-[1500px] flex-1 px-4 py-5
            sm:px-6 lg:px-7 lg:py-6">

            {/* TITLE */}
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="mb-1 text-[10px] font-semibold tracking-[1.5px]
                  text-[#18B68A]">
                  WORKSPACE / OVERVIEW
                </p>
                <h2 className="text-[25px] font-bold tracking-tight">
                  AI Cost Overview
                </h2>
                <p className={`mt-1 text-xs ${muted}`}>
                  Monitor spending. Compare models. Optimize your AI costs.
                </p>
              </div>

              <button
                onClick={() => setShowAdd(true)}
                className="rounded-lg bg-[#18B68A] px-4 py-2.5 text-xs
                  font-semibold text-white transition hover:bg-[#129B74]"
              >
                + Add workload
              </button>
            </div>

            {/* SUMMARY CARDS */}
            <div className="mb-5 grid grid-cols-1 gap-3 sm:grid-cols-2
              xl:grid-cols-4">
              {metrics.map((metric) => (
                <div key={metric.label}
                  className={`rounded-xl border p-4 ${panel} ${border}`}>
                  <p className={`text-[10px] font-semibold uppercase
                    tracking-wider ${muted}`}>
                    {metric.label}
                  </p>
                  <p className="my-2 text-[27px] font-bold tracking-tight">
                    {metric.value}
                  </p>
                  <p className={`text-[10px] ${muted}`}>
                    {metric.note}
                  </p>
                </div>
              ))}
            </div>

            {/* CHARTS */}
            <div className="mb-5 grid grid-cols-1 gap-4 xl:grid-cols-5">

              <div className={`rounded-xl border p-4 xl:col-span-3
                ${panel} ${border}`}>
                <div className="mb-4 flex items-center justify-between">
                  <h3 className="text-sm font-semibold">Cost over time</h3>
                  <span className={`text-[10px] ${muted}`}>
                    Monthly overview
                  </span>
                </div>

                <div className="h-[190px] sm:h-[205px]">
                  <CostChart dark={dark} />
                </div>
                <p className={`mt-2 text-center text-[10px] ${muted}`}>
                  Illustrative chart layout — actual data will appear after workloads are added.
                </p>
              </div>

              <div className={`rounded-xl border p-4 xl:col-span-2
                ${panel} ${border}`}>
                <h3 className="mb-4 text-sm font-semibold">Cost by model</h3>

                <div className="flex h-[190px] items-center justify-center gap-5">
                  <div className="relative h-[145px] w-[145px] shrink-0
                    rounded-full"
                    style={{
                      background: dark
                        ? "conic-gradient(#18B68A 0deg, #18B68A 0deg, #2B3543 0deg)"
                        : "conic-gradient(#18B68A 0deg, #18B68A 0deg, #E9EFEB 0deg)"
                    }}>
                    <div className={`absolute inset-[24px] flex items-center
                      justify-center rounded-full ${panel}`}>
                      <span className={`text-[10px] ${muted}`}>No data</span>
                    </div>
                  </div>
                  <div className={`text-xs ${muted}`}>
                    <p>No model usage yet.</p>
                    <p className="mt-2 text-[10px]">
                      Add workloads to compare costs.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* WORKLOADS */}
            <div className={`rounded-xl border p-4 sm:p-5
              ${panel} ${border}`}>
              <div className="mb-4 flex flex-wrap items-center
                justify-between gap-2">
                <div>
                  <h3 className="text-sm font-bold">Your workloads</h3>
                  <p className={`mt-1 text-[10px] ${muted}`}>
                    Manage the AI models your applications currently use.
                  </p>
                </div>
                <span className="rounded-md bg-[#18B68A]/10 px-3 py-1.5
                  text-[10px] font-semibold text-[#18B68A]">
                  0 workloads
                </span>
              </div>

              <div className={`flex min-h-[175px] flex-col items-center
                justify-center rounded-lg border border-dashed px-4 py-6
                text-center ${border} ${bg}`}>
                <div className="mb-3 flex h-11 w-11 items-center
                  justify-center rounded-xl bg-[#18B68A]/10 text-2xl
                  text-[#18B68A]">
                  +
                </div>
                <h4 className="text-sm font-semibold">
                  No workloads added yet
                </h4>
                <p className={`mt-2 max-w-sm text-[11px] leading-5 ${muted}`}>
                  Start by adding an AI workload. Choose your provider,
                  model and usage requirements to calculate costs.
                </p>
                <button
                  onClick={() => setShowAdd(true)}
                  className="mt-4 rounded-lg bg-[#18B68A] px-5 py-2
                    text-[11px] font-semibold text-white transition
                    hover:bg-[#129B74]"
                >
                  Add your first workload
                </button>
              </div>
            </div>

            <p className={`mt-4 text-center text-[10px] ${muted}`}>
              TokOpt · Make every token count.
            </p>
          </div>
        </section>
      </div>

      {/* ADD WORKLOAD MODAL */}
      {showAdd && (
        <WorkloadModal
          onClose={() => setShowAdd(false)}
          onSave={handleSaveWorkload}
        />
      )}
    </main>
  );
}
