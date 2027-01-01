import { ArrowUpRight } from "lucide-react";
import { NormalizationDemo } from "./technical-demos";

const contributions = [
  { number: 457, title: "Serial number grammar and review fixes", branch: "staging/ko_tn_v2" },
  { number: 409, title: "Post-processing for Korean particles", branch: "staging/ko_tn_v1_fixes" },
  { number: 397, title: "Korean inverse text normalization", branch: "ko_itn_staging_v1" },
  { number: 324, title: "Money and telephone grammars", branch: "ko_tn_staging_v1" },
] as const;

export function OpenSource() {
  return (
    <section id="experience">
      <h2>Open Source</h2>
      <h3>NVIDIA NeMo · Korean text processing</h3>
      <p>
        These grammars convert written expressions into spoken Korean and back.
        My pull requests merged into the Korean staging branches listed below.
      </p>
      <p className="metadata">Python · Pynini · WFST · pytest</p>
      <ul className="mt-4 divide-y divide-[var(--portfolio-line)]">
        {contributions.map(({ number, title, branch }) => (
          <li key={number} className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 py-3">
            <a
              href={`https://github.com/NVIDIA/NeMo-text-processing/pull/${number}`}
              className="text-sm font-medium text-[var(--portfolio-accent)] hover:underline"
            >
              #{number} · {title} <ArrowUpRight className="inline" size={13} aria-hidden="true" />
            </a>
            <code className="text-xs text-[var(--portfolio-muted)] wrap-anywhere">{branch}</code>
          </li>
        ))}
      </ul>
      <details className="project-details">
        <summary>Explore Korean normalization examples</summary>
        <NormalizationDemo />
      </details>
    </section>
  );
}
