"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { useLang } from "@/components/Lang";
import { useMotion } from "@/components/Motion";
import { decimal, number, rupiah, shortDate, signedPercent } from "@/lib/format";
import { coalReport, prices, PUBLISHED } from "@/data/coal-paradox";

// The Coal Paradox, laid out like the first page of a research note:
//   1. a masthead (NiFi Research, date, sector),
//   2. the report itself as a physical object you can tilt, next to its
//      title, summary, contents and authors,
//   3. "Figure 1": the finding as the headline, then AADI against the JCI
//      from the day the report came out to AADI's highest close.
// Both chart lines are indexed to the publication-day close, so they share
// one axis and start at zero. Scrubbing the chart (pointer, touch or arrow
// keys) updates the reading in its corner; a brace marks how far AADI ended
// above the index. The same numbers are in the Table tab.

const AADI = "#8FAEFF"; // the site's cool accent
const JCI = "#7C8799"; // neutral benchmark, drawn dashed
const INK = "#0D0F12";

const pubIndex = prices.findIndex((row) => row[0] === PUBLISHED);
const base = prices[pubIndex];
const points = prices.map(([date, aadi, jci]) => ({
  date,
  aadi,
  jci,
  a: (aadi / base[1] - 1) * 100,
  j: (jci / base[2] - 1) * 100,
}));
// AADI's highest close on or after publication.
const peakIndex = points.reduce((best, p, i) => (i >= pubIndex && p.aadi > points[best].aadi ? i : best), pubIndex);
const peak = points[peakIndex];
const series = points.slice(pubIndex, peakIndex + 1);

const lineKey = (color, dashed) => (
  <svg width="18" height="6" aria-hidden="true" className="flex-none">
    <line x1="1" y1="3" x2="17" y2="3" stroke={color} strokeWidth="2" strokeLinecap="round" strokeDasharray={dashed ? "4 4" : undefined} />
  </svg>
);

const joinNames = (names, and) => `${names.slice(0, -1).join(", ")} ${and} ${names[names.length - 1]}`;

/* ── The report as an object ─────────────────────────────────────────── */

