"use client";

import { useEffect, useRef, useState } from "react";
import {
  checkEligibility,
  enquiries,
  lines,
  monthlyRepayment,
  type LineId,
} from "@/lib/mortgageiq";

const TRAVEL_MS = 1500;
const PROPERTY_VALUE = 550000;

type Point = { x: number; y: number };
type Label = Point & { text: string; anchor?: "start" | "middle" | "end" };
type Layout = {
  viewBox: string;
  className: string;
  fontSize: number;
  paths: Record<LineId, string>;
  trunk: string;
  stations: Record<LineId, Point>;
  stationLabels: Record<LineId, Label>;
  stops: Point[];
  compliance: { x: number; y: number; width: number; height: number };
  labels: Label[];
};

const label = (id: LineId) => lines.find((l) => l.id === id)!.label;

function buildWide(): Layout {
  const y: Record<LineId, number> = {
    faq: 40,
    calculator: 110,
    eligibility: 180,
    website: 250,
    general: 330,
    broker: 400,
  };
  const paths = {} as Layout["paths"];
  const stations = {} as Layout["stations"];
  const stationLabels = {} as Layout["stationLabels"];
  for (const { id } of lines) {
    const start = `M24,215 H170 L${170 + Math.abs(y[id] - 215)},${y[id]}`;
    paths[id] =
      id === "broker"
        ? `${start} H800`
        : id === "general"
          ? `${start} H615 L800,145`
          : `${start} H580 V145 H800`;
    stations[id] = { x: 430, y: y[id] };
    stationLabels[id] = { x: 430, y: y[id] - 20, text: label(id), anchor: "middle" };
  }
  return {
    viewBox: "0 0 860 420",
    className: "hidden w-full md:block",
    fontSize: 18,
    paths,
    trunk: "M24,215 H170 M580,145 H800",
    stations,
    stationLabels,
    stops: [
      { x: 24, y: 215 },
      { x: 170, y: 215 },
      { x: 800, y: 145 },
      { x: 800, y: 400 },
    ],
    compliance: { x: 566, y: 26, width: 28, height: 238 },
    labels: [
      { x: 10, y: 250, text: "Enquiry", anchor: "start" },
      { x: 176, y: 190, text: "Orchestrator", anchor: "end" },
      { x: 610, y: 46, text: "Compliance check", anchor: "start" },
      { x: 800, y: 118, text: "Reply", anchor: "middle" },
      { x: 800, y: 373, text: "A person", anchor: "middle" },
    ],
  };
}

function buildTall(): Layout {
  const paths = {} as Layout["paths"];
  const stations = {} as Layout["stations"];
  const stationLabels = {} as Layout["stationLabels"];
  lines.forEach(({ id }, i) => {
    const x = 30 + i * 23;
    const y = 140 + i * 40;
    const start = `M30,20 V76 L${x},${76 + (x - 30)}`;
    paths[id] =
      id === "broker"
        ? `${start} V486`
        : id === "general"
          ? `${start} V446 H30`
          : `${start} V390 H30 V446`;
    stations[id] = { x, y };
    stationLabels[id] = { x: 176, y: y + 6, text: label(id) };
  });
  return {
    viewBox: "0 0 340 506",
    className: "mx-auto w-full max-w-md md:hidden",
    fontSize: 17,
    paths,
    trunk: "M30,20 V76 M30,390 V446",
    stations,
    stationLabels,
    stops: [
      { x: 30, y: 20 },
      { x: 30, y: 76 },
      { x: 30, y: 446 },
      { x: 145, y: 486 },
    ],
    compliance: { x: 17, y: 377, width: 95, height: 26 },
    labels: [
      { x: 52, y: 26, text: "Enquiry" },
      { x: 52, y: 78, text: "Orchestrator" },
      { x: 176, y: 396, text: "Compliance check" },
      { x: 17, y: 480, text: "Reply" },
      { x: 176, y: 492, text: "A person" },
    ],
  };
}

// Solid tints, so idle lines don't blend where they share track.
const tint = (color: string) => `color-mix(in srgb, ${color} 34%, var(--color-ground))`;

const layouts = [buildWide(), buildTall()];

