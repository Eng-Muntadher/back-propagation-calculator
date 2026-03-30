"use client";

import React from "react";
import type { InputsState } from "./BackpropPlayground";

type InputFormProps = {
  inputs: InputsState;
  showThirdInput: boolean;
  onInputsChange: (patch: Partial<InputsState>) => void;
  children: React.ReactNode;
};

export default function InputForm({
  inputs,
  showThirdInput,
  onInputsChange,
  children,
}: InputFormProps) {
  return (
    <section className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6 shadow-sm">
      {/* --- Inputs Grid --- */}
      <div className="grid gap-6 md:grid-cols-2">
        {/* Input x1 */}
        <label className="block">
          <div className="mb-1 text-sm font-medium text-slate-200">x1</div>
          <input
            className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-slate-100 outline-none focus:border-amber-400"
            type="number"
            step="any"
            value={inputs.x1}
            onChange={(e) => onInputsChange({ x1: e.target.value })}
          />
        </label>

        {/* Input x2 */}
        <label className="block">
          <div className="mb-1 text-sm font-medium text-slate-200">x2</div>
          <input
            className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-slate-100 outline-none focus:border-amber-400"
            type="number"
            step="any"
            value={inputs.x2}
            onChange={(e) => onInputsChange({ x2: e.target.value })}
          />
        </label>

        {/* Input x3 (optional third feature) */}
        {showThirdInput ? (
          <label className="block">
            <div className="mb-1 text-sm font-medium text-slate-200">x3</div>
            <input
              className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-slate-100 outline-none focus:border-amber-400"
              type="number"
              step="any"
              value={inputs.x3}
              onChange={(e) => onInputsChange({ x3: e.target.value })}
            />
          </label>
        ) : null}

        {/* Input w1 */}
        <label className="block">
          <div className="mb-1 text-sm font-medium text-slate-200">w1</div>
          <input
            className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-slate-100 outline-none focus:border-amber-400"
            type="number"
            step="any"
            value={inputs.w1}
            onChange={(e) => onInputsChange({ w1: e.target.value })}
          />
        </label>

        {/* Input w2 */}
        <label className="block">
          <div className="mb-1 text-sm font-medium text-slate-200">w2</div>
          <input
            className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-slate-100 outline-none focus:border-amber-400"
            type="number"
            step="any"
            value={inputs.w2}
            onChange={(e) => onInputsChange({ w2: e.target.value })}
          />
        </label>

        {/* Input w3 */}
        {showThirdInput ? (
          <label className="block">
            <div className="mb-1 text-sm font-medium text-slate-200">w3</div>
            <input
              className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-slate-100 outline-none focus:border-amber-400"
              type="number"
              step="any"
              value={inputs.w3}
              onChange={(e) => onInputsChange({ w3: e.target.value })}
            />
          </label>
        ) : null}

        {/* Input bias */}
        <label className="block">
          <div className="mb-1 text-sm font-medium text-slate-200">bias</div>
          <input
            className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-slate-100 outline-none focus:border-amber-400"
            type="number"
            step="any"
            value={inputs.bias}
            onChange={(e) => onInputsChange({ bias: e.target.value })}
          />
        </label>

        {/* Input target */}
        <label className="block">
          <div className="mb-1 text-sm font-medium text-slate-200">target</div>
          <input
            className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-slate-100 outline-none focus:border-amber-400"
            type="number"
            step="any"
            value={inputs.target}
            onChange={(e) => onInputsChange({ target: e.target.value })}
          />
        </label>

        {/* Input learning rate - spans two grid columns */}
        <label className="block md:col-span-2">
          <div className="mb-1 text-sm font-medium text-slate-200">
            learning rate
          </div>
          <input
            className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-slate-100 outline-none focus:border-amber-400"
            type="number"
            step="any"
            value={inputs.learningRate}
            onChange={(e) => onInputsChange({ learningRate: e.target.value })}
          />
        </label>
      </div>

      {/* --- Controls (injected by parent) --- */}
      {children}

      {/* --- Current State Readout --- */}
      <div className="mt-6 rounded-xl border border-slate-800 bg-slate-950/40 p-4">
        <div className="text-sm font-medium text-slate-200">Current state</div>
        {/* Show all input values in a labeled grid */}
        <dl className="mt-2 grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-slate-300">
          <div>
            <dt className="inline text-slate-400">x1: </dt>
            <dd className="inline text-slate-100">{inputs.x1}</dd>
          </div>

          <div>
            <dt className="inline text-slate-400">x2: </dt>
            <dd className="inline text-slate-100">{inputs.x2}</dd>
          </div>

          {showThirdInput ? (
            <div>
              <dt className="inline text-slate-400">x3: </dt>
              <dd className="inline text-slate-100">{inputs.x3}</dd>
            </div>
          ) : null}

          <div>
            <dt className="inline text-slate-400">w1: </dt>
            <dd className="inline text-slate-100">{inputs.w1}</dd>
          </div>

          <div>
            <dt className="inline text-slate-400">w2: </dt>
            <dd className="inline text-slate-100">{inputs.w2}</dd>
          </div>

          {showThirdInput ? (
            <div>
              <dt className="inline text-slate-400">w3: </dt>
              <dd className="inline text-slate-100">{inputs.w3}</dd>
            </div>
          ) : null}

          <div>
            <dt className="inline text-slate-400">bias: </dt>
            <dd className="inline text-slate-100">{inputs.bias}</dd>
          </div>

          <div>
            <dt className="inline text-slate-400">target: </dt>
            <dd className="inline text-slate-100">{inputs.target}</dd>
          </div>

          <div className="col-span-2">
            <dt className="inline text-slate-400">learning rate: </dt>
            <dd className="inline text-slate-100">{inputs.learningRate}</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
