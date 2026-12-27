"use client";

import { useEffect, useRef, useState } from "react";
import { experience } from "@/lib/data";
import { Ibis, Kangaroo, Koala, Penguin } from "./Animals";
import { OperaHouse, Skyline, ThreeSisters, Train, TwelveApostles, Uluru } from "./Scenery";

const stops = [...experience].reverse();

// The jobs were all in Sydney; these are the views from the train.
const views = [
  { place: "Twelve Apostles", box: "0 0 200 120", animal: <><Penguin /><Penguin x={84} /></> },
  { place: "Uluru", box: "-14 -10 124 130", animal: <Kangaroo /> },
  { place: "Blue Mountains", box: "-2 -62 158 182", animal: <Koala /> },
  { place: "Sydney", box: "-6 0 132 122", animal: <Ibis /> },
];

type Rgb = [number, number, number];
type Light = { sky: Rgb; "train-window": Rgb; band: Rgb; hills: Rgb; city: Rgb; water: Rgb; sail: Rgb };

// Evenly spaced through the ride. The in-between steps (afternoon pink, dusk
// violet) stop blue fading to orange through grey.
const lights: Light[] = [
  { sky: [157, 220, 224], "train-window": [29, 21, 72], band: [214, 242, 232], hills: [94, 176, 160], city: [232, 164, 92], water: [11, 108, 138], sail: [255, 250, 240] },
  { sky: [120, 204, 226], "train-window": [29, 21, 72], band: [190, 232, 232], hills: [214, 190, 130], city: [226, 122, 66], water: [222, 170, 104], sail: [255, 253, 248] },
  { sky: [86, 186, 226], "train-window": [29, 21, 72], band: [176, 224, 238], hills: [244, 180, 104], city: [204, 70, 42], water: [232, 122, 62], sail: [255, 255, 255] },
  { sky: [247, 159, 180], "train-window": [29, 21, 72], band: [253, 205, 168], hills: [192, 120, 170], city: [170, 60, 84], water: [120, 70, 130], sail: [255, 246, 232] },
  { sky: [255, 158, 84], "train-window": [29, 21, 72], band: [255, 206, 96], hills: [226, 104, 104], city: [146, 50, 104], water: [70, 38, 110], sail: [255, 226, 176] },
  { sky: [150, 60, 130], "train-window": [255, 194, 61], band: [226, 92, 112], hills: [104, 44, 116], city: [58, 28, 88], water: [48, 30, 96], sail: [230, 190, 214] },
  { sky: [29, 21, 72], "train-window": [255, 194, 61], band: [50, 36, 110], hills: [42, 30, 94], city: [13, 9, 40], water: [20, 14, 56], sail: [178, 160, 226] },
];

const keys = ["sky", "train-window", "band", "hills", "city", "water", "sail"] as const;
const clamp = (n: number) => Math.min(Math.max(n, 0), 1);

// Dwell at each stop, then travel.
function rideAt(progress: number) {
  const last = stops.length - 1;
  const pos = progress * last;
  const from = Math.min(Math.floor(pos), last - 1);
  const t = clamp((pos - from - 0.22) / 0.56);
  return from + t * t * (3 - 2 * t);
}

function vars(at: number): Record<string, string> {
  const last = stops.length - 1;
  const scaled = (at / last) * (lights.length - 1);
  const i = Math.min(Math.floor(scaled), lights.length - 2);
  const mix = scaled - i;
  const out: Record<string, string> = {
    "--at": at.toFixed(4),
    "--p": (at / last).toFixed(4),
    "--night": clamp((at / last - 0.72) / 0.2).toFixed(3),
  };
  for (const k of keys) {
    const rgb = lights[i][k].map((c, n) => Math.round(c + (lights[i + 1][k][n] - c) * mix));
    out[`--${k}`] = `rgb(${rgb.join(" ")})`;
  }
  return out;
}

// Slides a wide layer so its two ends line up with the two ends of the ride.
const pan = (width: number) => ({
  transform: `translateX(calc(var(--p) * (100vw - ${width / 9}svh)))`,
  width: `${width / 9}svh`,
});

