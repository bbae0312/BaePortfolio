import Link from "next/link";
import { ProjectEvidence } from "@/components/portfolio/project-evidence";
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
        <ProjectEvidence project="hangul" detailed />
      </div>

      <section>
        <h2>One scoring pass</h2>
        <p>
          The evaluator scores each baseline and candidate prediction once.
          It sums edits and reference characters across categories before
          dividing. This keeps a short category from carrying the same
          weight as a much longer one.
        </p>
        <p>
          On 194 synthetic rows, calls to the character error function fell
          from 776 to 388. Comparing the complete evaluation output before
          and after the change produced identical results. This count measures
          work inside the evaluator.
        </p>
        <p>
          The edit distance calculation skips common prefixes and suffixes.
          Two rows along the shorter string bound working memory. Tests compare
          3,969 short string pairs against a full distance matrix.
        </p>
      </section>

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
        <h2>Hybrid v3 semantic validation</h2>
        <div className="technical-pipeline">
          <span>Context-aware rules</span>
          <span>WFST</span>
          <span>Numeric validation</span>
          <span>Optional LLM fallback</span>
        </div>
        <p>
          Extracted numeric values and units are checked against candidate readings.
          For example, reading 35,000원 as 삼천오백 원 changes the amount
          and triggers fallback. The validator also handles Korean scale
          markers in amounts such as 85만원.
          Unsupported expressions may be marked UNKNOWN. If all candidates fail,
          the pipeline falls back to the original input.
        </p>
        <h3>Recorded benchmark results</h3>
        <p>
          On 94 synthetic development cases, exact accuracy was 74.47% and whitespace-relaxed
          accuracy was 100%, with 1.27 ms mean latency. On 100 additional synthetic regression
          cases, exact accuracy was 74.00% and relaxed accuracy was 100%, with 1.24 ms mean latency.
          Both datasets were used during development. An independent holdout is still needed.
        </p>
        <p>
          The current suite passed 133 tests. The earlier accuracy figures
          describe the two synthetic datasets above.
        </p>
      </section>

      <section>
        <h2>Interactive evaluation</h2>
        <p>
          Explore a separate, recorded 24-case synthetic teaching example.
          This example compares the original rules with a revision.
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

      <section>
        <h2>Reproduce</h2>
        <pre className="technical-code">
          <code>{`python3 -m unittest discover -s tests -v
python3 -m unittest discover -s tests -p test_scoring_work.py -v
python3 -m unittest discover -s tests -p test_grouped_numbers.py -v`}</code>
        </pre>
      </section>

      <footer>
        <Link href="/#projects">← Back to portfolio</Link>
      </footer>
    </main>
  );
}
