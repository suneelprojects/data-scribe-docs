export type ChangelogEntry = {
  version: string;
  date: string;
  status: "released" | "planned";
  title: string;
  added?: string[];
  changed?: string[];
  fixed?: string[];
};

export const changelog: ChangelogEntry[] = [
  {
    version: "v2.2.0",
    date: "1 Dec 2026",
    status: "released",
    title: "Opt-in English number words",
    added: [
      'ColumnRule(number_words="en") converts English cardinal whole numbers on integer and number recipe columns',
      "40000, ₹40,000 and forty thousand become the same number when the rule opts in and currency symbols are declared",
      "Approved typos still use an explicit category_mapping; unknown phrases follow the existing reject, preserve or quarantine policy",
      "No new dependencies. Parsing stays off unless a column rule opts in",
    ],
  },
  {
    version: "v2.1.0",
    date: "28 Nov 2026",
    status: "released",
    title: "Sharper metadata and a lighter install",
    added: [
      "notebooks/quickstart.ipynb walks through install, profile, preview, apply, save and replay",
      "examples/power_bi_ready/ exports typed tables, a date dimension and a change log from a saved recipe",
    ],
    changed: [
      "README and PyPI metadata emphasize pandas, CSV/Excel cleaning, Power BI exports and Indian ₹ / day-first dates",
      'matplotlib and reportlab moved to the optional reports extra: pip install "eazydatafix[reports]"',
      "pip install eazydatafix no longer installs plotting or PDF libraries. HTML, JSON, Markdown, CSV and Excel reports still work",
      "eazydatafix[all] includes reports, ml, openai, parquet and yaml, and does not install development tools",
    ],
  },
  {
    version: "v2.0.0",
    date: "19 Oct 2026",
    status: "released",
    title: "Reusable, Reviewable Preparation",
    added: [
      "Versioned JSON/YAML PipelineRecipe rules and composable Pipeline workflows",
      "Explicit string, integer, number, boolean, datetime and category conversion rules",
      "Preserve, reject and quarantine policies with bounded invalid-value evidence",
      "Source, recipe and output-bound review plans with selectable processing stages",
      "Shared reports and guarded exports across Analysis Ready, ML Ready and Power BI Ready",
      "Recipe-bound ML inference artifacts and named multi-table Power BI recipes",
      "CLI recipe previews, named tables, validation gates and data/report exports",
    ],
    changed: [
      "Existing v1 convenience APIs retain their defaults and return contracts",
      "CSV and Excel recipe loading preserves textual identifiers before type inference",
      "Transformation evidence now includes counts, dtype changes, source positions and optional full audits",
    ],
    fixed: [
      "Duplicate CSV/Excel headings are rejected before pandas can silently rename them",
      "Audit coverage supports both pandas 2 and pandas 3 text dtypes",
    ],
  },
  {
    version: "v1.4.1",
    date: "21 Sep 2026",
    status: "released",
    title: "Reproducible Packaging Maintenance",
    changed: [
      "Source distributions now include the sample dataset and all packaged test fixtures",
      "Added a documented dev extra for the complete quality, test, build and validation toolchain",
      "Analysis Ready, ML Ready and Power BI Ready public APIs remain unchanged from v1.4.0",
    ],
    fixed: [
      "Replaced the deprecated pandas categorical dtype check with the supported CategoricalDtype API",
    ],
  },
  {
    version: "v1.4.0",
    date: "26 Aug 2026",
    status: "released",
    title: "Transformation-first Readiness Workflows",
    added: [
      "edf.analysis_ready_with_report() — analysis-ready data with scores, changes, warnings and validations",
      "edf.ml_ready() — leakage-safe train/test preparation with reusable preprocessing artifacts",
      "edf.powerbi_ready() — validated single-table and multi-table Power BI model inputs",
      "Key, relationship and cardinality validation with optional continuous date-table generation",
    ],
    changed: [
      "Product direction now centres Analysis Ready, ML Ready and Power BI Ready outcomes",
      "All v1 public APIs remain compatible under semantic versioning",
      "Python 3.10–3.13 support verified for the transformation-first release",
    ],
  },
  {
    version: "v1.0.0",
    date: "8 Aug 2026",
    status: "released",
    title: "Stable Production API",
    added: [
      "edf.run() — unified profile, assessment, controlled cleaning and deterministic EDA workflow",
      "Dry-run cleaning, per-column rules and structured before/after change records",
      "edf.prepare_with_report() — deterministic preparation diagnostics",
      "edf.infer_schema() and edf.validate_contract() — pipeline data contracts",
      "Production edf CLI with JSON/YAML configuration, batch processing, JSONL logs and exit codes",
      "Stable EazyDataFixError hierarchy and 79 documented public exports",
    ],
    changed: [
      "All public v0.5 workflows remain compatible",
      "Python 3.10–3.13 support verified for the stable release",
    ],
  },
  {
    version: "v0.9.0",
    date: "2026",
    status: "released",
    title: "Production CLI",
    added: [
      "edf command-line entry point",
      "JSON and optional YAML workflow configuration",
      "Multi-file batch processing, JSON summaries and structured JSONL logs",
      "Deterministic exit codes for success, processing failure and configuration failure",
    ],
  },
  {
    version: "v0.8.0",
    date: "2026",
    status: "released",
    title: "Validation and Contracts",
    added: [
      "Schema inference with DataContract",
      "ContractValidationReport with explicit pipeline pass/fail status",
      "Reusable not-null, unique, minimum and maximum quality rules",
    ],
  },
  {
    version: "v0.7.0",
    date: "2026",
    status: "released",
    title: "Preparation and Feature Readiness",
    added: [
      "PrepareConfig controls for numeric/date conversion, duplicates, outliers, text and categories",
      "PreparationReport with changes, warnings, shapes and data types",
      "Threshold-gated conversions and IQR-based outlier capping or dropping",
    ],
  },
  {
    version: "v0.6.0",
    date: "2026",
    status: "released",
    title: "Controlled, Auditable Cleaning",
    added: [
      "Configurable missing-value markers and typed per-column cleaning rules",
      "Dry-run previews with caller DataFrame preservation",
      "Structured CleaningChange audit records",
      "Unified edf.run() workflow foundation",
    ],
  },
  {
    version: "v0.5.0",
    date: "2026",
    status: "released",
    title: "Grounded AI Narratives",
    added: [
      "Optional evidence-cited narratives for completed deterministic Agentic EDA workflows",
      "Provider-neutral narrative interface and optional OpenAI adapter",
      "Citation, numeric, causal-language and workflow-fingerprint guardrails",
    ],
  },
  {
    version: "v0.4.0",
    date: "2026",
    status: "released",
    title: "Notebook Export and Human Approval",
    added: [
      "Ready-to-run deterministic Jupyter Notebook export",
      "Human approval checkpoints between planning and execution",
      "Dataset fingerprint and dependency validation for approved workflows",
    ],
  },
  {
    version: "v0.3.0",
    date: "2026",
    status: "released",
    title: "Deterministic Agentic EDA",
    added: [
      "edf.eda(), edf.plan_eda() and edf.execute_eda()",
      "edf.run_agentic_eda() end-to-end deterministic workflow",
      "Semantic role detection and traceable priority findings",
      "HTML, JSON, Markdown and deterministic PNG report exports",
    ],
  },
  {
    version: "v0.2.1",
    date: "2026",
    status: "released",
    title: "Reports and Polish",
    added: ["PDF, Excel, CSV and Markdown report exports", "Console-friendly summary printer"],
    fixed: [
      "Assessment handling for empty CSV files",
      "Timezone-aware datetime preservation",
      "Profiling for all-null columns",
    ],
  },
  {
    version: "v0.1.0",
    date: "2026",
    status: "released",
    title: "Initial Release",
    added: [
      "edf.assess() — dataset quality report",
      "edf.fix() — opinionated auto-cleaning pipeline",
      "edf.profile() — column-level profiling",
      "CSV, Excel and pandas.DataFrame inputs",
    ],
  },
];
