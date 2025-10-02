import React from "react";

export default function NotFound() {
  return (
    <main className="w-full max-w-3xl mx-auto my-16">
      <section
        className="rounded-2xl border border-slate-200/70 p-8 shadow-sm bg-white bg-gradient-to-br from-blue-500/10 to-gray-50"
        role="alert"
        aria-live="assertive"
      >
        <header className="mb-2">
          <h1 className="text-2xl font-semibold text-slate-800">404 – Page Not Found</h1>
          <p className="text-slate-600 mt-1">The page you’re looking for doesn’t exist.</p>
        </header>
      </section>
    </main>
  );
}