export default function Journey() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const box = el.getBoundingClientRect();
      const range = box.height - window.innerHeight;
      if (range <= 0) return;
      const at = rideAt(clamp(-box.top / range));
      for (const [k, v] of Object.entries(vars(at))) el.style.setProperty(k, v);
      setActive(Math.round(at));
    };
    const request = () => {
      frame ||= requestAnimationFrame(update);
    };
    request();
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", request);
    };
  }, []);

  return (
    <section
      id="experience"
      ref={root}
      aria-labelledby="ride-title"
      className="ride relative"
      style={{ ...vars(0), height: `${stops.length * 110}svh` }}
    >
      <div className="ride-stage sticky top-0 h-svh overflow-hidden">
        <div className="ride-scene absolute inset-0" aria-hidden="true" style={{ background: "var(--sky)" }}>
          <div className="absolute inset-x-0 bottom-0 top-[38%]" style={{ background: "var(--band)" }} />

          <svg viewBox="0 0 1600 500" preserveAspectRatio="xMidYMin slice" className="absolute inset-x-0 top-0 h-1/2 w-full" style={{ opacity: "var(--night)" }}>
            {Array.from({ length: 46 }, (_, i) => (
              <circle key={i} cx={(i * 397) % 1600} cy={(i * 173) % 480} r={1.5 + (i % 3)} fill="#fffaf0" />
            ))}
          </svg>
          <div
            className="absolute left-[72vw] aspect-square w-[24svh] rounded-full bg-sun"
            style={{ top: "calc(12svh + var(--p) * 85svh)" }}
          />
          <div
            className="absolute left-[80vw] aspect-square w-[13svh] rounded-full bg-[#cfc3f0]"
            style={{ top: "calc(70svh - var(--night) * 58svh)", opacity: "var(--night)" }}
          />

          <svg viewBox="0 0 2700 900" className="absolute left-0 top-0 h-full max-w-none" style={pan(2700)}>
            <path
              d="M0,560 Q180,470 380,540 T760,520 T1180,555 T1600,500 T2050,550 T2700,500 V900 H0 Z"
              fill="var(--hills)"
            />
          </svg>

          <svg viewBox="0 0 5600 900" className="absolute left-0 top-0 h-full max-w-none" style={pan(5600)}>
            <g transform="translate(20 645)">
              <TwelveApostles fill="var(--city)" shade="var(--color-ink)" />
            </g>
            <g transform="translate(1690 645)">
              <Uluru fill="var(--city)" shade="var(--water)" />
            </g>
            <g transform="translate(3060 645)">
              <ThreeSisters fill="var(--city)" shade="var(--water)" />
            </g>
            <g transform="translate(4520 645)">
              <Skyline fill="var(--city)" tower="var(--city)" lights="var(--night)" />
            </g>
            <g transform="translate(5130 645)">
              <OperaHouse sail="var(--sail)" shade="var(--band)" base="var(--water)" />
            </g>
          </svg>
          <div className="absolute inset-x-0 bottom-0 top-[71%]" style={{ background: "var(--water)" }} />

          {/* The line itself: viaduct, platforms, and the train that stays put. */}
          <div className="absolute inset-x-0 bottom-0 top-[83%] bg-ink" />
          <svg className="absolute inset-x-0 bottom-0 h-[15%] w-full">
            <defs>
              <pattern
                id="arches"
                width="150"
                height="400"
                patternUnits="userSpaceOnUse"
              >
                <path d="M18,400 V68 A57,50 0 0 1 132,68 V400 Z" fill="var(--water)" />
              </pattern>
            </defs>
            <rect
              width="700vw"
              height="100%"
              fill="url(#arches)"
              style={{ transform: "translateX(calc(var(--at) * var(--stop-gap) * -1))" }}
            />
          </svg>
          {stops.map((job, i) => (
            <div
              key={job.period}
              className="absolute top-[83%] w-[min(88vw,46rem)] -translate-x-1/2"
              style={{ left: `calc(var(--train-x) + (${i} - var(--at)) * var(--stop-gap))` }}
            >
              <div className="h-3 bg-sun" />
              <p className="mx-auto mt-4 w-fit bg-sail px-4 pb-1 pt-2 text-center font-extrabold">
                {views[i].place}
              </p>
              <svg
                viewBox={views[i].box}
                className="absolute bottom-full left-[calc(100%+3rem)] hidden h-[19svh] overflow-visible xl:block"
              >
                {views[i].animal}
              </svg>
            </div>
          ))}
          <Train className="absolute left-[var(--train-x)] top-[83%] w-[min(84vw,42rem)] -translate-x-1/2 -translate-y-full" />
        </div>

        <div className="relative mx-auto h-full max-w-7xl px-5 pt-24 sm:px-8 sm:pt-28">
          <h2
            id="ride-title"
            className="poster-type w-fit bg-ink px-4 pb-1.5 pt-3 text-3xl text-sail sm:text-4xl"
          >
            Experience
          </h2>
          <ol className="ride-cards absolute inset-x-5 top-40 sm:inset-x-8 sm:top-48">
            {stops.map((job, i) => (
              <li
                key={job.period}
                data-active={i === active}
                className="ride-card absolute inset-x-0 top-0 max-w-2xl bg-sail p-5 sm:p-7"
              >
                <svg
                  viewBox={views[i].box}
                  aria-hidden="true"
                  className="absolute bottom-full right-5 h-20 xl:hidden"
                >
                  {views[i].animal}
                </svg>
                <h3 className="sign-type text-2xl sm:text-3xl">{job.company}</h3>
                <p className="mt-1 font-bold sm:text-lg">{job.role}</p>
                <p className="text-ink-muted">{job.period}, in Sydney</p>
                <ul className="mt-3 space-y-2 leading-snug">
                  {job.points.map((point, n) => (
                    <li key={point} className={n > 2 ? "hidden md:list-item" : undefined}>
                      {point}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
