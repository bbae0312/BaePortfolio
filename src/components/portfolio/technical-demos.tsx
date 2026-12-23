"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowDown, ArrowRight, CheckCircle2 } from "lucide-react";

const examples = [
  {
    label: "Price",
    type: "Text normalization",
    input: "₩2,000",
    output: "이천원",
  },
  {
    label: "Phone",
    type: "Text normalization",
    input: "02-2000-5678",
    output: "영이 이영영영 오육칠팔",
  },
  {
    label: "Fraction",
    type: "Inverse text normalization",
    input: "사분의삼",
    output: "3/4",
  },
];

export function NormalizationDemo() {
  const [index, setIndex] = useState(0);
  const example = examples[index];

  return (
    <Card className="demo-card">
      <CardContent className="space-y-4 p-4">
        <div className="demo-label">NeMo · Korean TN / ITN</div>

        <div className="flex flex-wrap gap-2">
          {examples.map((item, i) => (
            <Button
              key={item.label}
              size="sm"
              variant={index === i ? "default" : "outline"}
              aria-pressed={index === i}
              onClick={() => setIndex(i)}
            >
              {item.label}
            </Button>
          ))}
        </div>

        <div className="demo-terminal">
          <div className="demo-label">{example.type}</div>
          <div className="mt-3 text-base">{example.input}</div>
          <ArrowDown size={16} className="my-3 opacity-50" />
          <div lang="ko" className="text-base font-medium">
            {example.output}
          </div>
        </div>

        <div className="demo-label">
          Recorded examples · Not a live normalizer
        </div>
      </CardContent>
    </Card>
  );
}

export function DatasetDemo() {
  const steps = [
    "Snapshot",
    "Validation",
    "Investigation",
    "Revalidation",
    "Release",
  ];

  return (
    <Card className="demo-card">
      <CardContent className="space-y-4 p-4">
        <div className="demo-label">Dataset release workflow</div>

        <div className="flex flex-wrap items-center gap-2">
          {steps.map((step, i) => (
            <div key={step} className="flex items-center gap-2">
              <span className="workflow-step">{step}</span>
              {i < steps.length - 1 && (
                <ArrowRight size={12} className="opacity-50" />
              )}
            </div>
          ))}
        </div>

        <div className="grid gap-2 sm:grid-cols-2">
          {[
            "Label coverage",
            "Duplicate detection",
            "Parent-child integrity",
            "Session approvals",
          ].map((check) => (
            <div key={check} className="flex items-center gap-2 text-xs">
              <CheckCircle2 size={14} className="text-[var(--portfolio-accent)]" />
              {check}
            </div>
          ))}
        </div>

        <div className="demo-label">
          Conceptual workflow · No internal dataset exposed
        </div>
      </CardContent>
    </Card>
  );
}

export function AuditDemo() {
  const [target, setTarget] = useState(200);
  const [index, setIndex] = useState(0);

  const samples = [
    { name: "Studio", completed: 148, reviewers: 4 },
    { name: "Garden", completed: 96, reviewers: 3 },
    { name: "Harbor", completed: 180, reviewers: 5 },
  ];

  const sample = samples[index];
  const remaining = Math.max(0, target - sample.completed);
  const progress = Math.min(100, sample.completed / target * 100);

  return (
    <Card className="demo-card">
      <CardContent className="space-y-4 p-4">
        <div className="demo-label">Audit progress · Synthetic example</div>

        <div className="flex flex-wrap gap-2">
          {samples.map((item, i) => (
            <Button
              key={item.name}
              size="sm"
              variant={index === i ? "default" : "outline"}
              aria-pressed={index === i}
              onClick={() => setIndex(i)}
            >
              {item.name}
            </Button>
          ))}
        </div>

        <label className="flex items-center justify-between gap-3 text-sm">
          Audit target
          <input
            type="number"
            min={1}
            max={10000}
            value={target}
            onChange={(e) =>
              setTarget(Math.max(1, Math.min(10000, Number(e.target.value) || 1)))
            }
            className="w-24 rounded-md border border-[var(--portfolio-line)] bg-transparent px-3 py-1.5"
          />
        </label>

        <div className="grid grid-cols-3 gap-3">
          {[
            ["Completed", sample.completed],
            ["Remaining", remaining],
            ["Reviewers", sample.reviewers],
          ].map(([label, value]) => (
            <div key={label}>
              <div className="demo-label">{label}</div>
              <div className="mt-1 text-xl font-semibold tabular-nums">
                {value}
              </div>
            </div>
          ))}
        </div>

        <div className="h-1.5 overflow-hidden rounded-full bg-[var(--portfolio-line)]">
          <div
            className="h-full rounded-full bg-[var(--portfolio-accent)] transition-all"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="demo-label">
          Illustrative reporting logic · Fictional work orders
        </div>
      </CardContent>
    </Card>
  );
}
