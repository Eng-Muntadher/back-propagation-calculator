import Link from "next/link";
import BackpropPlayground from "./_components/BackpropPlayground";

export default function Page() {
  return (
    <main className="min-h-[calc(100vh-1px)] bg-slate-950 text-slate-100">
      {/* Content Wrapper */}
      <div className="mx-auto max-w-3xl px-4 py-10">
        {/* Header Section */}
        <header className="mb-8">
          <div className="flex items-start justify-between gap-6">
            {/* Title and Subtitle */}
            <div>
              <h1 className="text-3xl font-bold tracking-tight text-amber-400">
                Backprop Playground
              </h1>
              <p className="mt-2 text-sm text-slate-300">
                Controlled inputs feeding forward/backprop when you click
                buttons.
              </p>
            </div>

            {/* Top-right navigation links */}
            <div className="pt-1 flex items-center gap-4">
              <Link
                href="/concepts"
                className="text-sm font-medium text-slate-300 hover:text-amber-300"
              >
                Theory
              </Link>
              <Link
                href="/how-to-use"
                className="text-sm font-medium text-slate-300 hover:text-amber-300"
              >
                How to use
              </Link>
            </div>
          </div>
        </header>

        {/* Main Playground Component */}
        <BackpropPlayground />
      </div>
    </main>
  );
}
