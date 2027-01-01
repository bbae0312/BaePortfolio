import Link from "next/link";
import { ProjectEvidence, type ProjectKey } from "./project-evidence";
import { ThemeToggle } from "@/components/portfolio/theme-toggle";

type ProjectSection = {
  title: string;
  body: string;
};

type ProjectPageProps = {
  project: ProjectKey;
  title: string;
  category: string;
  description: string;
  stack: string;
  repository: string;
  pipeline: string[];
  sections: ProjectSection[];
  metrics?: { label: string; value: string }[];
  commands: string;
  privateRepo?: boolean;
};

export function ProjectPage({
  project,
  title,
  category,
  description,
  stack,
  repository,
  pipeline,
  sections,
  metrics,
  commands,
  privateRepo,
}: ProjectPageProps) {
  return (
    <main className="technical-page content">
      <header className="technical-header">
        <Link href="/#projects">← All projects</Link>
        <ThemeToggle />
      </header>

      <div className="technical-intro">
        <p className="metadata">{category}</p>
        <h1>{title}</h1>
        <p>{description}</p>
        <p className="metadata">{stack}</p>
        <p>
          <a href={repository}>
            {privateRepo ? "Repository (private)" : "Source code ↗"}
          </a>
        </p>
        <ProjectEvidence project={project} detailed />
      </div>

      <section>
        <h2>System architecture</h2>
        <div className="technical-pipeline">
          {pipeline.map((step) => (
            <span key={step}>{step}</span>
          ))}
        </div>
      </section>

      {metrics && (
        <section>
          <h2>Experimental results</h2>
          <div className="technical-metrics">
            {metrics.map((metric) => (
              <div key={metric.label}>
                <small>{metric.label}</small>
                <strong>{metric.value}</strong>
              </div>
            ))}
          </div>
          <p className="metadata">
            Earlier local experiments on synthetic workloads.
          </p>
        </section>
      )}

      {sections.map((section) => (
        <section key={section.title}>
          <h2>{section.title}</h2>
          <p>{section.body}</p>
        </section>
      ))}

      <section>
        <h2>Reproduce</h2>
        <pre className="technical-code">
          <code>{commands}</code>
        </pre>
      </section>

      <footer>
        <Link href="/#projects">← Back to portfolio</Link>
      </footer>
    </main>
  );
}
