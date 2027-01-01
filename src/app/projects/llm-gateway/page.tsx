import { ProjectPage } from "@/components/portfolio/project-page";

export const metadata = {
  title: "LLM Inference Gateway | Jinwoo Bae",
};

export default function GatewayPage() {
  return (
    <ProjectPage
      project="gateway"
      title="LLM Inference Gateway"
      category="AI INFRASTRUCTURE / INFERENCE SERVING"
      description="When a model feels slow, how much time did the request spend waiting for capacity? This FastAPI gateway measures the queue, the first token and the full response separately."
      stack="Python · FastAPI · asyncio · Ollama · HTTP"
      repository="https://github.com/bbae0312/LLM-Inference-Gateway"
      pipeline={[
        "HTTP request",
        "Admission control",
        "Provider routing",
        "SSE / JSON & metrics",
      ]}
      sections={[
        {
          title: "One deadline across attempts",
          body: "The gateway limits active generations and queue length. An optional request deadline covers queue wait, provider attempts and stream reads. A backup gets only the time left. Queue saturation returns 429. Deadline expiry returns 504 or an SSE error event if the stream has opened.",
        },
        {
          title: "When to stop retrying",
          body: "A transient failure can trigger fallback until the first text is emitted. Switching models mid-answer could splice two completions together, so the gateway ends an interrupted stream with an error. It checks the budget between writes to avoid cancelling the response sender.",
        },
        {
          title: "Reading the latency histograms",
          body: "GET /metrics exposes queue and total latency for each route, plus time to first text for streaming. Each distribution uses 15 finite buckets and one overflow counter. Recording a response updates a single bucket per measurement. Reads accumulate counts and report p50 and p95 as upper bounds. A null bound means the sample set is empty or the percentile exceeds 120 seconds.",
        },
        {
          title: "What the tests cover",
          body: "The offline suite checks exact bucket boundaries, overflow, fallback, cancellation and deadlines. A successful retry counts once. An interrupted stream contributes no success sample, and an empty completion contributes no first-token time. Read failure counters alongside latency to see what the successful requests leave out.",
        },
        {
          title: "Earlier local experiment",
          body: "A recorded Qwen3 8B comparison on macOS ARM64 completed all 48 streaming requests across one, two and four clients. At one client, median time to first token was 55.00 ms direct and 66.04 ms through the gateway. These are client measurements from eight requests per path. The sample is too small to isolate gateway overhead.",
        },
        {
          title: "Limits",
          body: "Each process keeps its own counters and resets them on restart. The fallback shares the same Ollama server. An HTTP timeout can leave inference running upstream, and a slow stream write can extend the observed response time.",
        },
      ]}
      commands={`python -m pip install -r llm_gateway/requirements.txt
python -m unittest discover -s llm_gateway/tests -v
python -m unittest discover -s llm_gateway/tests -p test_metrics.py -v
# Optional experiment with a local Ollama model
GATEWAY_MODE=ollama OLLAMA_MODEL=qwen3:8b GATEWAY_CONCURRENCY=1 python -m uvicorn llm_gateway.app:app
# Optional local comparison in a separate terminal
python -m llm_gateway.benchmark --requests 8 --concurrency 1 2 4
python -m llm_gateway.benchmark_stream --requests 8 --concurrency 1 2 4`}
    />
  );
}
