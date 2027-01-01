import Link from "next/link";
import { HangulCheckDemo } from "@/components/portfolio/hangulcheck-demo";
import { ProjectEvidence } from "@/components/portfolio/project-evidence";
import { OpenSource } from "@/components/portfolio/open-source";
import { ThemeToggle } from "@/components/portfolio/theme-toggle";

import Image from "next/image";
import { FileText, ArrowUpRight } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { Navigation } from "@/components/portfolio/navigation";



const basePath = process.env.NODE_ENV === "production" ? "/BaePortfolio" : "";

export default function Home() {
  return (
    <main className="portfolio">
      <aside className="sidebar">
        <div>
          <Image
            src={`${basePath}/images/profile.jpeg`}
            alt="Jinwoo Bae"
            width={128}
            height={128}
            className="profile-photo"
            priority
          />

          <h1>Jinwoo Bae</h1>
          <h2>Software Engineer</h2>
          <p className="subtitle">
            AI Infrastructure & Systems
          </p>
          <p className="location">San Francisco Bay Area</p>

          <Navigation />
        </div>

        <div className="socials">
          <ThemeToggle />
          <a href="https://github.com/bbae0312" aria-label="GitHub">
            <FaGithub size={21} />
          </a>
          <a href="https://www.linkedin.com/in/jinwoobae0312/" aria-label="LinkedIn">
            <FaLinkedin size={21} />
          </a>
          <a href={`${basePath}/resume.pdf`} aria-label="Resume">
            <FileText size={21} />
          </a>
        </div>
      </aside>

      <div className="content">
        <section id="about">
          <h2>About</h2>
          <p>
            I build systems for serving models, recovering interrupted workflows
            and testing software changes. In my local inference gateway, I
            measure how long a request waits before the first token arrives.
          </p>
          <p>
            I also contribute Korean text normalization and inverse text
            normalization grammars to NVIDIA NeMo.
          </p>
        </section>

        <section id="projects">
          <h2>Selected Projects</h2>
          <article>
            <h3>
              <Link className="project-link" href="/projects/llm-gateway">
                LLM Inference Gateway <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
            </h3>
            <p>
              A single deadline covers queueing, provider fallback and stream reads.
              Fixed-size histograms separate queue wait, time to first token and
              total latency without storing individual requests.
            </p>
            <p className="metadata">Python · FastAPI · asyncio · Ollama · Server-sent events</p>
            <ProjectEvidence project="gateway" />
            <div className="project-preview">
              <div className="preview-header">
                <span>Median time to first token</span>
                <span>Qwen3 8B · 1 client</span>
              </div>
              <div className="preview-grid">
                <div><small>Direct to Ollama</small><strong>55.00 ms</strong></div>
                <div><small>Via gateway</small><strong>66.04 ms</strong></div>
              </div>
              <div className="preview-footer">
                Earlier local run · 8 requests per path ·{" "}
                <a className="underline underline-offset-4" href="https://github.com/bbae0312/LLM-Inference-Gateway/blob/main/llm_gateway/benchmarks/results/qwen3-8b-stream-v2-mac.json">
                  View recorded data ↗
                </a>
              </div>
            </div>
          </article>

          <article className="border-t border-[var(--portfolio-line)]">
            <h3><Link className="project-link" href="/projects/hangulcheck">HangulCheck <ArrowUpRight size={15} aria-hidden="true" /></Link></h3>
            <p>
              Checks Korean number readings and flags regressions by case.
              Combining category totals cut scoring calls from 776 to 388
              across 194 synthetic cases with identical evaluation results.
            </p>
            <p className="metadata">Python · NeMo / WFST · unittest · GitHub Actions</p>
            <ProjectEvidence project="hangul" />

            <div className="project-preview">
              <div className="preview-header">
                <span>hangulcheck / evaluation</span>
                <span>24 cases</span>
              </div>
              <div className="preview-grid">
                <div>
                  <small>Original rules</small>
                  <strong>87.5%</strong>
                  <div className="preview-track">
                    <span style={{ width: "87.5%" }} />
                  </div>
                </div>
                <div>
                  <small>Revised rules</small>
                  <strong>95.8%</strong>
                  <div className="preview-track">
                    <span style={{ width: "95.8%" }} />
                  </div>
                </div>
              </div>
              <div className="preview-footer">
                Recorded synthetic evaluation · 23/24 revised cases passed
              </div>
            </div>

            <details className="project-details">
              <summary>Explore evaluation results</summary>
              <HangulCheckDemo />
            </details>
          </article>

          <article className="border-t border-[var(--portfolio-line)]">
            <h3><Link className="project-link" href="/projects/buildscope">BuildScope <ArrowUpRight size={15} aria-hidden="true" /></Link></h3>
            <p>
              Traces a source change to affected CTest tests. The CI planner
              keeps prerequisites together and assigns the longest estimated
              group to the least loaded worker first.
            </p>
            <p className="metadata">C++17 · CMake · CTest · GitHub Actions</p>
            <ProjectEvidence project="build" />
          </article>

          <article className="border-t border-[var(--portfolio-line)]">
            <h3>
              <Link className="project-link" href="/projects/agent-runtime">
                AgentRuntime
                <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
            </h3>
            <p>
              Runs parallel workflow steps and traces the critical path.
              After a failure, the coordinator can randomize the retry delay
              and save the scheduled time so a restart preserves it.
            </p>
            <p className="metadata">
              Python · SQLite · DAG · Concurrency
            </p>
            <ProjectEvidence project="runtime" />
          </article>
        </section>

        <OpenSource />

        <section id="education">
          <h2>Education & Awards</h2>
          <h3>San José State University</h3>
          <p>M.S. in Software Engineering · May 2026</p>
          <p>B.S. in Software Engineering · Dec 2023</p>
          <article>
            <h3>First Place — IBM SkillsBuild Competition</h3>
            <p className="metadata">NBA Hub · Team project · Dec 2025</p>
          </article>
        </section>

        <footer>
          <a href="#about">
            Back to top <ArrowUpRight size={14} />
          </a>
        </footer>
      </div>
    </main>
  );
}
