import { ProjectPage } from "@/components/portfolio/project-page";

export const metadata = {
  title: "BuildScope | Jinwoo Bae",
};

export default function BuildScopePage() {
  return (
    <ProjectPage
      project="build"
      title="BuildScope"
      category="SYSTEMS / DEVELOPER INFRASTRUCTURE"
      description="Select the CTest tests affected by a code change, then plan how independent CI workers can share them."
      stack="C++17 · Python · CMake File API · CTest · Git"
      repository="https://github.com/bbae0312/BuildScope"
      pipeline={[
        "Git changes",
        "Compiler & CMake dependencies",
        "C++ BFS selector",
        "CI shard plan",
      ]}
      sections={[
        {
          title: "Problem",
          body: "Running every test after every source change can waste CI resources. BuildScope identifies affected tests by traversing build dependencies.",
        },
        {
          title: "Dependency analysis",
          body: "The CMake File API supplies target and source metadata. Compiler-generated header dependencies extend coverage for Unix Makefiles with GCC-style dependency metadata. Edges are reversed to trace changed libraries to consumers and tests.",
        },
        {
          title: "Graph traversal",
          body: "Integer node IDs and vector adjacency lists support multi-source BFS, shortest dependency explanations, and reverse reachability checks. Unmapped changes trigger conservative full-suite selection.",
        },
        {
          title: "Which tests can run apart?",
          body: "CTest DEPENDS links a test to its prerequisites. BuildScope follows those edges in both directions, keeps each connected group intact and leaves execution order to CTest. A heap tracks estimated worker loads. The longest group goes first, with stable tie breaking. Resource locks, fixtures and unresolved prerequisites keep the selection on one worker.",
        },
        {
          title: "Checking the assignment",
          body: "All five CTest suites passed. An integration test builds a temporary CMake project and keeps checkout with prices on one worker. A separate fixture with estimated durations of 8, 7, 6 and 5 ms produces two 13 ms loads. These estimates describe the plan. Actual CI time also includes setup and scheduling.",
        },
        {
          title: "Earlier selection experiment",
          body: "A 200-test synthetic fixture missed none of the seeded failures across four change scenarios. Pricing and shipping changes reduced test counts by 25%. Selection overhead can outweigh savings.",
        },
        {
          title: "Graph benchmark",
          body: "On synthetic graphs with 100 changed files, median graph load, traversal and output time improved from 179.83 to 9.40 ms at 10,000 modules and from 1,956.02 to 44.30 ms at 100,000 modules (44.15x). All nine scenarios produced identical selections. The experiment used five runs per scenario with C++17 -O3 on macOS ARM64. It measures the selector alone.",
        },
        {
          title: "Limitations",
          body: "Compiler metadata collection currently supports Unix Makefiles and GCC-style dependency metadata. Missing or unsupported metadata triggers full-suite selection. Runtime dependencies and stale metadata can hide affected tests, so full-suite validation remains necessary.",
        },
      ]}
      commands={`cmake -S . -B build
cmake --build build
ctest --test-dir build --output-on-failure
python3 tools/select_tests.py -S examples/shop -B build/shop src/pricing.cpp src/shipping.cpp --shard-plan build/jobs.json --shards 2
cat build/jobs.json
python3 tools/benchmark.py --repeat 3 --out build/benchmark.json`}
    />
  );
}