// A CSS 3D report: cover, spine, page edges and back. It leans toward the
// pointer on devices with a mouse; with reduced motion it stays still.
function ReportObject({ alt, spine }) {
  const { reduced } = useMotion();
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const W = 252;
  const H = Math.round((W * 1274) / 900);
  const T = 30; // thickness

  const onMove = (e) => {
    if (reduced || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    setTilt({ x: (e.clientX - r.left) / r.width - 0.5, y: (e.clientY - r.top) / r.height - 0.5 });
  };
  // Turned so the page edges show on the right, like a report on a desk.
  const ry = -36 + tilt.x * 30;
  const rx = 4 - tilt.y * 10;

  const face = "absolute left-0 top-0 [backface-visibility:hidden]";
  return (
    <div
      onPointerMove={onMove}
      onPointerLeave={() => setTilt({ x: 0, y: 0 })}
      className="relative flex h-[320px] items-center justify-center overflow-hidden rounded-[1.5rem] border border-white/[0.08] bg-[radial-gradient(70%_60%_at_50%_42%,rgba(143,174,255,0.22),transparent_72%),linear-gradient(180deg,#11151C,#0B0D11)] sm:h-[460px]"
    >
      {/* Floor line and shadow */}
      <div aria-hidden="true" className="absolute inset-x-0 bottom-[17%] h-px bg-white/[0.06]" />
      <div
        aria-hidden="true"
        className="absolute bottom-[13%] left-1/2 h-8 w-[180px] -translate-x-1/2 rounded-[50%] bg-black/70 blur-xl sm:w-[230px]"
      />

      <div className="scale-[0.7] [perspective:1400px] sm:scale-100">
        <div
          className="relative [transform-style:preserve-3d]"
          style={{
            width: W,
            height: H,
            transform: `rotateX(${rx}deg) rotateY(${ry}deg)`,
            transition: "transform 0.5s cubic-bezier(0.2, 0.7, 0.2, 1)",
          }}
        >
          {/* Cover */}
          <div className={`${face} overflow-hidden rounded-r-[3px]`} style={{ width: W, height: H, transform: `translateZ(${T / 2}px)` }}>
            <Image src={coalReport.cover} alt={alt} width={900} height={1274} sizes="240px" className="h-full w-full object-cover" priority={false} />
            {/* Light across the cover, moving with the tilt */}
            <div
              aria-hidden="true"
              className="absolute inset-0 mix-blend-screen"
              style={{
                background: `linear-gradient(105deg, transparent ${30 + tilt.x * 30}%, rgba(255,255,255,0.14) ${45 + tilt.x * 30}%, transparent ${60 + tilt.x * 30}%)`,
              }}
            />
            <div aria-hidden="true" className="absolute inset-y-0 left-0 w-3 bg-gradient-to-r from-black/50 to-transparent" />
          </div>
          {/* Back */}
          <div className={`${face} bg-[#0c0c0d]`} style={{ width: W, height: H, transform: `rotateY(180deg) translateZ(${T / 2}px)` }} />
          {/* Spine */}
          <div
            aria-hidden="true"
            className={`${face} flex items-center justify-center bg-gradient-to-r from-[#050505] via-[#1a1a1c] to-[#0b0b0c]`}
            style={{ width: T, height: H, left: (W - T) / 2, transform: `rotateY(-90deg) translateZ(${W / 2}px)` }}
          >
            <span className="whitespace-nowrap font-display text-[8px] font-bold uppercase tracking-[0.28em] text-white/70 [writing-mode:vertical-rl]">
              {spine}
            </span>
          </div>
          {/* Page edges */}
          <div
            aria-hidden="true"
            className={face}
            style={{
              width: T,
              height: H - 4,
              top: 2,
              left: (W - T) / 2,
              transform: `rotateY(90deg) translateZ(${W / 2 - 2}px)`,
              background: "repeating-linear-gradient(90deg, #ECE7DD 0 1px, #C9C2B4 1px 2px)",
            }}
          />
          <div
            aria-hidden="true"
            className={face}
            style={{
              width: W - 4,
              height: T,
              top: (H - T) / 2,
              transform: `rotateX(90deg) translateZ(${H / 2 - 2}px)`,
              background: "repeating-linear-gradient(0deg, #ECE7DD 0 1px, #C9C2B4 1px 2px)",
            }}
          />
          <div
            aria-hidden="true"
            className={face}
            style={{
              width: W - 4,
              height: T,
              top: (H - T) / 2,
              transform: `rotateX(-90deg) translateZ(${H / 2 - 2}px)`,
              background: "#BDB6A8",
            }}
          />
        </div>
      </div>
    </div>
  );
}

/* ── Figure 1 ─────────────────────────────────────────────────────────── */

// Smooth line through every point without overshooting (monotone cubic,
// the same rule as d3's curveMonotoneX). The curve passes through each
// real close, so reading a day still lands on the exact value.
function tangents(pts) {
  const n = pts.length;
  const s = [];
  for (let i = 0; i < n - 1; i++) s.push((pts[i + 1][1] - pts[i][1]) / (pts[i + 1][0] - pts[i][0]));
  const t = [s[0]];
  for (let i = 1; i < n - 1; i++) {
    if (s[i - 1] * s[i] <= 0) {
      t.push(0);
    } else {
      const h0 = pts[i][0] - pts[i - 1][0];
      const h1 = pts[i + 1][0] - pts[i][0];
      const p = (s[i - 1] * h1 + s[i] * h0) / (h0 + h1);
      t.push(Math.sign(s[i]) * Math.min(Math.abs(s[i - 1]), Math.abs(s[i]), 0.5 * Math.abs(p)) * 2);
    }
  }
  t.push(s[n - 2]);
  return t;
}
const f1 = (v) => v.toFixed(1);
function curve(pts, { reverse = false, move = true } = {}) {
  const t = tangents(pts);
  const seg = (i) => {
    const [x0, y0] = pts[i];
    const [x1, y1] = pts[i + 1];
    const h = (x1 - x0) / 3;
    return [x0 + h, y0 + t[i] * h, x1 - h, y1 - t[i + 1] * h];
  };
  let d = "";
  if (!reverse) {
    d = `${move ? "M" : "L"}${f1(pts[0][0])},${f1(pts[0][1])}`;
    for (let i = 0; i < pts.length - 1; i++) {
      const [a, b, c, e] = seg(i);
      d += `C${f1(a)},${f1(b)} ${f1(c)},${f1(e)} ${f1(pts[i + 1][0])},${f1(pts[i + 1][1])}`;
    }
  } else {
    const n = pts.length - 1;
    d = `${move ? "M" : "L"}${f1(pts[n][0])},${f1(pts[n][1])}`;
    for (let i = n - 1; i >= 0; i--) {
      const [a, b, c, e] = seg(i);
      d += `C${f1(c)},${f1(e)} ${f1(a)},${f1(b)} ${f1(pts[i][0])},${f1(pts[i][1])}`;
    }
  }
  return d;
}

// A curly brace from y1 to y2 at x, opening to the right.
function brace(x, y1, y2) {
  const w = 7;
  const mid = (y1 + y2) / 2;
  const r = Math.min(9, Math.abs(y2 - y1) / 4);
  return [
    `M${x},${y1}`,
    `Q${x + w},${y1} ${x + w},${y1 + r}`,
    `L${x + w},${mid - r}`,
    `Q${x + w},${mid} ${x + 2 * w},${mid}`,
    `Q${x + w},${mid} ${x + w},${mid + r}`,
    `L${x + w},${y2 - r}`,
    `Q${x + w},${y2} ${x},${y2}`,
  ].join(" ");
}

function Chart() {
  const { lang, t } = useLang();
  const { reduced } = useMotion();
  const C = t.coal;
  const box = useRef(null);
  const [width, setWidth] = useState(900);
  const [drawn, setDrawn] = useState(false);
  const [hover, setHover] = useState(null);

  // Draw at the real pixel width so labels keep their size on phones.
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => setWidth(Math.max(280, Math.round(entry.contentRect.width))));
    ro.observe(el);
    const io = new IntersectionObserver(([entry]) => entry.isIntersecting && setDrawn(true), { threshold: 0.3 });
    io.observe(el);
    return () => {
      ro.disconnect();
      io.disconnect();
    };
  }, []);

  const data = series;
  const last = data.length - 1;
  const narrow = width < 560;
  // On phones the reading sits above the plot; on wider screens it sits in
  // the empty top-left corner of the plot (the line starts low and ends high).
  const H = narrow ? 400 : 420;
  const m = { top: narrow ? 128 : 36, right: narrow ? 78 : 132, bottom: 34, left: narrow ? 34 : 44 };
  const plotW = width - m.left - m.right;
  const plotH = H - m.top - m.bottom;

  const values = data.flatMap((p) => [p.a, p.j]);
  const lo = Math.min(0, ...values);
  const hi = Math.max(...values);
  const y0 = lo - (hi - lo) * 0.1;
  const y1 = hi + (hi - lo) * 0.06;
  const ticks = [];
  for (let v = 10; v <= y1; v += 10) ticks.push(v);

  const x = (i) => m.left + (i / last) * plotW;
  const y = (v) => m.top + (1 - (v - y0) / (y1 - y0)) * plotH;
  const ptsA = data.map((p, i) => [x(i), y(p.a)]);
  const ptsJ = data.map((p, i) => [x(i), y(p.j)]);
  const lineA = curve(ptsA);
  const lineJ = curve(ptsJ);
  const gapArea = `${lineA}${curve(ptsJ, { reverse: true, move: false })}Z`;

  const pick = (clientX) => {
    const rect = box.current.getBoundingClientRect();
    const ratio = (clientX - rect.left - m.left) / plotW;
    setHover(Math.max(0, Math.min(last, Math.round(ratio * last))));
  };
  const onKey = (e) => {
    if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(e.key)) return;
    e.preventDefault();
    if (e.key === "Home") return setHover(0);
    if (e.key === "End") return setHover(last);
    setHover((h) => Math.max(0, Math.min(last, (h ?? last) + (e.key === "ArrowRight" ? 1 : -1))));
  };

  const i = hover ?? last;
  const p = data[i];
  const end = data[last];
  const ex = x(last);
  const pubText = shortDate(PUBLISHED, lang);
  const show = drawn || reduced;
  const fade = (delay) => ({ opacity: show ? 1 : 0, transition: reduced ? "none" : `opacity 0.7s ease ${delay}s` });
  const dateTagW = 92;
  const dateTagX = Math.max(m.left, Math.min(m.left + plotW - dateTagW, x(i) - dateTagW / 2));

  return (
    <div
      ref={box}
      tabIndex={0}
      role="group"
      aria-label={C.chartAlt(pubText, shortDate(peak.date, lang), signedPercent(peak.a, lang), signedPercent(peak.j, lang))}
      onKeyDown={onKey}
      onBlur={() => setHover(null)}
      className="relative select-none rounded-2xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cool"
      style={{ touchAction: "pan-y" }}
    >
      {/* The reading: the day under the pointer, or the latest close */}
      <div
        aria-live="polite"
        className="pointer-events-none absolute z-10 tabular-nums"
        style={{ left: narrow ? 0 : m.left + 16, top: narrow ? 0 : m.top - 4 }}
      >
        <p className="text-xs font-medium text-slate-400 sm:text-sm">
          {shortDate(p.date, lang)}
          {hover == null && <span className="text-slate-500"> · {C.latest}</span>}
        </p>
        <p className="mt-1.5 flex items-baseline gap-2.5">
          <span className="text-sm font-semibold text-cool">AADI</span>
          <span className="font-display text-[2.1rem] font-extrabold leading-none tracking-tight text-white sm:text-5xl">
            {signedPercent(p.a, lang)}
          </span>
        </p>
        <p className="mt-2 flex flex-wrap items-baseline gap-x-4 gap-y-1 text-sm text-slate-400">
          <span>{rupiah(p.aadi, lang)}</span>
          <span>
            {C.index} <span className="font-semibold text-slate-200">{signedPercent(p.j, lang)}</span>
          </span>
          <span>
            {C.gap} <span className="font-semibold text-slate-200">{decimal(p.a - p.j, lang)}</span> {C.gapShort}
          </span>
        </p>
      </div>

      <svg
        width="100%"
        height={H}
        viewBox={`0 0 ${width} ${H}`}
        aria-hidden="true"
        className="block cursor-crosshair overflow-visible"
        onPointerMove={(e) => pick(e.clientX)}
        onPointerDown={(e) => pick(e.clientX)}
        onPointerLeave={() => setHover(null)}
      >
        <defs>
          <linearGradient id="coal-stroke" gradientUnits="userSpaceOnUse" x1={m.left} y1="0" x2={ex} y2="0">
            <stop offset="0" stopColor="#4E64B8" />
            <stop offset="0.55" stopColor={AADI} />
            <stop offset="1" stopColor="#E4EBFF" />
          </linearGradient>
          <linearGradient id="coal-fill" gradientUnits="userSpaceOnUse" x1="0" y1={y(hi)} x2="0" y2={y(0)}>
            <stop offset="0" stopColor={AADI} stopOpacity="0.30" />
            <stop offset="1" stopColor={AADI} stopOpacity="0.02" />
          </linearGradient>
          <linearGradient id="coal-cross" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ffffff" stopOpacity="0" />
            <stop offset="0.5" stopColor="#ffffff" stopOpacity="0.55" />
            <stop offset="1" stopColor="#ffffff" stopOpacity="0.08" />
          </linearGradient>
          <filter id="coal-glow" x="-10%" y="-30%" width="120%" height="160%">
            <feGaussianBlur stdDeviation="7" />
          </filter>
        </defs>

        {/* Quiet guides: dotted lines, faint labels in the left margin */}
        <line x1={m.left} x2={ex} y1={y(0)} y2={y(0)} stroke="#ffffff" strokeOpacity="0.22" />
        <text x={m.left - 10} y={y(0) + 3.5} textAnchor="end" className="fill-slate-500 text-[10px] tabular-nums">
          0%
        </text>
        {ticks.map((v) => (
          <g key={v}>
            <line
              x1={m.left}
              x2={ex}
              y1={y(v)}
              y2={y(v)}
              stroke="#ffffff"
              strokeOpacity="0.16"
              strokeDasharray="1 7"
              strokeLinecap="round"
            />
            <text x={m.left - 10} y={y(v) + 3.5} textAnchor="end" className="fill-slate-500 text-[10px] tabular-nums">
              +{v}%
            </text>
          </g>
        ))}

        {/* The report came out */}
        <g style={fade(0.2)}>
          <line x1={x(0)} x2={x(0)} y1={y(0)} y2={y(0) - (narrow ? 96 : 70)} stroke="#ffffff" strokeOpacity="0.5" strokeDasharray="1 4" strokeLinecap="round" />
          <circle cx={x(0)} cy={y(0)} r="3.5" fill="#ffffff" />
          <text x={x(0) + 8} y={y(0) - (narrow ? 88 : 62)} className="fill-white text-[12px] font-semibold">
            {C.marker}
          </text>
          {!narrow && (
            <text x={x(0) + 8} y={y(0) - 47} className="fill-slate-400 text-[11px]">
              {pubText}
            </text>
          )}
        </g>

        {/* The gap between the lines */}
        <path d={gapArea} fill="url(#coal-fill)" style={fade(1)} />

        {/* JCI: soft dotted line */}
        <path
          d={lineJ}
          fill="none"
          stroke={JCI}
          strokeWidth="2"
          strokeDasharray="0.5 5"
          strokeLinecap="round"
          style={fade(0.6)}
        />

        {/* AADI: glow underneath, then the line, drawn in */}
        <path d={lineA} fill="none" stroke={AADI} strokeWidth="6" strokeOpacity="0.45" filter="url(#coal-glow)" style={fade(1.2)} />
        <path
          d={lineA}
          pathLength="1"
          fill="none"
          stroke="url(#coal-stroke)"
          strokeWidth="3"
          strokeLinejoin="round"
          strokeLinecap="round"
          strokeDasharray="1"
          style={{
            strokeDashoffset: show ? 0 : 1,
            transition: reduced ? "none" : "stroke-dashoffset 1.6s cubic-bezier(0.35, 0.1, 0.2, 1)",
          }}
        />

        {/* Line names, tucked above and below the line ends */}
        <g style={fade(1.3)}>
          <text x={ex - 12} y={y(end.a) - 12} textAnchor="end" className="fill-white text-[12px] font-semibold">
            AADI
          </text>
          <text x={ex - 12} y={y(end.j) + 22} textAnchor="end" className="fill-slate-400 text-[12px] font-medium">
            {C.index}
          </text>
        </g>

        {/* Brace: how far AADI ended above the JCI */}
        <g style={fade(1.6)}>
          <path d={brace(ex + 12, y(end.a), y(end.j))} fill="none" stroke="#ffffff" strokeOpacity="0.7" strokeWidth="1.5" strokeLinecap="round" />
          <text x={ex + 34} y={(y(end.a) + y(end.j)) / 2 - (narrow ? 2 : 4)} className="fill-white font-display text-[20px] font-extrabold tabular-nums">
            {decimal(end.a - end.j, lang)}
          </text>
          <text x={ex + 34} y={(y(end.a) + y(end.j)) / 2 + (narrow ? 14 : 14)} className="fill-slate-400 text-[11px]">
            {narrow ? C.gapShort : C.gapAbove}
          </text>
        </g>

        {/* End points; AADI's pulses */}
        <circle cx={ex} cy={y(end.j)} r="4" fill={JCI} stroke={INK} strokeWidth="2" style={fade(0.9)} />
        <g style={fade(1.5)}>
          {!reduced && (
            <circle cx={ex} cy={y(end.a)} r="5" fill={AADI} className="coal-pulse" style={{ transformBox: "fill-box", transformOrigin: "center" }} />
          )}
          <circle cx={ex} cy={y(end.a)} r="5" fill="#E4EBFF" stroke={INK} strokeWidth="2" />
        </g>

        {/* Reading one day */}
        {hover != null && (
          <g>
            <line x1={x(i)} x2={x(i)} y1={m.top} y2={y(0)} stroke="url(#coal-cross)" />
            <line x1={x(i)} x2={x(i)} y1={y(p.a)} y2={y(p.j)} stroke="#ffffff" strokeWidth="1.5" strokeOpacity="0.8" />
            <circle cx={x(i)} cy={y(p.j)} r="4" fill={JCI} stroke={INK} strokeWidth="2" />
            <circle cx={x(i)} cy={y(p.a)} r="5.5" fill="#E4EBFF" stroke={INK} strokeWidth="2.5" />
          </g>
        )}

        {/* Dates: first and last, or the day being read */}
        {hover == null ? (
          <>
            <text x={x(0)} y={H - 8} className="fill-slate-500 text-[11px]">
              {shortDate(data[0].date, lang)}
            </text>
            <text x={ex} y={H - 8} textAnchor="end" className="fill-slate-500 text-[11px]">
              {shortDate(end.date, lang)}
            </text>
          </>
        ) : (
          <g transform={`translate(${dateTagX}, ${H - 24})`}>
            <rect width={dateTagW} height="22" rx="11" fill="#ffffff" />
            <text x={dateTagW / 2} y="15" textAnchor="middle" className="fill-[#0D0F12] text-[11px] font-semibold">
              {shortDate(p.date, lang)}
            </text>
          </g>
        )}
      </svg>
    </div>
  );
}

