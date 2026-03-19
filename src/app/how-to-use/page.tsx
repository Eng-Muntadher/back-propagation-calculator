import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Backprop Playground | Usage",
};

export default function HowToUsePage() {
  return (
    <main className="min-h-[calc(100vh-1px)] bg-slate-950 text-slate-100">
      <div className="mx-auto max-w-3xl px-4 py-10">
        <header className="mb-8">
          <div className="flex items-center justify-between gap-4">
            <h1 className="text-3xl font-bold tracking-tight text-amber-400">
              How to use
            </h1>

            <Link
              href="/"
              className="text-sm font-medium text-slate-300 hover:text-amber-300"
            >
              Back to playground
            </Link>
          </div>
        </header>

        <section className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6 shadow-sm">
          <h2 className="mb-3 text-sm font-semibold tracking-wide text-slate-200">
            What this app does
          </h2>
          <p className="mb-5 text-sm text-slate-300">
            It runs a tiny 2-input, 1-neuron neural network with a sigmoid
            activation, computes mean squared error (MSE), and applies
            backpropagation to update the weights.
          </p>

          <h2 className="mb-3 text-sm font-semibold tracking-wide text-slate-200">
            What each input means
          </h2>
          <ul className="list-disc space-y-2 pl-5 text-sm text-slate-300">
            <li>
              <span className="font-medium text-slate-200">x1</span>: first
              input feature
            </li>
            <li>
              <span className="font-medium text-slate-200">x2</span>: second
              input feature
            </li>
            <li>
              <span className="font-medium text-slate-200">w1</span>: weight
              applied to <span className="font-medium text-slate-200">x1</span>
            </li>
            <li>
              <span className="font-medium text-slate-200">w2</span>: weight
              applied to <span className="font-medium text-slate-200">x2</span>
            </li>
            <li>
              <span className="font-medium text-slate-200">bias</span>: bias
              term added to the linear combination
            </li>
            <li>
              <span className="font-medium text-slate-200">target</span>:
              desired output value used in the loss calculation
            </li>
            <li>
              <span className="font-medium text-slate-200">learning rate</span>:
              step size for gradient descent updates
            </li>
          </ul>

          <h2 className="mt-6 mb-3 text-sm font-semibold tracking-wide text-slate-200">
            How to use the buttons
          </h2>
          <ul className="list-disc space-y-2 pl-5 text-sm text-slate-300">
            <li>
              <span className="font-medium text-slate-200">Run Step</span>:
              performs one forward pass, computes loss, runs backprop, and
              updates weights
            </li>
            <li>
              <span className="font-medium text-slate-200">Train 10 Steps</span>
              : repeats the same process 10 times and appends 10 loss values to
              the chart
            </li>
            <li>
              <span className="font-medium text-slate-200">Load Example</span>:
              fills inputs with sample values so you can start immediately
            </li>
            <li>
              <span className="font-medium text-slate-200">Reset</span>: clears
              the chart and restores the default input values
            </li>
          </ul>
        </section>
      </div>
    </main>
  );
}