function Map({ layout, active, run }: { layout: Layout; active: LineId; run: number }) {
  const pathRef = useRef<SVGPathElement>(null);
  const trainRef = useRef<SVGCircleElement>(null);

  useEffect(() => {
    const path = pathRef.current;
    const train = trainRef.current;
    if (!path || !train) return;

    const place = (t: number) => {
      const p = path.getPointAtLength(path.getTotalLength() * t);
      train.setAttribute("cx", String(p.x));
      train.setAttribute("cy", String(p.y));
      path.style.strokeDashoffset = String(1 - t);
    };

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      place(1);
      return;
    }

    let frame = 0;
    let start: number | undefined;
    const tick = (now: number) => {
      start ??= now;
      const t = Math.min((now - start) / TRAVEL_MS, 1);
      place(t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [active, run]);

  const activeLine = lines.find((l) => l.id === active)!;
  const end = layout.stops[active === "broker" ? 3 : 2];

  return (
    <svg viewBox={layout.viewBox} className={layout.className} aria-hidden="true">
      <g fill="none" strokeWidth={9} strokeLinejoin="round" strokeLinecap="round">
        {lines.map((line) => (
          <path key={line.id} d={layout.paths[line.id]} stroke={tint(line.color)} />
        ))}
        <path d={layout.trunk} stroke="var(--color-rule)" />
        <path
          ref={pathRef}
          d={layout.paths[active]}
          stroke={activeLine.color}
          strokeWidth={11}
          pathLength={1}
          strokeDasharray="1 1"
        />
      </g>

      <g fill="var(--color-paper)" stroke="var(--color-ink)" strokeWidth={4}>
        <rect {...layout.compliance} rx={13} />
        {layout.stops.map((p) => (
          <circle key={`${p.x}-${p.y}`} cx={p.x} cy={p.y} r={12} />
        ))}
        {lines.map((line) => (
          <circle
            key={line.id}
            cx={layout.stations[line.id].x}
            cy={layout.stations[line.id].y}
            r={8}
          />
        ))}
      </g>

      <circle
        ref={trainRef}
        cx={end.x}
        cy={end.y}
        r={9}
        fill="var(--color-signal)"
        stroke="var(--color-ink)"
        strokeWidth={4}
      />

      <g fill="var(--color-ink)" fontSize={layout.fontSize} fontWeight={600}>
        {lines.map((line) => {
          const l = layout.stationLabels[line.id];
          return (
            <text
              key={line.id}
              x={l.x}
              y={l.y}
              textAnchor={l.anchor}
              fontWeight={line.id === active ? 800 : 600}
            >
              {l.text}
            </text>
          );
        })}
        {layout.labels.map((l) => (
          <text key={l.text} x={l.x} y={l.y} textAnchor={l.anchor} fontWeight={800}>
            {l.text}
          </text>
        ))}
      </g>
    </svg>
  );
}

const dollars = (n: number) => `$${n.toLocaleString("en-AU")}`;

function Slider({
  name,
  value,
  display,
  min,
  max,
  step,
  onChange,
}: {
  name: string;
  value: number;
  display: string;
  min: number;
  max: number;
  step: number;
  onChange: (n: number) => void;
}) {
  return (
    <label className="block">
      <span className="flex justify-between gap-4">
        <span>{name}</span>
        <span className="font-bold tabular-nums">{display}</span>
      </span>
      <input
        type="range"
        className="mt-2 h-6 w-full accent-signal"
        min={min}
        max={max}
        step={step}
        value={value}
        aria-valuetext={display}
        onChange={(e) => onChange(Number(e.target.value))}
      />
    </label>
  );
}

function RepaymentAnswer() {
  const [loan, setLoan] = useState(600000);
  const [rate, setRate] = useState(6.5);
  const { monthly, interest } = monthlyRepayment(loan, rate);
  return (
    <>
      <p className="text-3xl font-extrabold tabular-nums sm:text-4xl">{dollars(monthly)} a month</p>
      <p className="mt-2">Over 30 years you would pay {dollars(interest)} in interest.</p>
      <div className="mt-5 grid gap-5 sm:grid-cols-2">
        <Slider name="Loan" value={loan} display={dollars(loan)} min={200000} max={1500000} step={10000} onChange={setLoan} />
        <Slider name="Interest rate" value={rate} display={`${rate.toFixed(1)}%`} min={3} max={10} step={0.1} onChange={setRate} />
      </div>
    </>
  );
}

function EligibilityAnswer() {
  const [income, setIncome] = useState(90000);
  const [deposit, setDeposit] = useState(60000);
  const { eligible, checks } = checkEligibility(income, deposit, PROPERTY_VALUE);
  return (
    <>
      <p className="text-3xl font-extrabold sm:text-4xl">
        {eligible ? "Likely eligible" : "May not qualify"}
      </p>
      <ul className="mt-2">
        {checks.map((c) => (
          <li key={c.note}>
            {c.pass ? "Pass: " : "Fail: "}
            {c.note}
          </li>
        ))}
      </ul>
      <div className="mt-5 grid gap-5 sm:grid-cols-2">
        <Slider name="Income" value={income} display={dollars(income)} min={20000} max={250000} step={5000} onChange={setIncome} />
        <Slider name="Savings" value={deposit} display={dollars(deposit)} min={10000} max={200000} step={5000} onChange={setDeposit} />
      </div>
      <p className="mt-3 text-sm text-white/80">
        For a {dollars(PROPERTY_VALUE)} property, full-time work and no credit issues.
      </p>
    </>
  );
}

function TextAnswer({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <>
      <p className="text-3xl font-extrabold sm:text-4xl">{title}</p>
      <p className="mt-3 max-w-prose text-lg">{children}</p>
    </>
  );
}

function Answer({ line }: { line: LineId }) {
  switch (line) {
    case "calculator":
      return <RepaymentAnswer />;
    case "eligibility":
      return <EligibilityAnswer />;
    case "broker":
      return (
        <TextAnswer title="Handed to a broker">
          Bankruptcy, hardship, divorce and similar topics need personal advice. The agents
          don&apos;t guess. They stop and pass the enquiry to a human broker.
        </TextAnswer>
      );
    case "faq":
      return (
        <TextAnswer title="A savings account linked to your loan">
          You only pay interest on the difference. With a $500,000 loan and $20,000 in the offset
          account, interest is charged on $480,000.
        </TextAnswer>
      );
    case "website":
      return (
        <TextAnswer title="Read live from the page">
          Rates change, so this agent fetches the page when you ask instead of relying on memory.
          Try it in the live app.
        </TextAnswer>
      );
    case "general":
      return (
        <TextAnswer title="It runs Australia’s central bank">
          The Reserve Bank sets the cash rate, which influences what lenders charge. It also issues
          banknotes and works to keep the financial system stable.
        </TextAnswer>
      );
  }
}

export default function RouteMap() {
  const [index, setIndex] = useState(0);
  const [run, setRun] = useState(0);
  const [travelling, setTravelling] = useState(false);
  const mapRef = useRef<HTMLDivElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  const enquiry = enquiries[index];
  const line = lines.find((l) => l.id === enquiry.line)!;

  const send = (i: number) => {
    clearTimeout(timer.current);
    setIndex(i);
    setRun((r) => r + 1);
    // Keep the whole map and the top of the answer in view.
    mapRef.current?.scrollIntoView({ block: "nearest" });
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setTravelling(true);
    timer.current = setTimeout(() => setTravelling(false), TRAVEL_MS);
  };

  return (
    <div>
      <div className="grid items-center gap-x-12 gap-y-8 lg:grid-cols-[4fr_9fr]">
        <div>
          <h2 className="text-xl font-extrabold">Send an enquiry</h2>
          <ul className="mt-3 border-t-2 border-ink">
            {enquiries.map((e, i) => (
              <li key={e.line} className="border-b border-rule">
                <button
                  type="button"
                  aria-pressed={i === index}
                  onClick={() => send(i)}
                  className={`flex w-full items-center gap-3 px-2 py-2.5 text-left leading-snug ${
                    i === index ? "bg-paper font-bold" : "hover:bg-paper/60"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className="h-4 w-4 shrink-0 rounded-full"
                    style={{ background: lines.find((l) => l.id === e.line)!.color }}
                  />
                  {e.question}
                </button>
              </li>
            ))}
          </ul>
        </div>
        <div ref={mapRef} className="scroll-mb-48 scroll-mt-20">
          {layouts.map((layout) => (
            <Map key={layout.viewBox} layout={layout} active={enquiry.line} run={run} />
          ))}
        </div>
      </div>

      <div
        className="mt-8 min-h-104 border-t-[12px] bg-ink p-6 text-white sm:min-h-76 sm:p-8"
        style={{ borderColor: line.color }}
      >
        <p className="text-white/80">{enquiry.route}</p>
        <div className="mt-4 max-w-4xl" aria-live="polite">
          {travelling ? (
            <p className="text-3xl font-extrabold sm:text-4xl">On its way</p>
          ) : (
            <Answer line={enquiry.line} />
          )}
        </div>
      </div>
    </div>
  );
}