function DataTable() {
  const { lang, t } = useLang();
  const C = t.coal;
  return (
    <div className="scroll-quiet mt-6 max-h-[360px] overflow-y-auto rounded-xl border border-white/10">
      <table className="w-full text-left text-sm tabular-nums">
        <caption className="sr-only">{C.chartTitle}</caption>
        <thead className="sticky top-0 bg-ink-800 text-xs text-slate-400">
          <tr>
            {C.cols.map((col, i) => (
              <th key={col} scope="col" className={`px-4 py-2.5 font-medium ${i ? "text-right" : ""}`}>
                {col}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {series
            .slice()
            .reverse()
            .map((p) => (
              <tr key={p.date} className="border-t border-white/[0.06] text-slate-300">
                <th scope="row" className="px-4 py-2 font-normal">
                  {shortDate(p.date, lang)}
                </th>
                <td className="px-4 py-2 text-right">{number(p.aadi, lang)}</td>
                <td className="px-4 py-2 text-right text-white">{signedPercent(p.a, lang)}</td>
                <td className="px-4 py-2 text-right">{number(p.jci, lang)}</td>
                <td className="px-4 py-2 text-right text-white">{signedPercent(p.j, lang)}</td>
              </tr>
            ))}
        </tbody>
      </table>
    </div>
  );
}

function Figure() {
  const { lang, t } = useLang();
  const C = t.coal;
  const [view, setView] = useState("chart");
  const pubText = shortDate(PUBLISHED, lang);
  const peakText = shortDate(peak.date, lang);
  const tabs = useMemo(() => [{ id: "chart", label: C.tabs[0] }, { id: "table", label: C.tabs[1] }], [C]);

  return (
    <figure aria-labelledby="coal-figure" className="mt-12 border-t border-white/10 pt-8 sm:mt-16 sm:pt-10">
      <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-5">
        <div className="max-w-3xl">
          <p className="text-sm text-slate-400">
            <span className="font-semibold text-white">{C.figure}</span>
            <span className="mx-2 text-slate-600" aria-hidden="true">/</span>
            {C.chartTitle}
          </p>
          <h4 id="coal-figure" className="mt-3 font-display text-3xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-[2.6rem]">
            {C.headA} <span className="text-cool">{signedPercent(peak.a, lang).slice(1)}</span>
            {C.headJ} {signedPercent(peak.j, lang).slice(1)}.
          </h4>
          <p className="mt-3 text-sm leading-relaxed text-slate-400">{C.span(pubText, peakText)}</p>
        </div>
        <div role="tablist" aria-label={C.figure} className="flex gap-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              id={`coal-tab-${tab.id}`}
              aria-selected={view === tab.id}
              aria-controls={`coal-panel-${tab.id}`}
              onClick={() => setView(tab.id)}
              className="chip"
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-8">
        {view === "chart" ? (
          <div id="coal-panel-chart" role="tabpanel" aria-labelledby="coal-tab-chart">
            <Chart />
            <p className="mt-3 text-xs text-slate-500">{C.hint}</p>
          </div>
        ) : (
          <div id="coal-panel-table" role="tabpanel" aria-labelledby="coal-tab-table">
            <DataTable />
          </div>
        )}
      </div>

      <figcaption className="mt-6 max-w-3xl text-xs leading-relaxed text-slate-400">
        {C.note(pubText, peakText)} {C.disclaimer}
      </figcaption>
    </figure>
  );
}

/* ── The block ────────────────────────────────────────────────────────── */

export default function CoalFeature() {
  const { lang, t } = useLang();
  const C = t.coal;

  return (
    <article aria-labelledby="coal-title">
      {/* Masthead */}
      <header className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-y border-white/10 py-3.5">
        <Image src="/logos/nifi-research-white.png" alt="NiFi Research" width={1200} height={236} className="h-[18px] w-auto sm:h-5" />
        <p className="text-xs text-slate-400 sm:text-sm">
          <span className="text-white">{C.tag}</span>
          <span className="mx-2 text-slate-600" aria-hidden="true">/</span>
          {C.published(shortDate(PUBLISHED, lang))}
          <span className="mx-2 text-slate-600" aria-hidden="true">/</span>
          {C.sector}
        </p>
      </header>

      <div className="grid gap-8 pt-8 sm:pt-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-center lg:gap-14">
        <ReportObject alt={C.coverAlt} spine={`${coalReport.title} · NiFi Research`} />

        <div>
          <h3 id="coal-title" className="text-[2.6rem] leading-[0.98] tracking-tight sm:text-6xl">
            {coalReport.title}
          </h3>
          <p className="mt-4 max-w-xl text-lg leading-snug text-slate-300">{coalReport.subtitle}</p>
          <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-slate-400">{C.lead}</p>

          <p className="mt-8 text-sm font-semibold text-white">{C.topicsLabel}</p>
          <ol className="mt-3 grid border-t border-white/10 sm:grid-cols-2">
            {C.topics.map((topic, i) => (
              <li
                key={topic}
                className="flex items-baseline gap-4 border-b border-white/10 py-3.5 sm:odd:pr-6 sm:even:border-l sm:even:pl-6"
              >
                <span className="w-5 flex-none font-display text-xl font-bold tabular-nums text-cool">{i + 1}</span>
                <span className="text-sm leading-snug text-slate-200">{topic}</span>
              </li>
            ))}
          </ol>

          <p className="mt-6 text-sm leading-relaxed text-slate-400">
            {C.by} <span className="text-slate-200">{joinNames(coalReport.authors, C.and)}</span>
          </p>
        </div>
      </div>

      <Figure />
    </article>
  );
}
