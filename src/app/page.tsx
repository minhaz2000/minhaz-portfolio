import { identity } from "@/data/content";

// Temporary placeholder. Sections are built from Phase 2 onwards.
export default function Home() {
  return (
    <main className="grid min-h-screen place-items-center p-8 text-center">
      <div>
        <p className="font-mono text-sm text-accent">Phase 1 · setup complete</p>
        <h1 className="mt-2 text-3xl font-semibold text-white">{identity.name}</h1>
        <p className="mt-1 text-slate-400">{identity.title}</p>
      </div>
    </main>
  );
}
