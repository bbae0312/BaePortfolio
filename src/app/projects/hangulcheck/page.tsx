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
          A Korean text normalization and regression evaluation toolkit with a hybrid normalization pipeline.
        </p>
        <p className="metadata">
          Python · NeMo / WFST · unittest · GitHub Actions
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
        <h2>Hybrid v3: semantic validation</h2>
        <div className="technical-pipeline">
          <span>Context-aware rules</span>
          <span>WFST</span>
          <span>Numeric validation</span>
          <span>Optional LLM fallback</span>
        </div>
        <p>
          Extracted numeric values and units are checked against candidate readings.
          Unsupported expressions may be marked UNKNOWN. If all candidates fail,
          the pipeline falls back to the original input.
        </p>
        <h3>Recorded benchmark results</h3>
        <p>
          On 94 synthetic development cases, exact accuracy was 74.47% and whitespace-relaxed
          accuracy was 100%, with 1.27 ms mean latency. On 100 additional synthetic regression
          cases, exact accuracy was 74.00% and relaxed accuracy was 100%, with 1.24 ms mean latency.
          Both datasets were used during development; neither is an independent holdout.
        </p>
        <p>
          The test suite has 124 passing test methods. Across the two benchmark runs,
          80 candidate validations passed and 104 were UNKNOWN; no LLM fallback was required.
          The results do not establish general-purpose semantic correctness or real-world accuracy.
        </p>
      </section>

      <section>
        <h2>Interactive evaluation</h2>
        <p>
          Explore a separate, recorded 24-case synthetic teaching example.
          These results are not the Hybrid v3 benchmark.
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
          Numeric validation covers selected integer and unit expressions, not full sentence meaning.
          Future work includes broader semantic coverage, property-based testing, and independent datasets.
        </p>
      </section>

      <footer>
        <Link href="/#projects">← Back to portfolio</Link>
      </footer>
    </main>
  );
}
