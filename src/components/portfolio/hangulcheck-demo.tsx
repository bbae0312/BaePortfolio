"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
} from "@/components/ui/card";
import { CheckCircle2, XCircle } from "lucide-react";
import rows from "@/data/hangulcheck.json";

export function HangulCheckDemo() {
  const [revised, setRevised] = useState(false);
  const [caseId, setCaseId] = useState(rows[0].id);

  const selected =
    rows.find((row) => row.id === caseId) ?? rows[0];

  const results = rows.map((row) => ({
    ...row,
    actual: revised ? row.revised : row.candidate,
  }));

  const passed = results.filter((row) =>
    row.accepted.includes(row.actual)
  ).length;

  const accuracy = (passed / rows.length * 100).toFixed(1);
  const actual = revised ? selected.revised : selected.candidate;
  const correct = selected.accepted.includes(actual);

  return (
    <Card className="mt-5 gap-0 rounded-xl border-[var(--portfolio-line)] bg-transparent py-0 shadow-none">
      <CardContent className="space-y-5 p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-medium text-[var(--portfolio-muted)]">
            Regression evaluation
          </span>
          <Badge variant="outline">
            24 test cases
          </Badge>
        </div>

        <div className="flex flex-wrap gap-2">
          <Button
            size="sm"
            variant={!revised ? "default" : "outline"}
            aria-pressed={!revised}
            onClick={() => setRevised(false)}
          >
            Original rules
          </Button>
          <Button
            size="sm"
            variant={revised ? "default" : "outline"}
            aria-pressed={revised}
            onClick={() => setRevised(true)}
          >
            Revised rules
          </Button>
        </div>

        <div className="grid grid-cols-3 gap-3">
          {[
            ["Accuracy", `${accuracy}%`],
            ["Passed", `${passed}/${rows.length}`],
            ["Failed", `${rows.length - passed}`],
          ].map(([label, value]) => (
            <div key={label}>
              <span className="block text-xs text-[var(--portfolio-muted)]">
                {label}
              </span>
              <span className="mt-1 block text-2xl font-semibold tracking-tight tabular-nums">
                {value}
              </span>
            </div>
          ))}
        </div>

        <div className="h-1.5 overflow-hidden rounded-full bg-[var(--portfolio-line)]">
          <div
            className="h-full rounded-full bg-[var(--portfolio-accent)] transition-all duration-300"
            style={{ width: `${accuracy}%` }}
          />
        </div>

        <div>
          <label
            htmlFor="hangul-case"
            className="mb-2 block text-xs font-medium"
          >
            Test case
          </label>
          <select
            id="hangul-case"
            value={caseId}
            onChange={(event) => setCaseId(event.target.value)}
            className="w-full rounded-md border border-[var(--portfolio-line)] bg-[var(--portfolio-bg)] px-3 py-2 text-sm"
          >
            {rows.map((row) => (
              <option key={row.id} value={row.id}>
                {row.id} · {row.category}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-4 rounded-lg bg-[var(--portfolio-hover)] p-4">
          {[
            ["Input", selected.input],
            ["Expected", selected.accepted.join(" / ")],
            ["Baseline", selected.baseline],
          ].map(([label, value]) => (
            <div key={label}>
              <span className="block text-xs text-[var(--portfolio-muted)]">
                {label}
              </span>
              <span lang="ko" className="mt-1 block text-sm">
                {value}
              </span>
            </div>
          ))}

          <div>
            <span className="block text-xs text-[var(--portfolio-muted)]">
              Actual output
            </span>
            <div className="mt-1 flex items-center justify-between gap-3">
              <span
                lang="ko"
                className={correct
                  ? "text-sm text-[var(--portfolio-accent)]"
                  : "text-sm text-red-600 dark:text-red-400"}
              >
                {actual}
              </span>
              {correct
                ? <CheckCircle2 size={18} className="shrink-0 text-[var(--portfolio-accent)]" />
                : <XCircle size={18} className="shrink-0 text-red-500" />}
            </div>
            <span className="mt-1 block text-xs">
              {correct ? "Passed" : "Failed"}
            </span>
          </div>
        </div>

        <span className="block text-xs leading-relaxed text-[var(--portfolio-muted)]">
          Recorded outputs from synthetic test cases.
          This demo compares evaluation results rather than
          running the Python normalizer in the browser.
        </span>
      </CardContent>
    </Card>
  );
}
