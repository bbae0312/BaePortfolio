import { ProjectPage } from "@/components/portfolio/project-page";

export const metadata = {
  title: "BuildScope | Jinwoo Bae",
};

export default function BuildScopePage() {
  return (
    <ProjectPage
      title="BuildScope"
      category="SYSTEMS / DEVELOPER INFRASTRUCTURE"
      description="Dependency-aware test selection for CMake projects."
      stack="C++17 · Python · CMake File API · CTest · Git"
      repository="https://github.com/bbae0312/BuildScope"
      privateRepo
      pipeline={[
        "Git changes",
        "Dependency graph",
        "C++ BFS selector",
        "CTest execution",
      ]}
      sections={[
        {
          title: "Problem",
          body: "Running every test after every source change can waste CI resources. BuildScope identifies affected tests by traversing build dependencies.",
        },
        {
          title: "Dependency analysis",
          body: "The CMake File API supplies target and source metadata. Prerequisite edges are reversed so that changed libraries can be traced to their consumers and associated tests.",
        },
        {
          title: "Graph traversal",
          body: "A C++ breadth-first search finds reachable tests and records an explanation path for each selection. Unmapped changes trigger full-suite selection.",
        },
        {
          title: "Testing and validation",
          body: "Integration tests inject a pricing defect and compare failures between selected and full test runs. A synthetic benchmark exercises 200 test cases.",
        },
        {
          title: "Limitations",
          body: "The graph does not capture every compiler include or runtime dependency. Incomplete dependency declarations can cause missed tests. Full-suite validation remains necessary.",
        },
      ]}
      commands={`cmake -S . -B build
cmake --build build
ctest --test-dir build --output-on-failure
python3 tools/benchmark.py --repeat 3 --out build/benchmark.json`}
    />
  );
}
