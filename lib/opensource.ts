export type Contribution = {
  title: string;
  kind: "Bug" | "Feature" | "Docs";
  area: string;
  date: string; // YYYY-MM-DD (opened)
  number: number;
  href: string;
};

export type OpenSourceProject = {
  repo: string;
  href: string;
  description: string;
  stars: string;
  contributions: Contribution[];
};

const sr = "https://github.com/vllm-project/semantic-router/pull/";

/** Merged upstream PRs only. Source: GitHub PR search, author:DeveshValluru. */
export const openSource: OpenSourceProject[] = [
  {
    repo: "vllm-project/semantic-router",
    href: "https://github.com/vllm-project/semantic-router",
    description:
      "vLLM's open, programmable decision layer that routes each request to the right model and compute.",
    stars: "6.7k",
    contributions: [
      { title: "Dashboard: listen on the chart's target port", kind: "Bug", area: "Helm", date: "2026-12-02", number: 7914, href: sr + "7914" },
      { title: "Helm: keep generated Service names within 63 characters", kind: "Bug", area: "Helm", date: "2026-12-02", number: 7890, href: sr + "7890" },
      { title: "Operator: use the cluster default StorageClass when none is named", kind: "Bug", area: "Operator", date: "2026-11-24", number: 7361, href: sr + "7361" },
      { title: "Operator: delete only the HPA the SemanticRouter controls", kind: "Bug", area: "Operator", date: "2026-11-24", number: 7360, href: sr + "7360" },
      { title: "Model runtime: enforce an operator-configured Decision input limit", kind: "Feature", area: "Runtime", date: "2026-10-30", number: 5646, href: sr + "5646" },
      { title: "Fall back to tomli for CLI tests on Python 3.10", kind: "Bug", area: "CLI", date: "2026-10-24", number: 5443, href: sr + "5443" },
      { title: "Document the torch build extras for the training uv projects", kind: "Docs", area: "Training", date: "2026-10-20", number: 5304, href: sr + "5304" },
      { title: "Add a locked uv environment for the hallucination detection classifier", kind: "Feature", area: "Training", date: "2026-10-15", number: 5106, href: sr + "5106" },
      { title: "Add a locked uv environment for the KV mapper", kind: "Feature", area: "Training", date: "2026-10-14", number: 5104, href: sr + "5104" },
      { title: "Add opt-in include_history scope for keyword signals", kind: "Bug", area: "Signals", date: "2026-10-12", number: 4930, href: sr + "4930" }
    ]
  }
];

export const mergedPRCount = openSource.reduce((n, p) => n + p.contributions.length, 0);
