import { createFileRoute, Link } from "@tanstack/react-router";
import { CodeBlock } from "@/components/CodeBlock";
import { DocPageHeader } from "@/components/DocPageHeader";
import { allDocs } from "@/content/reference";
import {
  LATEST_PACKAGE_LABEL,
  NUMBER_WORDS_EXAMPLE,
  PIP_INSTALL_COMMAND,
} from "@/content/package-release";

export const Route = createFileRoute("/docs/reference/")({
  head: () => ({
    meta: [
      { title: `API Reference — EazyDataFix ${LATEST_PACKAGE_LABEL}` },
      {
        name: "description",
        content: `Stable public Python APIs in EazyDataFix ${LATEST_PACKAGE_LABEL}, including ColumnRule.number_words.`,
      },
      { property: "og:title", content: `API Reference — EazyDataFix ${LATEST_PACKAGE_LABEL}` },
      {
        property: "og:description",
        content: "Profile, assess, clean, prepare, validate and explore datasets with stable APIs.",
      },
    ],
  }),
  component: ReferenceIndex,
});

const v1Apis = [
  {
    name: "edf.run",
    desc: "Compose profile, assessment, controlled cleaning and deterministic EDA.",
    hash: "unified-workflow",
    returns: "RunResult",
  },
  {
    name: "edf.prepare_with_report",
    desc: "Prepare a dataset and return deterministic changes and warnings.",
    hash: "preparation-reports",
    returns: "PreparationReport",
  },
  {
    name: "edf.infer_schema",
    desc: "Infer expected columns and data types from a trusted dataset.",
    hash: "data-contracts",
    returns: "DataContract",
  },
  {
    name: "edf.validate_contract",
    desc: "Validate schema and reusable quality rules with pass/fail output.",
    hash: "data-contracts",
    returns: "ContractValidationReport",
  },
];

const v2Apis = [
  {
    name: "edf.PipelineRecipe",
    desc: "Define and save versioned JSON/YAML preparation rules.",
    returns: "PipelineRecipe",
  },
  {
    name: "edf.ColumnRule",
    desc: 'Declare an explicit type, mapping, missing-value rule, conversion failure policy and optional number_words="en".',
    returns: "ColumnRule",
  },
  {
    name: "edf.Pipeline",
    desc: "Preview, apply or run a recipe with evidence and guarded exports.",
    returns: "PipelineResult",
  },
  {
    name: "edf.RecipeMLArtifact",
    desc: "Replay recipe-bound, training-fitted preprocessing on prediction inputs.",
    returns: "DataFrame",
  },
];

const agenticApis = [
  {
    name: "edf.eda",
    desc: "Generate a structured deterministic EDA result.",
    hash: "deterministic-eda",
  },
  { name: "edf.plan_eda", desc: "Create a reproducible follow-up analysis plan.", hash: "planner" },
  {
    name: "edf.execute_eda",
    desc: "Execute selected EDA steps using deterministic handlers.",
    hash: "executor",
  },
  {
    name: "edf.run_agentic_eda",
    desc: "Run the complete deterministic Agentic EDA workflow.",
    hash: "orchestrator",
  },
  {
    name: "edf.export_agentic_eda_report",
    desc: "Export HTML, JSON, Markdown and supported PNG visualisations.",
    hash: "report-export",
  },
];

const additionalApis = [
  {
    name: "edf.assess_ai_readiness",
    desc: "Assess whether a dataset is ready for downstream AI or ML use.",
  },
  { name: "edf.prepare", desc: "Return a deterministically prepared DataFrame." },
  {
    name: "edf.analysis_ready",
    desc: "Clean and prepare a dataset for analytics and machine learning.",
  },
  {
    name: "edf.analysis_ready_with_report",
    desc: "Return analysis-ready data with scores, changes, warnings and validations.",
  },
  {
    name: "edf.ml_ready",
    desc: "Create leakage-safe train/test inputs and a reusable preprocessing artifact.",
  },
  {
    name: "edf.powerbi_ready",
    desc: "Prepare validated single-table or multi-table Power BI model inputs.",
  },
  {
    name: "edf.generate_agentic_eda_narrative",
    desc: "Generate an optional evidence-cited narrative from deterministic EDA.",
  },
  {
    name: "edf.export_agentic_eda_notebook",
    desc: "Export a ready-to-run deterministic Jupyter Notebook.",
  },
];

