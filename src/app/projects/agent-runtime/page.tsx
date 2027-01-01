import { ProjectPage } from "@/components/portfolio/project-page";

export const metadata = {
  title: "AgentRuntime | Jinwoo Bae",
};

export default function AgentRuntimePage() {
  return (
    <ProjectPage
      project="runtime"
      title="AgentRuntime"
      category="AI SYSTEMS / DURABLE EXECUTION"
      description="A local execution runtime for dependency-aware AI workflows with durable state and crash recovery."
      stack="Python · SQLite · DAG · Thread pools · Ollama"
      repository="https://github.com/bbae0312/AgentRuntime"
      pipeline={[
        "Workflow DAG",
        "Coordinator",
        "Bounded workers",
        "SQLite journal",
      ]}
      metrics={[
        { label: "Median parallel speedup", value: "3.00×" },
        { label: "Recovery scenarios matched", value: "100/100" },
        { label: "Stress test runs", value: "1,000" },
        { label: "Committed steps repeated", value: "0" },
      ]}
      sections={[
        {
          title: "Resuming a randomized retry",
          body: "When a shared provider fails, parallel steps can retry at the same instant. With full jitter enabled, the coordinator samples a delay between zero and the capped exponential backoff. It stores the next retry time in SQLite. A restart reuses that time and the remaining attempt budget. Existing workflows keep deterministic delays by default.",
        },
        {
          title: "Checking recovery",
          body: "A controlled clock interrupts the scheduler after it records a retry. On restart the test verifies a single random draw and a wait of exactly the remaining 1/32 second. The full suite passed 52 tests. In a separate five-run recovery check, all outputs matched the reference and zero committed steps repeated.",
        },
        {
          title: "Finding the critical path",
          body: "The profiler pairs attempt events and follows the longest dependency chain. For a 2 ms plan, parallel tools taking 5 and 8 ms, and a 3 ms join, the chain takes 13 ms out of 18 ms of work. Time between attempts is excluded, so backoff can extend elapsed time.",
        },
        {
          title: "Problem",
          body: "Long-running AI workflows may fail after completing expensive model or tool calls. Restarting from the beginning wastes completed work and can repeat external effects.",
        },
        {
          title: "DAG scheduling",
          body: "The coordinator validates workflow dependencies, tracks ready steps and schedules independent work through a bounded worker pool.",
        },
        {
          title: "Durability and recovery",
          body: "SQLite stores accepted results and execution events atomically. After interruption, the coordinator reconstructs dependency readiness without repeating committed steps.",
        },
        {
          title: "Reliability",
          body: "Retry budgets persist across restarts. Stable idempotency keys, cooperative cancellation and per-run OS locks support predictable local execution.",
        },
        {
          title: "Benchmark methodology",
          body: "The recorded 3.00x median speedup compares sequential and four-worker execution of four independent 10 ms I/O branches over 30 runs per mode. Recovery experiments compare resumed workflows with fresh execution.",
        },
        {
          title: "Scale and live-model recovery",
          body: "Caching immutable workflow definitions reduced repeated SQLite reads and JSON decoding. In a local 5,000 independent no-op step benchmark, median runtime fell from 3,327.06 to 559.06 ms (5.95x), measured over five runs on macOS ARM64 with four workers. A separate live Qwen3 8B experiment resumed after a committed planner result, completing all four steps with one attempt each. Neither experiment establishes distributed throughput or exactly-once external effects.",
        },
        {
          title: "Limitations",
          body: "This is a single-host runtime. Exactly-once remote effects require external deduplication or reconciliation. Cancellation is cooperative, and arbitrary Python functions cannot be forcibly terminated safely.",
        },
      ]}
      commands={`python3 -m unittest discover -s tests -v
python3 -m agent_runtime dag-demo --run-id first --workers 4
python3 -m agent_runtime profile --run-id first
python3 benchmarks/recovery_benchmark.py --runs 5 --steps 5
# Earlier benchmark setup
python3 benchmarks/dag_benchmark.py --runs 30 --branches 4 --workers 4 --delay-ms 10
python3 benchmarks/recovery_benchmark.py --runs 100 --steps 8 --workers 4 --seed 2027`}
    />
  );
}
