"use client";

import React, { useState } from "react";
import type { NN2Gradients, NN2Weights } from "../../../lib/nn";
import { backprop, forward, loss, updateWeights } from "../../../lib/nn";
import ControlButtons from "./ControlButtons";
import InputForm from "./InputForm";
import LossChart from "./LossChart";
import ResultsPanel from "./ResultsPanel";

export type InputsState = {
  x1: string;
  x2: string;
  x3: string;
  w1: string;
  w2: string;
  w3: string;
  bias: string;
  target: string;
  learningRate: string;
};

export type StepResult = {
  yHat: number;
  l: number;
  grads: NN2Gradients;
  weightsBefore: NN2Weights;
  weightsAfter: NN2Weights;
};

// The main playground component (client-rendered for interactive logic).
export default function BackpropPlayground() {
  const [useThirdInput, setUseThirdInput] = useState(false);

  // Controlled string inputs from the InputForm subcomponent.
  const [inputs, setInputs] = useState<InputsState>({
    x1: "0",
    x2: "0",
    x3: "0",
    w1: "0",
    w2: "0",
    w3: "0",
    bias: "0",
    target: "0",
    learningRate: "0.1",
  });

  // Holds history of losses for plotting the loss curve.
  const [lossHistory, setLossHistory] = useState<number[]>([]);

  // Stores any error (e.g., bad input).
  const [error, setError] = useState<string | null>(null);

  // Results of the most recent training step (for ResultsPanel).
  const [stepResult, setStepResult] = useState<StepResult | null>(null);

  // Parses a string input into a number, or returns null if blank or invalid.
  function parseNumberOrNull(value: string): number | null {
    if (value.trim() === "") return null;
    const n = Number(value);
    return Number.isFinite(n) ? n : null;
  }

  // Formats a number for display (6 decimal places), or "—" if not a finite number.
  function formatNumber(n: number): string {
    return Number.isFinite(n) ? n.toFixed(6) : "—";
  }

  function buildWeights(
    w1n: number,
    w2n: number,
    bn: number,
    w3n: number | null
  ): NN2Weights {
    const w: NN2Weights = { w1: w1n, w2: w2n, b: bn };
    if (useThirdInput && w3n !== null) {
      w.w3 = w3n;
    }
    return w;
  }

  function validateStepInputs(): {
    x1n: number;
    x2n: number;
    x3n: number | undefined;
    weightsBefore: NN2Weights;
    targetN: number;
    lr: number;
  } | null {
    const x1n = parseNumberOrNull(inputs.x1);
    const x2n = parseNumberOrNull(inputs.x2);
    const x3n = parseNumberOrNull(inputs.x3);
    const w1n = parseNumberOrNull(inputs.w1);
    const w2n = parseNumberOrNull(inputs.w2);
    const w3n = parseNumberOrNull(inputs.w3);
    const bn = parseNumberOrNull(inputs.bias);
    const targetN = parseNumberOrNull(inputs.target);
    const lr = parseNumberOrNull(inputs.learningRate);

    if (
      x1n === null ||
      x2n === null ||
      w1n === null ||
      w2n === null ||
      bn === null ||
      targetN === null ||
      lr === null
    ) {
      setError("Please enter valid numeric values in all fields.");
      return null;
    }

    if (useThirdInput && (x3n === null || w3n === null)) {
      setError("With the third input enabled, x3 and w3 must be valid numbers.");
      return null;
    }

    const weightsBefore = buildWeights(w1n, w2n, bn, w3n);

    return {
      x1n,
      x2n,
      x3n: useThirdInput && x3n !== null ? x3n : undefined,
      weightsBefore,
      targetN,
      lr,
    };
  }

  /**
   * Run one full step: forward, loss, backprop, update weights.
   * Updates results and persists to relevant state.
   */
  function handleRunStep() {
    setError(null);

    const parsed = validateStepInputs();
    if (!parsed) return;

    const { x1n, x2n, x3n, weightsBefore, targetN, lr } = parsed;

    // === Forward pass: compute the prediction (yHat) ===
    const fwd = forward(x1n, x2n, weightsBefore, x3n);

    // === Compute loss ===
    const l = loss(fwd.yHat, targetN);
    setLossHistory((prev) => [...prev, l]); // Track for loss chart.

    // === Backpropagation and gradient descent update ===
    const bp = backprop(x1n, x2n, weightsBefore, targetN, x3n);
    const weightsAfter = updateWeights(weightsBefore, bp.grads, lr);

    // Store results for panel display.
    setStepResult({
      yHat: fwd.yHat,
      l,
      grads: bp.grads,
      weightsBefore,
      weightsAfter,
    });

    // Sync controlled weight input fields to updated weights (except for x1,x2,x3,target/lr).
    setInputs((prev) => ({
      ...prev,
      w1: weightsAfter.w1.toString(),
      w2: weightsAfter.w2.toString(),
      w3:
        weightsAfter.w3 !== undefined
          ? weightsAfter.w3.toString()
          : prev.w3,
      bias: weightsAfter.b.toString(),
    }));
  }

  // Reset all inputs, loss history, and any results back to defaults.
  function handleReset() {
    setError(null);
    setStepResult(null);
    setLossHistory([]);
    setUseThirdInput(false);
    setInputs({
      x1: "0",
      x2: "0",
      x3: "0",
      w1: "0",
      w2: "0",
      w3: "0",
      bias: "0",
      target: "0",
      learningRate: "0.1",
    });
  }

  // Load example demo values into the inputs. Resets state for a clean start.
  function handleLoadExample() {
    setError(null);
    setStepResult(null);
    setLossHistory([]);

    // Simple starter values for play/testing.
    setInputs({
      x1: "0.5",
      x2: "-1",
      x3: "0.25",
      w1: "1",
      w2: "-2",
      w3: "0.5",
      bias: "0.5",
      target: "0.2",
      learningRate: "0.1",
    });
  }

  // Perform 10 gradient descent steps in a row without interruption.
  function handleTrain10Steps() {
    setError(null);

    const parsed = validateStepInputs();
    if (!parsed) return;

    const { x1n, x2n, x3n, weightsBefore, targetN, lr } = parsed;

    // === Training loop: run 10 forward/loss/bp/update steps ===
    const newLosses: number[] = [];
    let weights: NN2Weights = { ...weightsBefore };
    let last: StepResult | null = null;

    for (let i = 0; i < 10; i++) {
      // Stash current weights as "before" state for this step.
      const weightsBeforeStep = weights;

      // Forward
      const fwd = forward(x1n, x2n, weightsBeforeStep, x3n);

      // Loss
      const l = loss(fwd.yHat, targetN);
      newLosses.push(l);

      // Backprop and weights update
      const bp = backprop(x1n, x2n, weightsBeforeStep, targetN, x3n);
      const weightsAfter = updateWeights(weightsBeforeStep, bp.grads, lr);

      // Save result from this step (will be kept for final panel after the loop)
      last = {
        yHat: fwd.yHat,
        l,
        grads: bp.grads,
        weightsBefore: weightsBeforeStep,
        weightsAfter,
      };

      // Advance to new weights for next iteration
      weights = weightsAfter;
    }

    // Accumulate all new losses in the state.
    setLossHistory((prev) => [...prev, ...newLosses]);

    // Show most recent step in panel.
    if (last) setStepResult(last);

    // Update controlled weights in input fields to reflect final state after 10 steps.
    setInputs((prev) => ({
      ...prev,
      w1: weights.w1.toString(),
      w2: weights.w2.toString(),
      w3: weights.w3 !== undefined ? weights.w3.toString() : prev.w3,
      bias: weights.b.toString(),
    }));
  }

  return (
    <>
      {/* InputForm: collects and controls user-entered values (weights, inputs, etc). */}
      <InputForm
        inputs={inputs}
        showThirdInput={useThirdInput}
        onInputsChange={(patch) =>
          setInputs((prev) => ({
            ...prev,
            ...patch,
          }))
        }
      >
        {/* ControlButtons: run and utility buttons, plus error display */}
        <ControlButtons
          error={error}
          useThirdInput={useThirdInput}
          onToggleThirdInput={() => setUseThirdInput((v) => !v)}
          onRunStep={handleRunStep}
          onTrain10Steps={handleTrain10Steps}
          onReset={handleReset}
          onLoadExample={handleLoadExample}
        />
      </InputForm>

      {/* ResultsPanel: displays the outcome of the last (or current) forward/backprop step */}
      <ResultsPanel
        stepResult={stepResult}
        useThirdInput={useThirdInput}
        formatNumber={formatNumber}
      />

      {/* LossChart: plots the sequence of historical losses across steps */}
      <LossChart
        lossHistory={lossHistory}
        useThirdInput={useThirdInput}
        formatNumber={formatNumber}
      />
    </>
  );
}
