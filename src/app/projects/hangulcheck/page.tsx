import Link from "next/link";
import type { Metadata } from "next";
import { HangulCheckDemo } from "@/components/portfolio/hangulcheck-demo";
import { ThemeToggle } from "@/components/portfolio/theme-toggle";

export const metadata: Metadata = {
  title: "HangulCheck | Jinwoo Bae",
  description: "Korean text normalization regression evaluation.",
};

export default function HangulCheckPage() {
  return (
    <main className="technical-page content">
      <header className="technical-header">
        <Link href="/#projects">← All projects</Link>
        <ThemeToggle />
      </header>

      <div className="technical-intro">
        <p className="metadata">LANGUAGE PROCESSING / TESTING</p>
        <h1>HangulCheck</h1>
        <p>
          A regression evaluation tool for Korean text normalization.
        </p>
        <p className="metadata">
          Python · unittest · GitHub Actions
        </p>
        <p>
          <a href="https://github.com/bbae0312/HangulCheck">
            Source code ↗
          </a>
        </p>
      </div>

      <section>
        <h2>Overview</h2>
        <p>
          Aggregate accuracy alone cannot reveal whether a new
          normalization rule introduces regressions in previously
          correct cases. HangulCheck compares predictions by case ID
          to expose those changes.
        </p>
      </section>

      <section>
        <h2>Evaluation pipeline</h2>
        <div className="technical-pipeline">
          <span>Test cases</span>
          <span>Baseline & candidate</span>
          <span>Case-level comparison</span>
          <span>Evaluation report</span>
        </div>
        <p>
          Predictions are compared against accepted outputs.
          Results distinguish regressions, fixes, persistent
          failures, and unchanged passing cases.
        </p>
      </section>

      <section>
        <h2>Interactive evaluation</h2>
        <p>
          Explore recorded synthetic test cases and compare
          normalization outputs across revisions.
        </p>
        <HangulCheckDemo />
      </section>

      <section>
        <h2>Design considerations</h2>
        <h3>Case-level comparison</h3>
        <p>
          Stable case identifiers allow individual behavioral
          changes to be examined independently of aggregate scores.
        </p>
        <h3>Alternative accepted outputs</h3>
        <p>
          A normalization case can have multiple valid spoken
          representations. Evaluation must account for these
          alternatives.
        </p>
      </section>

      <section>
        <h2>Limitations & future work</h2>
        <p>
          The current demonstration uses a small synthetic dataset.
          It does not establish production-level accuracy or
          performance.
        </p>
        <p>
          Planned work includes semantic validation, property-based
          testing, larger public datasets, and reproducible
          performance benchmarks.
        </p>
      </section>

      <footer>
        <Link href="/#projects">← Back to portfolio</Link>
      </footer>
    </main>
  );
}
