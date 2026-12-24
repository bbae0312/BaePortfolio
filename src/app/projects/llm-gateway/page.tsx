import { ProjectPage } from "@/components/portfolio/project-page";

export const metadata = {
  title: "LLM Inference Gateway | Jinwoo Bae",
};

export default function GatewayPage() {
  return (
    <ProjectPage
      title="LLM Inference Gateway"
      category="AI INFRASTRUCTURE / INFERENCE SERVING"
      description="A local inference gateway with bounded concurrency, provider fallback, and request-level metrics."
      stack="Python · FastAPI · asyncio · Ollama · HTTP"
      repository="https://github.com/bbae0312/API-Logging-Monitoring-Gateway/tree/main/llm_gateway"
      pipeline={[
        "HTTP request",
        "Admission control",
        "Provider routing",
        "Response & metrics",
      ]}
      sections={[
        {
          title: "Problem",
          body: "Concurrent inference requests require resource limits and predictable failure handling. This gateway controls admission before forwarding requests to a local model.",
        },
        {
          title: "Concurrency and backpressure",
          body: "Active requests and waiting requests are bounded. Requests are rejected when admission capacity is exhausted or queue deadlines expire.",
        },
        {
          title: "Failure handling",
          body: "Timeouts, connection failures, missing models and selected upstream HTTP errors can trigger fallback. Ollama mode never substitutes a simulated response.",
        },
        {
          title: "Performance measurement",
          body: "The benchmark client measures p50 and p95 latency, queue wait, successful requests per second and completion tokens per second under different concurrency levels.",
        },
        {
          title: "Limitations",
          body: "The current implementation is a single-process local prototype. Distributed admission control, streaming, batching and caching are not implemented.",
        },
      ]}
      commands={`python -m unittest discover -s llm_gateway/tests -v
GATEWAY_MODE=ollama OLLAMA_MODEL=qwen3:8b python -m uvicorn llm_gateway.app:app
# In a separate terminal:
python -m llm_gateway.benchmark --requests 8 --concurrency 1 2 4`}
    />
  );
}
