const projects = {
  gateway: {
    repo: "LLM-Inference-Gateway",
    tests: "38 offline tests passed",
    current: [3, "Latency histograms"],
    previous: [2, "Request deadline"],
  },
  hangul: {
    repo: "HangulCheck",
    tests: "133 tests passed",
    current: [3, "Single-pass scoring"],
    previous: [2, "Amount validation"],
  },
  build: {
    repo: "BuildScope",
    tests: "5 CTest suites passed",
    current: [5, "CI shard planning"],
    previous: [4, "CTest prerequisites"],
  },
  runtime: {
    repo: "AgentRuntime",
    tests: "52 tests passed",
    current: [3, "Retry jitter"],
    previous: [2, "Critical path"],
  },
} as const;

export type ProjectKey = keyof typeof projects;

export function ProjectEvidence({
  project,
  detailed = false,
}: {
  project: ProjectKey;
  detailed?: boolean;
}) {
  const { repo, tests, current, previous } = projects[project];
  return (
    <p className="metadata flex flex-wrap items-baseline gap-x-4 gap-y-1">
      <span>{tests}</span>
      {(detailed ? [current, previous] : [current]).map(([number, title]) => (
        <a
          className="font-medium text-[var(--portfolio-accent)] underline underline-offset-4"
          key={number}
          href={`https://github.com/bbae0312/${repo}/pull/${number}`}
        >
          {title} #{number} ↗
        </a>
      ))}
    </p>
  );
}
