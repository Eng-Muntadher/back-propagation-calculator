"use client";

import React from "react";
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

type LossChartProps = {
  lossHistory: number[];
  useThirdInput: boolean;
  formatNumber: (n: number) => string;
};

export default function LossChart({
  lossHistory,
  useThirdInput,
  formatNumber,
}: LossChartProps) {
  return (
    <section className="mt-6 rounded-2xl border border-slate-800 bg-slate-900/60 p-6 shadow-sm">
      <h2 className="mb-2 text-sm font-semibold tracking-wide text-slate-200">
        Loss History
      </h2>
      <p className="mb-4 text-sm text-slate-400">
        Loss over time (each training step appends a new point). Model: one
        sigmoid neuron with {useThirdInput ? "three" : "two"} inputs plus bias.
      </p>

      {lossHistory.length === 0 ? (
        <p className="text-sm text-slate-400">
          Click{" "}
          <span className="text-slate-200 font-semibold">Run Step</span> to
          start the chart.
        </p>
      ) : (
        <ResponsiveContainer width="100%" height={260}>
          <LineChart
            data={lossHistory.map((lossValue, idx) => ({
              step: idx + 1,
              loss: lossValue,
            }))}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
            <XAxis
              dataKey="step"
              tick={{ fill: "#94a3b8", fontSize: 12 }}
              axisLine={{ stroke: "#334155" }}
              tickLine={{ stroke: "#334155" }}
            />
            <YAxis
              tick={{ fill: "#94a3b8", fontSize: 12 }}
              axisLine={{ stroke: "#334155" }}
              tickLine={{ stroke: "#334155" }}
              domain={["auto", "auto"]}
            />
            <Tooltip
              contentStyle={{
                background: "#0b1220",
                border: "1px solid #1f2937",
                borderRadius: 10,
              }}
              formatter={(value: unknown) => {
                const n = Number(value);
                return Number.isFinite(n) ? formatNumber(n) : "—";
              }}
              labelFormatter={(label: unknown) => {
                const n = Number(label);
                return Number.isFinite(n) ? `Step ${n}` : "Step";
              }}
            />
            <Line
              type="monotone"
              dataKey="loss"
              stroke="#fbbf24"
              strokeWidth={2}
              dot={false}
              isAnimationActive={false}
            />
          </LineChart>
        </ResponsiveContainer>
      )}
    </section>
  );
}

