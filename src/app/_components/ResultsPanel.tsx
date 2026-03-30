"use client";

import React from "react";
import type { StepResult } from "./BackpropPlayground";

type ResultsPanelProps = {
  stepResult: StepResult | null;
  useThirdInput: boolean;
  formatNumber: (n: number) => string;
};

export default function ResultsPanel({
  stepResult,
  useThirdInput,
  formatNumber,
}: ResultsPanelProps) {
  return (
    <section className="mt-6 rounded-2xl border border-slate-800 bg-slate-900/60 p-6 shadow-sm">
      {/* ---- Panel Title ---- */}
      <h2 className="mb-4 text-sm font-semibold tracking-wide text-slate-200">
        Output
      </h2>

      {/* ---- If no stepResult, show a helper message ---- */}
      {!stepResult ? (
        <p className="text-sm text-slate-400">
          Run a step to see <code>y_hat</code>, loss, gradients, and updated
          weights.
        </p>
      ) : (
        // ---- Main Results Grid ----
        <div className="grid gap-4 md:grid-cols-2">
          {/* === Output Section: y_hat and loss === */}
          <div className="rounded-xl border border-slate-800 bg-slate-950/40 p-4">
            {/* y_hat value */}
            <div className="text-sm font-medium text-slate-200">y_hat</div>
            <div className="mt-2 text-2xl font-semibold text-amber-300">
              {formatNumber(stepResult.yHat)}
            </div>

            {/* Loss value */}
            <div className="mt-4 text-sm font-medium text-slate-200">loss</div>
            <div className="mt-2 text-xl font-semibold text-slate-100">
              {formatNumber(stepResult.l)}
            </div>
          </div>

          {/* === Gradients Section === */}
          <div className="rounded-xl border border-slate-800 bg-slate-950/40 p-4">
            <div className="text-sm font-medium text-slate-200">Gradients</div>
            <dl className="mt-3 grid grid-cols-1 gap-2 text-sm text-slate-300">
              {/* dw1 */}
              <div className="flex items-baseline justify-between gap-3">
                <span className="text-slate-400">dw1</span>
                <span className="font-mono text-slate-100">
                  {formatNumber(stepResult.grads.dw1)}
                </span>
              </div>

              {/* dw2 */}
              <div className="flex items-baseline justify-between gap-3">
                <span className="text-slate-400">dw2</span>
                <span className="font-mono text-slate-100">
                  {formatNumber(stepResult.grads.dw2)}
                </span>
              </div>

              {useThirdInput && stepResult.grads.dw3 !== undefined ? (
                <div className="flex items-baseline justify-between gap-3">
                  <span className="text-slate-400">dw3</span>
                  <span className="font-mono text-slate-100">
                    {formatNumber(stepResult.grads.dw3)}
                  </span>
                </div>
              ) : null}

              {/* db */}
              <div className="flex items-baseline justify-between gap-3">
                <span className="text-slate-400">db</span>
                <span className="font-mono text-slate-100">
                  {formatNumber(stepResult.grads.db)}
                </span>
              </div>
            </dl>
          </div>

          {/* === Weights Update Section (spans both columns) === */}
          <div className="md:col-span-2 rounded-xl border border-slate-800 bg-slate-950/40 p-4">
            <div className="text-sm font-medium text-slate-200">
              Updated Weights (before {"->"} after)
            </div>
            <div className="mt-3 grid gap-2 text-sm">
              {/* w1 update */}
              <div className="flex items-baseline justify-between gap-3">
                <span className="text-slate-400">w1</span>
                <span className="font-mono text-slate-100">
                  {formatNumber(stepResult.weightsBefore.w1)} {" -> "}
                  {formatNumber(stepResult.weightsAfter.w1)}
                </span>
              </div>

              {/* w2 update */}
              <div className="flex items-baseline justify-between gap-3">
                <span className="text-slate-400">w2</span>
                <span className="font-mono text-slate-100">
                  {formatNumber(stepResult.weightsBefore.w2)} {" -> "}
                  {formatNumber(stepResult.weightsAfter.w2)}
                </span>
              </div>

              {useThirdInput &&
              stepResult.weightsBefore.w3 !== undefined &&
              stepResult.weightsAfter.w3 !== undefined ? (
                <div className="flex items-baseline justify-between gap-3">
                  <span className="text-slate-400">w3</span>
                  <span className="font-mono text-slate-100">
                    {formatNumber(stepResult.weightsBefore.w3)} {" -> "}
                    {formatNumber(stepResult.weightsAfter.w3)}
                  </span>
                </div>
              ) : null}

              {/* bias update */}
              <div className="flex items-baseline justify-between gap-3">
                <span className="text-slate-400">bias (b)</span>
                <span className="font-mono text-slate-100">
                  {formatNumber(stepResult.weightsBefore.b)} {" -> "}
                  {formatNumber(stepResult.weightsAfter.b)}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
