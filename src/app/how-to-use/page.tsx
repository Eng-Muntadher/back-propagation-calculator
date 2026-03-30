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
            It runs a tiny 1-neuron network with a sigmoid activation. By
            default it uses two input features; you can optionally add a third.
            The app computes mean squared error (MSE) and applies
            backpropagation to update the weights (and bias).
          </p>

          <h2 className="mb-3 text-sm font-semibold tracking-wide text-slate-200">
            Third input (x3 and w3)
          </h2>
          <p className="mb-3 text-sm text-slate-300">
            Use{" "}
            <span className="font-medium text-slate-200">
              Add/remove third input
            </span>{" "}
            to show or hide the extra fields{" "}
            <span className="font-medium text-slate-200">x3</span> and{" "}
            <span className="font-medium text-slate-200">w3</span>. When the
            third input is off, the model matches the usual two-feature neuron:{" "}
            <span className="font-mono text-slate-200">
              z = w1·x1 + w2·x2 + b
            </span>
            , then{" "}
            <span className="font-mono text-slate-200">y_hat = sigmoid(z)</span>
            . When it is on, the linear sum includes another term:{" "}
            <span className="font-mono text-slate-200">
              z = w1·x1 + w2·x2 + w3·x3 + b
            </span>
            . Backpropagation then also computes{" "}
            <span className="font-mono text-slate-200">dw3</span> and updates{" "}
            <span className="font-mono text-slate-200">w3</span> together with{" "}
            <span className="font-mono text-slate-200">w1</span>,{" "}
            <span className="font-mono text-slate-200">w2</span>, and the bias.
            With the third input enabled, you must enter valid numbers for{" "}
            <span className="font-medium text-slate-200">x3</span> and{" "}
            <span className="font-medium text-slate-200">w3</span> before
            running a step.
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
              <span className="font-medium text-slate-200">x3</span>: third
              input feature (only when{" "}
              <span className="font-medium text-slate-200">
                Add/remove third input
              </span>{" "}
              is on)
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
              <span className="font-medium text-slate-200">w3</span>: weight
              applied to <span className="font-medium text-slate-200">x3</span>{" "}
              (only when the third input is enabled)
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
              <span className="font-medium text-slate-200">
                Add/remove third input
              </span>
              : toggles whether the network uses two or three input features.
            </li>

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
              fills inputs with sample values (including{" "}
              <span className="font-medium text-slate-200">x3</span> and{" "}
              <span className="font-medium text-slate-200">w3</span> ready if
              you turn on the third input)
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
