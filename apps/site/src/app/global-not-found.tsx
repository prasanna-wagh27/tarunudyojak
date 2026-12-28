import type { Metadata } from "next";
import { dict } from "@/lib/i18n";
import "./globals.css";

export const metadata: Metadata = { title: "404", robots: { index: false } };

export default function NotFound() {
  return (
    <html lang="mr">
      <body>
        <main className="mx-auto grid min-h-dvh max-w-3xl content-center gap-6 px-6">
          <h1 className="text-6xl">{dict("mr").notFound}</h1>
          <p lang="en" className="text-xl">
            {dict("en").notFound}
          </p>
          <p className="flex flex-wrap gap-4 font-semibold">
            <a className="rounded-full bg-ink px-6 py-2.5 text-haldi" href="/mr">
              {dict("mr").back}
            </a>
            <a lang="en" className="rounded-full bg-ink px-6 py-2.5 text-haldi" href="/en">
              {dict("en").back}
            </a>
          </p>
        </main>
      </body>
    </html>
  );
}