function ReferenceIndex() {
  return (
    <div>
      <DocPageHeader
        breadcrumbs={[{ label: "Docs", to: "/docs" }, { label: "API Reference" }]}
        title="API Reference"
        description={`${LATEST_PACKAGE_LABEL} is the latest stable release. It keeps the v2 recipe objects and adds opt-in English number words on ColumnRule.`}
      />
      <div id="doc-content" className="prose-doc">
        <h2 id="v2-pipelines">Reusable pipeline API (v2.0)</h2>
        <p>
          These additive v2 objects turn explicit preparation rules into a reviewable, repeatable
          pipeline. See the <Link to="/docs/recipes">pipeline recipe guide</Link> for complete
          examples and boundaries.
        </p>
        <div className="not-prose divide-y divide-border rounded-lg border border-border">
          {v2Apis.map((api) => (
            <Link
              key={api.name}
              to="/docs/recipes"
              className="block p-4 transition-colors hover:bg-muted/40"
            >
              <div className="flex flex-wrap items-baseline gap-3">
                <ApiName name={api.name} />
                <span className="font-mono text-[11px] text-muted-foreground">→ {api.returns}</span>
                <span className="rounded bg-accent/15 px-1.5 py-0.5 text-[10px] font-medium text-accent">
                  2.0
                </span>
              </div>
              <div className="mt-1 text-sm text-muted-foreground">{api.desc}</div>
            </Link>
          ))}
        </div>

        <h2 id="number-words">ColumnRule.number_words</h2>
        <p>
          Since v2.2.0, an <code>integer</code> or <code>number</code> rule accepts{" "}
          <code>number_words=&quot;en&quot;</code>. The value is optional and defaults to off, so
          existing recipes keep their behaviour. When it is <code>&quot;en&quot;</code>, English
          cardinal whole numbers convert alongside digits and any declared{" "}
          <code>currency_symbols</code>. Install with <code>{PIP_INSTALL_COMMAND}</code>. There are
          no new dependencies.
        </p>
        <div className="not-prose overflow-x-auto rounded-lg border border-border">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="bg-muted/50 text-xs text-muted-foreground">
              <tr>
                <th className="px-4 py-3 font-medium">Argument</th>
                <th className="px-4 py-3 font-medium">Type</th>
                <th className="px-4 py-3 font-medium">Notes</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              <tr>
                <td className="px-4 py-3 font-mono text-accent">number_words</td>
                <td className="px-4 py-3 font-mono text-xs">&quot;en&quot; | omitted</td>
                <td className="px-4 py-3 text-muted-foreground">
                  Opt in to English cardinals such as forty thousand. Omit it to disable parsing.
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-mono text-accent">currency_symbols</td>
                <td className="px-4 py-3 font-mono text-xs">tuple[str, ...]</td>
                <td className="px-4 py-3 text-muted-foreground">
                  Literal symbols stripped before parsing, for example (&quot;₹&quot;,).
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-mono text-accent">category_mapping</td>
                <td className="px-4 py-3 font-mono text-xs">dict[str, str]</td>
                <td className="px-4 py-3 text-muted-foreground">
                  Case-sensitive replacements applied first. Typos are not inferred.
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-mono text-accent">on_error</td>
                <td className="px-4 py-3 font-mono text-xs">reject | preserve | quarantine</td>
                <td className="px-4 py-3 text-muted-foreground">
                  Unmapped or malformed phrases use the same policy as other invalid numbers.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          <code>40000</code>, <code>₹40,000</code> and <code>forty thousand</code> become{" "}
          <code>40000</code>. Map a known misspelling such as <code>fourthy thousabd</code> if it
          should convert too. The library does not parse lakh or crore. This script is the package
          example <code>examples/number_words_pipeline.py</code>.
        </p>
        <CodeBlock
          code={NUMBER_WORDS_EXAMPLE}
          filename="number_words_pipeline.py"
          showLineNumbers
        />

        <h2 id="v1-workflows">Stable convenience workflows (v1 compatible)</h2>
        <p>
          These APIs form the stable v1 workflow layer. See the{" "}
          <Link to="/releases/v1-0-0">v1.0.0 release notes</Link> for complete examples.
        </p>
        <div className="not-prose divide-y divide-border rounded-lg border border-border">
          {v1Apis.map((api) => (
            <a
              key={api.name}
              href={`/releases/v1-0-0#${api.hash}`}
              className="block p-4 transition-colors hover:bg-muted/40"
            >
              <div className="flex flex-wrap items-baseline gap-3">
                <ApiName name={api.name} />
                <span className="font-mono text-[11px] text-muted-foreground">→ {api.returns}</span>
                <span className="rounded bg-accent/15 px-1.5 py-0.5 text-[10px] font-medium text-accent">
                  1.x
                </span>
              </div>
              <div className="mt-1 text-sm text-muted-foreground">{api.desc}</div>
            </a>
          ))}
        </div>

        <h2 id="core-api">Core data APIs</h2>
        <div className="not-prose divide-y divide-border rounded-lg border border-border">
          {allDocs.map((doc) => (
            <Link
              key={doc.slug}
              to="/docs/reference/$fn"
              params={{ fn: doc.slug }}
              className="block p-4 transition-colors hover:bg-muted/40"
            >
              <div className="flex flex-wrap items-baseline gap-3">
                <code className="font-mono text-sm">
                  <span className="text-muted-foreground">edf.</span>
                  <span className="text-accent">{doc.name}</span>
                  <span className="text-muted-foreground">()</span>
                </code>
                <span className="font-mono text-[11px] text-muted-foreground">
                  → {doc.returns.type}
                </span>
              </div>
              <div className="mt-1 text-sm text-muted-foreground">{doc.oneLiner}</div>
            </Link>
          ))}
        </div>

        <h2 id="agentic-eda">Deterministic Agentic EDA</h2>
        <p>
          The Agentic EDA foundation remains fully supported in v1.0. See the historical{" "}
          <Link to="/releases/v0-3-0">v0.3.0 release notes</Link> for the full workflow.
        </p>
        <div className="not-prose divide-y divide-border rounded-lg border border-border">
          {agenticApis.map((api) => (
            <a
              key={api.name}
              href={`/releases/v0-3-0#${api.hash}`}
              className="block p-4 transition-colors hover:bg-muted/40"
            >
              <ApiName name={api.name} />
              <div className="mt-1 text-sm text-muted-foreground">{api.desc}</div>
            </a>
          ))}
        </div>

        <h2 id="additional">Additional stable utilities</h2>
        <div className="not-prose divide-y divide-border rounded-lg border border-border">
          {additionalApis.map((api) => (
            <div key={api.name} className="p-4">
              <ApiName name={api.name} />
              <div className="mt-1 text-sm text-muted-foreground">{api.desc}</div>
            </div>
          ))}
        </div>

        <h2 id="conventions">Conventions</h2>
        <p>
          Public workflows accept a supported dataset path or <code>pandas.DataFrame</code> and do
          not mutate caller-owned DataFrames. Stable result objects keep structured data available
          for notebooks, applications, tests and CI pipelines. Catch <code>EazyDataFixError</code>
          for package-level failures.
        </p>
      </div>
    </div>
  );
}

function ApiName({ name }: { name: string }) {
  const [namespace, fn] = name.split(".");
  return (
    <code className="font-mono text-sm">
      <span className="text-muted-foreground">{namespace}.</span>
      <span className="text-accent">{fn}</span>
      <span className="text-muted-foreground">(...)</span>
    </code>
  );
}
