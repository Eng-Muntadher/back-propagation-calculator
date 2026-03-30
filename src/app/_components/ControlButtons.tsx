"use client";

import React from "react";

type ControlButtonsProps = {
  error: string | null;
  useThirdInput: boolean;
  onToggleThirdInput: () => void;
  onRunStep: () => void;
  onTrain10Steps: () => void;
  onReset: () => void;
  onLoadExample: () => void;
};

export default function ControlButtons({
  error,
  useThirdInput,
  onToggleThirdInput,
  onRunStep,
  onTrain10Steps,
  onReset,
  onLoadExample,
}: ControlButtonsProps) {
  return (
    <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      {/* --- Control Buttons Section --- */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <button
          type="button"
          onClick={onToggleThirdInput}
          className="inline-flex h-10 items-center justify-center rounded-lg border border-slate-600 bg-slate-800/80 px-4 text-sm font-semibold text-slate-100 shadow-sm hover:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-slate-500 cursor-pointer"
          aria-pressed={useThirdInput}
          title={useThirdInput ? "Third input is on" : "Third input is off"}
        >
          Add/remove third input
        </button>

        {/* Run Step Button: Computes one step of forward/backprop */}
        <button
          type="button"
          onClick={onRunStep}
          className="inline-flex h-10 items-center justify-center rounded-lg bg-amber-500 px-4 text-sm font-semibold text-slate-950 shadow-sm hover:bg-amber-400 focus:outline-none focus:ring-2 focus:ring-amber-300 cursor-pointer"
        >
          Run Step
        </button>

        {/* Train 10 Steps Button: Runs 10 training steps in a row */}
        <button
          type="button"
          onClick={onTrain10Steps}
          className="inline-flex h-10 items-center justify-center rounded-lg bg-amber-600 px-4 text-sm font-semibold text-slate-50 shadow-sm hover:bg-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-300 cursor-pointer"
        >
          Train 10 Steps
        </button>

        {/* Load Example Button: Loads a preset example configuration */}
        <button
          type="button"
          onClick={onLoadExample}
          className="inline-flex h-10 items-center justify-center rounded-lg bg-sky-500 px-4 text-sm font-semibold text-slate-950 shadow-sm hover:bg-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-300 cursor-pointer"
        >
          Load Example
        </button>

        {/* Reset Button: Clears all inputs and history */}
        <button
          type="button"
          onClick={onReset}
          className="inline-flex h-10 items-center justify-center rounded-lg bg-slate-800 px-4 text-sm font-semibold text-slate-100 shadow-sm hover:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-slate-600 cursor-pointer"
        >
          Reset
        </button>
      </div>

      {/* --- Error Message Section --- */}
      {error ? <p className="text-sm text-red-400">{error}</p> : null}
    </div>
  );
}
