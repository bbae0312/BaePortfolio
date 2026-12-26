# Jinwoo Bae — Engineering Portfolio

Personal engineering portfolio covering my work at NVIDIA as a contractor, independent systems and language-processing projects, and public open-source contributions.

[Visit the portfolio](https://bbae0312.github.io/BaePortfolio/)

## Technical case studies

| Project | Focus |
| --- | --- |
| [HangulCheck](https://bbae0312.github.io/BaePortfolio/projects/hangulcheck/) · [Code](https://github.com/bbae0312/HangulCheck) | Hybrid Korean normalization, numeric semantic validation and regression evaluation |
| [BuildScope](https://bbae0312.github.io/BaePortfolio/projects/buildscope/) · [Code](https://github.com/bbae0312/BuildScope) | Compiler dependency analysis, multi-source C++ BFS and CTest selection |
| [LLM Inference Gateway](https://bbae0312.github.io/BaePortfolio/projects/llm-gateway/) · [Code](https://github.com/bbae0312/LLM-Inference-Gateway) | Local inference serving, SSE streaming, bounded concurrency and TTFT metrics |
| [AgentRuntime](https://bbae0312.github.io/BaePortfolio/projects/agent-runtime/) · [Code](https://github.com/bbae0312/AgentRuntime) | Durable DAG execution, parallel scheduling, retries and crash recovery |

The interactive demonstrations illustrate recorded measurements or synthetic examples; they do not execute the underlying Python or C++ projects in the browser.

## Run locally

Requires Node.js 24 (the version used by the deployment workflow) and npm.

```bash
git clone https://github.com/bbae0312/BaePortfolio.git
cd BaePortfolio
npm ci
npm run dev
```

Open http://localhost:3000.

## Build and deploy

```bash
npm run build
```

The App Router site is built with Next.js, TypeScript, and Tailwind CSS. Production builds export static files to `out/` with the `/BaePortfolio` base path. GitHub Actions builds and deploys the site to GitHub Pages from the `main` branch.

## Repository structure

- `src/app/` — homepage, layout, styles, and individual project routes
- `src/components/portfolio/` — experience, project demonstrations, and shared navigation
- `src/data/` — recorded demonstration data
- `public/` — static images and resume
- `.github/workflows/deploy.yml` — deployment workflow

[GitHub profile](https://github.com/bbae0312) · [LinkedIn](https://www.linkedin.com/in/jinwoobae0312/)
