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
  w1: string;
  w2: string;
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
  // Controlled string inputs from the InputForm subcomponent.
  const [inputs, setInputs] = useState<InputsState>({
    x1: "0",
    x2: "0",
    w1: "0",
    w2: "0",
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

  /**
   * Run one full step: forward, loss, backprop, update weights.
   * Updates results and persists to relevant state.
   */
  function handleRunStep() {
    setError(null);

    // Parse all input fields to numbers.
    const x1n = parseNumberOrNull(inputs.x1);
    const x2n = parseNumberOrNull(inputs.x2);
    const w1n = parseNumberOrNull(inputs.w1);
    const w2n = parseNumberOrNull(inputs.w2);
    const bn = parseNumberOrNull(inputs.bias);
    const targetN = parseNumberOrNull(inputs.target);
    const lr = parseNumberOrNull(inputs.learningRate);

    // If any input is invalid (null), display error and abort.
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
      return;
    }

    // Bundle weights into an object for computation.
    const weightsBefore: NN2Weights = { w1: w1n, w2: w2n, b: bn };

    // === Forward pass: compute the prediction (yHat) ===
    const fwd = forward(x1n, x2n, weightsBefore);

    // === Compute loss ===
    const l = loss(fwd.yHat, targetN);
    setLossHistory((prev) => [...prev, l]); // Track for loss chart.

    // === Backpropagation and gradient descent update ===
    const bp = backprop(x1n, x2n, weightsBefore, targetN);
    const weightsAfter = updateWeights(weightsBefore, bp.grads, lr);

    // Store results for panel display.
    setStepResult({
      yHat: fwd.yHat,
      l,
      grads: bp.grads,
      weightsBefore,
      weightsAfter,
    });

    // Sync controlled weight input fields to updated weights (except for x1,x2,target/lr).
    setInputs((prev) => ({
      ...prev,
      w1: weightsAfter.w1.toString(),
      w2: weightsAfter.w2.toString(),
      bias: weightsAfter.b.toString(),
    }));
  }

  // Reset all inputs, loss history, and any results back to defaults.
  function handleReset() {
    setError(null);
    setStepResult(null);
    setLossHistory([]);
    setInputs({
      x1: "0",
      x2: "0",
      w1: "0",
      w2: "0",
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
      w1: "1",
      w2: "-2",
      bias: "0.5",
      target: "0.2",
      learningRate: "0.1",
    });
  }

  // Perform 10 gradient descent steps in a row without interruption.
  function handleTrain10Steps() {
    setError(null);

    // Re-parse/validate input fields.
    const x1n = parseNumberOrNull(inputs.x1);
    const x2n = parseNumberOrNull(inputs.x2);
    const w1n = parseNumberOrNull(inputs.w1);
    const w2n = parseNumberOrNull(inputs.w2);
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
      return;
    }

    // === Training loop: run 10 forward/loss/bp/update steps ===
    const newLosses: number[] = [];
    let weights: NN2Weights = { w1: w1n, w2: w2n, b: bn };
    let last: StepResult | null = null;

    for (let i = 0; i < 10; i++) {
      // Stash current weights as "before" state for this step.
      const weightsBefore = weights;

      // Forward
      const fwd = forward(x1n, x2n, weightsBefore);

      // Loss
      const l = loss(fwd.yHat, targetN);
      newLosses.push(l);

      // Backprop and weights update
      const bp = backprop(x1n, x2n, weightsBefore, targetN);
      const weightsAfter = updateWeights(weightsBefore, bp.grads, lr);

      // Save result from this step (will be kept for final panel after the loop)
      last = {
        yHat: fwd.yHat,
        l,
        grads: bp.grads,
        weightsBefore,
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
      bias: weights.b.toString(),
    }));
  }

  return (
    <>
      {/* InputForm: collects and controls user-entered values (weights, inputs, etc). */}
      <InputForm
        inputs={inputs}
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
          onRunStep={handleRunStep}
          onTrain10Steps={handleTrain10Steps}
          onReset={handleReset}
          onLoadExample={handleLoadExample}
        />
      </InputForm>

      {/* ResultsPanel: displays the outcome of the last (or current) forward/backprop step */}
      <ResultsPanel stepResult={stepResult} formatNumber={formatNumber} />

      {/* LossChart: plots the sequence of historical losses across steps */}
      <LossChart lossHistory={lossHistory} formatNumber={formatNumber} />
    </>
  );
}
