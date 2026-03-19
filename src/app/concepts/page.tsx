import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Backprop Playground | Theroy",
};

export default function ConceptsPage() {
  return (
    <main className="min-h-[calc(100vh-1px)] bg-slate-950 text-slate-100">
      <div className="mx-auto max-w-3xl px-4 py-10">
        <header className="mb-8">
          <div className="flex items-center justify-between gap-4">
            <h1 className="text-3xl font-bold tracking-tight text-amber-400">
              Backpropagation Concepts
            </h1>
            <Link
              href="/"
              className="text-sm font-medium text-slate-300 hover:text-amber-300"
            >
              Back to playground
            </Link>
          </div>
          <p className="mt-2 text-sm text-slate-300">
            A quick and beginner-friendly explanation of how learning works in
            this app.
          </p>
        </header>

        <section className="space-y-4 rounded-2xl border border-slate-800 bg-slate-900/60 p-6 shadow-sm">
          <div>
            <h2 className="text-sm font-semibold tracking-wide text-slate-200">
              What is Backpropagation
            </h2>
            <p className="mt-2 text-sm text-slate-300">
              Backpropagation is a method for teaching a neural network. It
              measures error, then sends that error backward to find how each
              weight should change.
            </p>
          </div>

          <div>
            <h2 className="text-sm font-semibold tracking-wide text-slate-200">
              Forward Pass (with formula)
            </h2>
            <p className="mt-2 text-sm text-slate-300">
              First, the network makes a prediction:
            </p>
            <p className="mt-1 rounded-lg border border-slate-800 bg-slate-950/40 px-3 py-2 font-mono text-sm text-slate-100">
              z = w1*x1 + w2*x2 + b, y_hat = sigmoid(z)
            </p>
          </div>

          <div>
            <h2 className="text-sm font-semibold tracking-wide text-slate-200">
              Loss Function
            </h2>
            <p className="mt-2 text-sm text-slate-300">
              Loss tells us how far the prediction is from the target. In this
              app we use mean squared error for one sample:
            </p>
            <p className="mt-1 rounded-lg border border-slate-800 bg-slate-950/40 px-3 py-2 font-mono text-sm text-slate-100">
              loss = (y_hat - target)^2
            </p>
          </div>

          <div>
            <h2 className="text-sm font-semibold tracking-wide text-slate-200">
              Backpropagation idea
            </h2>
            <p className="mt-2 text-sm text-slate-300">
              Use the chain rule to compute gradients (`dw1`, `dw2`, `db`). Each
              gradient says how much the loss changes when one parameter changes
              a tiny amount.
            </p>
          </div>

          <div>
            <h2 className="text-sm font-semibold tracking-wide text-slate-200">
              Weight Update rule
            </h2>
            <p className="mt-2 text-sm text-slate-300">
              After gradients are computed, update parameters with gradient
              descent:
            </p>
            <p className="mt-1 rounded-lg border border-slate-800 bg-slate-950/40 px-3 py-2 font-mono text-sm text-slate-100">
              w = w - learning_rate * gradient
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
