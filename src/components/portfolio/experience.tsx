"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { NormalizationDemo, DatasetDemo, AuditDemo } from "./technical-demos";
import { Badge } from "@/components/ui/badge";
import { ArrowUpRight } from "lucide-react";

const experience = [
  {
    id: "nemo",
    title: "Korean Text Normalization & ITN",
    description:
      "Developed Korean text normalization and inverse text normalization grammars for NVIDIA NeMo.",
    skills: ["Python", "Pynini", "WFST", "pytest"],
    details: [
      "Built Korean rules that convert written text into spoken Korean and back.",
      "Wrote over 1,000 test sentences covering phone numbers, prices, dates, and other expressions.",
      "Added regression tests for telephone prefixes and grammatical particles.",
    ],
    links: [
      {
        label: "Text normalization",
        href: "https://github.com/NVIDIA/NeMo-text-processing/pull/324",
      },
      {
        label: "Inverse text normalization",
        href: "https://github.com/NVIDIA/NeMo-text-processing/pull/397",
      },
      {
        label: "Regression fixes",
        href: "https://github.com/NVIDIA/NeMo-text-processing/pull/409",
      },
    ],
  },
  {
    id: "dataset",
    title: "Autonomous Driving Dataset Releases",
    description:
      "Maintained dataset release notebooks and developed SQL validation checks.",
    skills: ["PySpark", "SQL", "Databricks"],
    details: [
      "Took over an existing dataset release process and maintained two PySpark notebooks.",
      "Compared dataset snapshots to identify missing labels, duplicates, and incorrect parent-child relationships.",
      "Investigated data issues and reran validation after corrections.",
      "Checked label coverage and session approvals before release promotion.",
    ],
    links: [],
  },
  {
    id: "audit",
    title: "Audit Progress Reporting",
    description:
      "Built reporting tools to track completed audits, remaining work, and reviewer counts.",
    skills: ["SQL", "Trino"],
    details: [
      "Automated progress calculations that previously required manually combining daily reports.",
      "Improved work order selection and added configurable audit targets.",
      "Validated dashboard totals against source records and investigated missing completion data.",
    ],
    links: [],
  },
];

export function Experience() {
  return (
    <section id="experience">
      <h2>Experience</h2>

      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="!text-xl">NVIDIA</h3>
        <span className="text-xs text-[var(--portfolio-muted)]">
          March 2025 — Present
        </span>
      </div>

      <p className="metadata">
        Generative AI Analyst · Contractor via TCWGlobal
      </p>

      <Accordion type="multiple" className="mt-5 w-full">
        {experience.map((item) => (
          <AccordionItem
            key={item.id}
            value={item.id}
            className="border-[var(--portfolio-line)]"
          >
            <AccordionTrigger
              className="items-start rounded-lg px-3 py-5 text-left hover:bg-[var(--portfolio-hover)] hover:no-underline"
            >
              <div className="min-w-0">
                <span className="text-base font-semibold">
                  {item.title}
                </span>

                <span className="mt-2 block text-sm font-normal leading-relaxed text-[var(--portfolio-muted)]">
                  {item.description}
                </span>

                <div className="mt-3 flex flex-wrap gap-1.5">
                  {item.skills.map((skill) => (
                    <Badge
                      key={skill}
                      variant="secondary"
                      className="rounded-md border-0 bg-[var(--portfolio-hover)] text-[var(--portfolio-accent)]"
                    >
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>
            </AccordionTrigger>

            <AccordionContent className="px-3 pb-5">
              <ul className="list-disc space-y-2 pl-4 text-sm leading-relaxed text-[var(--portfolio-muted)]">
                {item.details.map((detail) => (
                  <li key={detail}>{detail}</li>
                ))}
              </ul>

              {item.links.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-3">
                  {item.links.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-medium text-[var(--portfolio-accent)] hover:underline"
                    >
                      {link.label}
                      <ArrowUpRight size={13} />
                    </a>
                  ))}
                </div>
              )}
            
              {item.id === "nemo" && <NormalizationDemo />}
              {item.id === "dataset" && <DatasetDemo />}
              {item.id === "audit" && <AuditDemo />}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
}
