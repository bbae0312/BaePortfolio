import Link from "next/link";
import { HangulCheckDemo } from "@/components/portfolio/hangulcheck-demo";
import { Experience } from "@/components/portfolio/experience";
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
            I work at NVIDIA as a contractor, developing Korean
            text normalization grammars for NeMo and building
            tools for data validation and reporting.
          </p>
          <p>
            Outside of work, I build software projects to explore
            language processing, AI systems, and reliable engineering.
          </p>
        </section>

        <Experience />

        <section id="projects">
          <h2>Selected Projects</h2>
          <article>
            <h3><Link className="project-link" href="/projects/hangulcheck">HangulCheck <ArrowUpRight size={15} aria-hidden="true" /></Link></h3>
            <p>
              Korean text normalization and regression evaluation using
              context-aware rules, WFST normalization and numeric semantic validation.
            </p>
            <p className="metadata">Python · NeMo / WFST · unittest · GitHub Actions</p>
            <p className="metadata">Hybrid v3 · 124 tests · 194 synthetic development cases</p>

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
              Dependency-aware test selection using CMake metadata,
              compiler-generated dependencies and C++ multi-source BFS.
            </p>
            <p className="metadata">C++17 · CMake · CTest · GitHub Actions</p>
            <p className="metadata">Up to 44.15× faster graph benchmark · 200-test synthetic fixture</p>
          </article>

          <article className="border-t border-[var(--portfolio-line)]">
            <h3><Link className="project-link" href="/projects/llm-gateway">LLM Inference Gateway <ArrowUpRight size={15} aria-hidden="true" /></Link></h3>
            <p>
              A local inference gateway with bounded concurrency,
              streaming responses, provider fallback and performance measurement.
            </p>
            <p className="metadata">Python · FastAPI · unittest</p>
            <p className="metadata">SSE · Bounded queue · TTFT · 48/48 local streaming comparisons</p>
          </article>
        
          <article className="border-t border-[var(--portfolio-line)]">
            <h3>
              <Link className="project-link" href="/projects/agent-runtime">
                AgentRuntime
                <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
            </h3>
            <p>
              A durable execution runtime for AI workflows with
              dependency scheduling, parallel execution and crash recovery.
            </p>
            <p className="metadata">
              Python · SQLite · DAG · Concurrency
            </p>
            <p className="metadata">
              3.00× synthetic I/O speedup · 100/100 recovery scenarios · 5.95× faster at 5,000 no-op steps
            </p>
          </article>
        </section>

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
