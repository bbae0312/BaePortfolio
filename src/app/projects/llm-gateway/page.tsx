import { ProjectPage } from "@/components/portfolio/project-page";

export const metadata = {
  title: "LLM Inference Gateway | Jinwoo Bae",
};

export default function GatewayPage() {
  return (
    <ProjectPage
      title="LLM Inference Gateway"
      category="AI INFRASTRUCTURE / INFERENCE SERVING"
      description="A local inference gateway with bounded concurrency, streaming, provider fallback, and request-level metrics."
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
          title: "Streaming and cancellation",
          body: "The SSE endpoint emits incremental text, completion metadata, TTFT and queue wait. Fallback is permitted before output, not after partial output. A local HTTP disconnect experiment verified slot release and successful recovery with a subsequent real model request.",
        },
        {
          title: "Performance measurement",
          body: "Local Qwen3 8B experiments on macOS ARM64 recorded 48/48 successful streaming comparison requests and 24/24 non-streaming requests. At one client, direct median TTFT was 55.00 ms versus 66.04 ms through the gateway; at four clients, throughput was 22.74 versus 22.44 tokens/s. These small experiments compare direct and gateway paths, not isolated overhead or production load.",
        },
        {
          title: "Limitations",
          body: "The current implementation is a single-process local prototype. Distributed admission control, batching and caching are not implemented. An HTTP timeout may not immediately cancel upstream inference; the fallback shares the same Ollama server.",
        },
      ]}
      commands={`python -m pip install -r llm_gateway/requirements.txt
python -m unittest discover -s llm_gateway/tests -v
GATEWAY_MODE=ollama OLLAMA_MODEL=qwen3:8b GATEWAY_CONCURRENCY=1 python -m uvicorn llm_gateway.app:app
# In a separate terminal:
python -m llm_gateway.benchmark --requests 8 --concurrency 1 2 4
python -m llm_gateway.benchmark_stream --requests 8 --concurrency 1 2 4`}
    />
  );
}
