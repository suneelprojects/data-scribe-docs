/**
 * The EazyDataFix Instagram feature series.
 *
 * This file is the single source of truth for the automated feed: the OpenAI
 * brief, the offline fallback caption and the pre-rendered fallback poster for
 * a slot all come from the SAME record, so copy and image can never drift.
 *
 * Every record is grounded in the EazyDataFix v2.2.0 README and recipe guide.
 * After editing records run `node scripts/generate-instagram-fallback-posters.mjs`
 * to regenerate the posters and the poster lookup module.
 *
 * Keep this module free of server-only imports: the poster generator and the
 * checks read it directly.
 */

export const FEATURE_SERIES_PILLAR = "EazyDataFix Feature";
export const FEATURE_SERIES_PROMPT_VERSION = "instagram-feature-series-v1";
export const FEATURE_SERIES_LIBRARY_VERSION = "2.2.0";
export const FEATURE_SERIES_SLOTS_PER_DAY = 4;

export type FeaturePost = {
  /** Stable identifier; the poster lookup is keyed by the same order. */
  id: string;
  /** Short feature name used in the OpenAI brief. */
  feature: string;
  /** API shown on the poster chip. */
  api: string;
  /** Verified facts and limits the copy must stay inside. */
  brief: string;
  hook: string;
  caption: string;
  title: string;
  subtitle: string;
  before: string[];
  after: string[];
  code: string;
  points: Array<{ label: string; outcome: string }>;
  tag: string;
};

export const FEATURE_POSTS: FeaturePost[] = [
  {
    id: "profile-dataset",
    feature: "Dataset profiling with edf.profile()",
    api: "edf.profile()",
    brief:
      "edf.profile(...) describes dataset structure, columns, types and memory use for CSV, Excel, JSON or a pandas DataFrame. It reads; it does not change the data.",
    hook: "Know what is inside a file before you clean a single cell",
    caption:
      "A new file lands and the first question is always the same: what is actually in here?\n\nBefore: you open the CSV, scroll, and guess which columns are numbers, text or dates.\n\nAfter: one call to edf.profile(\"sales.csv\") describes the structure, the columns, their types and the memory use.\n\nThe benefit is simple. You choose cleaning rules from facts about the file, not from the first twenty rows you happened to look at.\n\nTry it: pip install eazydatafix, then read the quickstart at eazydatafix.com.",
    title: "Profile Before You Clean",
    subtitle: "Structure, columns and types in one call",
    before: ["sales.csv", "columns: ?", "types: ?"],
    after: ["rows and columns", "type per column", "memory use"],
    code: "profile = edf.profile(\"sales.csv\")",
    points: [
      { label: "Structure", outcome: "Rows, columns and memory use" },
      { label: "Types", outcome: "What each column holds today" },
      { label: "First step", outcome: "Pick rules from facts, not guesses" },
    ],
    tag: "DataProfiling",
  },
  {
    id: "assess-quality-score",
    feature: "Data-quality scoring with edf.assess()",
    api: "edf.assess()",
    brief:
      "edf.assess(...) measures data quality and returns validations and recommendations. The report covers completeness, uniqueness, validity, consistency, accuracy and timeliness with an overall score out of 100 and a grade. Scores are evidence, not a guarantee of business truth.",
    hook: "\"The data looks fine\" is not a data-quality measurement",
    caption:
      "\"Looks fine\" is how bad rows reach a dashboard.\n\nBefore: someone eyeballs the sheet and says it is usable.\n\nAfter: edf.assess(\"employees.csv\") returns a score out of 100 with a grade, split across completeness, uniqueness, validity, consistency, accuracy and timeliness, plus validations and recommendations.\n\nNow the conversation is about a specific weak dimension, such as validity, instead of a feeling. The score is evidence to review, not a promise that the business meaning is right.\n\nInstall with pip install eazydatafix and see the docs at eazydatafix.com.",
    title: "Score Your Data Quality",
    subtitle: "Six dimensions instead of a gut feeling",
    before: ["Is this file usable?", "\"Looks fine\""],
    after: ["Score out of 100", "Six dimensions", "Recommendations"],
    code: "report = edf.assess(\"employees.csv\")",
    points: [
      { label: "Measured", outcome: "Completeness, validity and more" },
      { label: "Specific", outcome: "See which dimension is weak" },
      { label: "Actionable", outcome: "Validations and recommendations" },
    ],
    tag: "DataQuality",
  },
  {
    id: "input-formats",
    feature: "One API for CSV, Excel, JSON and pandas DataFrames",
    api: "edf.assess()",
    brief:
      "EazyDataFix profiles, scores and cleans CSV, Excel, JSON or a pandas DataFrame. Parquet works with the optional extra: pip install \"eazydatafix[parquet]\".",
    hook: "CSV today, Excel tomorrow, JSON next week: one set of calls",
    caption:
      "Real projects never get data in one format.\n\nBefore: a separate loading and checking script for the CSV export, the Excel sheet from finance and the JSON from an API.\n\nAfter: the same EazyDataFix calls accept a CSV, Excel or JSON path, or a pandas DataFrame you already have in memory.\n\nYou learn one workflow and reuse it whatever arrives. Parquet is supported too with the optional extra: pip install \"eazydatafix[parquet]\".\n\nStart with pip install eazydatafix. Docs: eazydatafix.com.",
    title: "One API, Many File Types",
    subtitle: "CSV, Excel, JSON or a pandas DataFrame",
    before: ["orders.csv", "orders.xlsx", "orders.json"],
    after: ["Same edf calls", "Same reports", "DataFrames too"],
    code: "report = edf.assess(\"orders.xlsx\")",
    points: [
      { label: "Files", outcome: "CSV, Excel and JSON paths" },
      { label: "In memory", outcome: "Pass a pandas DataFrame directly" },
      { label: "Parquet", outcome: "Optional eazydatafix[parquet] extra" },
    ],
    tag: "Pandas",
  },
  {
    id: "dry-run-preview",
    feature: "Dry-run cleaning preview with FixConfig(dry_run=True)",
    api: "edf.fix()",
    brief:
      "edf.fix(path, edf.FixConfig(dry_run=True)) previews controlled cleaning without modifying the source dataset. The preview exposes preview.proposed_dataset and preview.change_log.",
    hook: "See every cleaning change before it touches your data",
    caption:
      "Cleaning in place is how a trusted file quietly becomes a different file.\n\nBefore: run the cleaning script, then hope nothing important changed.\n\nAfter: edf.fix(\"employees.csv\", edf.FixConfig(dry_run=True)) returns a preview. preview.proposed_dataset shows the result and preview.change_log lists what would change. The source is not modified.\n\nYou review first and apply second, so surprises show up in a preview instead of a report.\n\nTry the dry run: pip install eazydatafix. Guide at eazydatafix.com.",
    title: "Preview Before You Apply",
    subtitle: "A dry run that leaves the source untouched",
    before: ["Clean in place", "Hope nothing broke"],
    after: ["preview.proposed_dataset", "preview.change_log", "Source untouched"],
    code: "edf.fix(\"employees.csv\", edf.FixConfig(dry_run=True))",
    points: [
      { label: "Dry run", outcome: "Nothing is written or modified" },
      { label: "Proposed data", outcome: "Inspect the result first" },
      { label: "Change log", outcome: "See what would change and why" },
    ],
    tag: "DataCleaning",
  },
  {
    id: "column-names-whitespace",
    feature: "Column-name and whitespace normalization",
    api: "edf.fix()",
    brief:
      "Controlled cleaning can normalize column names and trim text whitespace, for example the heading 'Customer ID' becomes customer_id. Colliding headings are rejected with an explanatory error rather than merged.",
    hook: "A trailing space in a column name can break a whole join",
    caption:
      "\" Customer ID \" and \"Customer ID\" look identical on screen and behave like two different columns in code.\n\nBefore: headings with stray spaces and mixed case, and values such as \"  Hyderabad \" that never match \"Hyderabad\".\n\nAfter: controlled cleaning normalizes headings, so Customer ID becomes customer_id, and trims text whitespace. Headings that would collide are rejected with an explanation instead of being merged silently.\n\nJoins, filters and group-bys stop failing on characters nobody can see.\n\npip install eazydatafix and read more at eazydatafix.com.",
    title: "Tidy Names and Whitespace",
    subtitle: "Headings and text values you can match on",
    before: ["\" Customer ID \"", "\"  Hyderabad \""],
    after: ["customer_id", "\"Hyderabad\""],
    code: "preview = edf.fix(df, edf.FixConfig(dry_run=True))",
    points: [
      { label: "Headings", outcome: "Customer ID becomes customer_id" },
      { label: "Text", outcome: "Leading and trailing spaces trimmed" },
      { label: "Collisions", outcome: "Rejected with a clear explanation" },
    ],
    tag: "DataCleaning",
  },
  {
    id: "declared-missing-markers",
    feature: "Declared missing-value markers",
    api: "edf.fix()",
    brief:
      "Controlled cleaning detects the missing-value markers you configure (for example N/A, - or null) and treats them as missing. It works from the declared markers; it does not guess which text means missing.",
    hook: "\"N/A\", \"-\" and \"null\" are text until you say they are missing",
    caption:
      "A column full of \"N/A\" and \"-\" reports zero missing values, because to pandas those are just strings.\n\nBefore: the missing count says 0 and the average silently skips or breaks on placeholder text.\n\nAfter: you declare which markers mean missing in your cleaning configuration and EazyDataFix treats exactly those as missing. It works from your declared list and does not guess.\n\nMissing-value counts become honest, and every replacement is recorded in the change log.\n\nSee the cleaning guide at eazydatafix.com. Install: pip install eazydatafix.",
    title: "Declare What Missing Means",
    subtitle: "Placeholder text becomes real missing values",
    before: ["\"N/A\"", "\"-\"", "\"null\""],
    after: ["<missing>", "<missing>", "<missing>"],
    code: "preview = edf.fix(df, edf.FixConfig(dry_run=True))",
    points: [
      { label: "Declared", outcome: "You list the markers that count" },
      { label: "No guessing", outcome: "Other text is left as it is" },
      { label: "Recorded", outcome: "Replacements land in the change log" },
    ],
    tag: "MissingData",
  },
  {
    id: "duplicate-removal",
    feature: "Recorded duplicate removal",
    api: "edf.fix()",
    brief:
      "Controlled cleaning can remove configured duplicates and empty structures, and records what was removed. In recipes, exact duplicate removal is enabled by default and is visible in the finish stage.",
    hook: "Duplicate rows inflate totals. Remove them and keep the proof",
    caption:
      "The same order exported twice means revenue counted twice.\n\nBefore: A101 appears on two identical rows, and the total is quietly too high.\n\nAfter: EazyDataFix removes the configured duplicates and records the removal, so you can see how many rows went and why. In a recipe, exact duplicate removal is visible in the finish stage of the plan.\n\nThe benefit is not only a correct total. It is being able to answer \"why did the row count drop?\" with evidence.\n\nTry it with a dry run first: pip install eazydatafix. Docs at eazydatafix.com.",
    title: "Remove Duplicates, Keep Proof",
    subtitle: "Exact repeats go and the removal is recorded",
    before: ["A101, 500", "A101, 500", "A102, 750"],
    after: ["A101, 500", "A102, 750", "1 removal logged"],
    code: "edf.fix(\"orders.csv\", edf.FixConfig(dry_run=True))",
    points: [
      { label: "Configured", outcome: "You control duplicate handling" },
      { label: "Visible", outcome: "Removed rows are counted and logged" },
      { label: "Explainable", outcome: "Row-count changes have a reason" },
    ],
    tag: "DataCleaning",
  },
  {
    id: "change-log",
    feature: "Structured change log for every cleaning change",
    api: "change_log",
    brief:
      "The controlled transformation pipeline records every applied or proposed change. A dry-run preview exposes preview.change_log alongside preview.proposed_dataset.",
    hook: "\"What changed in this file?\" should never be a guess",
    caption:
      "A cleaned file with no record of what changed is hard to trust and harder to defend.\n\nBefore: a cleaned CSV and a vague memory of which fixes were applied.\n\nAfter: EazyDataFix records every applied or proposed change. Run a dry run and print preview.change_log to read the conversions, replacements and removals before anything is applied.\n\nWhen a reviewer asks why a value is different, you point to the log instead of re-reading your script.\n\nGet started: pip install eazydatafix. Details at eazydatafix.com.",
    title: "A Change Log You Can Read",
    subtitle: "Every proposed or applied change is recorded",
    before: ["cleaned.csv", "What changed?", "\"Not sure\""],
    after: ["Conversions listed", "Replacements listed", "Removals listed"],
    code: "print(preview.change_log)",
    points: [
      { label: "Complete", outcome: "Applied and proposed changes" },
      { label: "Reviewable", outcome: "Read it before you apply" },
      { label: "Defensible", outcome: "Answer questions with evidence" },
    ],
    tag: "DataGovernance",
  },
  {
    id: "deterministic-no-llm",
    feature: "Deterministic core that needs no LLM",
    api: "edf.analysis_ready()",
    brief:
      "EazyDataFix is deterministic by default. Core workflows (profiling, assessment, cleaning, recipes, readiness) do not require an LLM or an API key. Optional AI narratives exist as a separate extra and are not needed for cleaning.",
    hook: "Data cleaning should give the same answer every single run",
    caption:
      "If the same file can come out different on Tuesday than on Monday, nobody can sign off on it.\n\nBefore: a cleaning step whose result depends on something you cannot inspect.\n\nAfter: EazyDataFix core workflows are deterministic. The same input and the same rules produce the same output, and profiling, assessment, cleaning and recipes run without an LLM or an API key.\n\nThat makes results reproducible for audits, reruns and teammates.\n\nOne line to try: df = edf.analysis_ready(\"employees.csv\"). Install with pip install eazydatafix. Docs: eazydatafix.com.",
    title: "Deterministic by Default",
    subtitle: "Same input, same rules, same output",
    before: ["Same file, two runs", "Different results?"],
    after: ["Same input", "Same rules", "Same output"],
    code: "df = edf.analysis_ready(\"employees.csv\")",
    points: [
      { label: "No LLM", outcome: "Core workflows need no AI model" },
      { label: "No API key", outcome: "Runs locally with pandas" },
      { label: "Reproducible", outcome: "Reruns match for audits" },
    ],
    tag: "ReproducibleData",
  },
  {
    id: "pipeline-recipe-save",
    feature: "Saved PipelineRecipe as JSON or YAML",
    api: "edf.PipelineRecipe",
    brief:
      "A PipelineRecipe holds explicit column rules and can be saved with recipe.save(\"monthly_sales.json\"). JSON works in the base install; YAML needs pip install \"eazydatafix[yaml]\". Recipes are portable files.",
    hook: "Your cleaning rules deserve a file, not a forgotten notebook",
    caption:
      "The rules for cleaning the monthly sales file usually live in one person's notebook.\n\nBefore: the logic is scattered across cells, and nobody else can run it the same way.\n\nAfter: put the rules in an edf.PipelineRecipe and call recipe.save(\"monthly_sales.json\"). The recipe is a portable file you can review, version and share. YAML works too with pip install \"eazydatafix[yaml]\".\n\nThe cleaning becomes something the team owns instead of something one person remembers.\n\nRead the recipe guide at eazydatafix.com. Install: pip install eazydatafix.",
    title: "Save Rules as a Recipe",
    subtitle: "Cleaning logic in a JSON or YAML file",
    before: ["Rules in a notebook", "One person knows"],
    after: ["monthly_sales.json", "Reviewable", "Shareable"],
    code: "recipe.save(\"monthly_sales.json\")",
    points: [
      { label: "Portable", outcome: "A plain JSON or YAML file" },
      { label: "Versioned", outcome: "Track rule changes in Git" },
      { label: "Shared", outcome: "The team runs the same rules" },
    ],
    tag: "DataPipelines",
  },
  {
    id: "column-rule-types",
    feature: "Explicit ColumnRule types per column",
    api: "edf.ColumnRule",
    brief:
      "edf.ColumnRule(dtype=...) declares the type for one column: string, integer, number, boolean, datetime or category. Columns with an explicit rule are protected from automatic conversion.",
    hook: "Stop letting a tool guess your column types. Declare them",
    caption:
      "Type guessing works until the month a column arrives with one odd value.\n\nBefore: amount is read as a number this month and as text next month, and downstream code breaks.\n\nAfter: declare the rule once, for example \"amount\": edf.ColumnRule(dtype=\"number\"). Supported dtypes are string, integer, number, boolean, datetime and category, and a column with an explicit rule is protected from automatic conversion.\n\nThe type is a decision you made, written down, not an inference that can change.\n\npip install eazydatafix. Column rules are documented at eazydatafix.com.",
    title: "Declare Each Column's Type",
    subtitle: "Explicit rules instead of type guessing",
    before: ["amount: number?", "amount: text?", "Depends on the file"],
    after: ["amount: number", "Declared once", "Same every run"],
    code: "\"amount\": edf.ColumnRule(dtype=\"number\")",
    points: [
      { label: "Explicit", outcome: "One declared dtype per column" },
      { label: "Protected", outcome: "No automatic conversion on top" },
      { label: "Stable", outcome: "Types do not drift between files" },
    ],
    tag: "DataTypes",
  },
  {
    id: "replay-recipe",
    feature: "Replaying a saved recipe on a new file",
    api: "edf.Pipeline",
    brief:
      "A saved recipe can be loaded with edf.PipelineRecipe.load(\"monthly_sales.json\") and run through edf.Pipeline on a new file, so the same explicit rules are replayed. Changing the source requires a new preview.",
    hook: "Next month's file should get exactly this month's rules",
    caption:
      "Monthly files are the same job twelve times a year, and each rerun is a chance to do it slightly differently.\n\nBefore: you rebuild the cleaning steps from memory for the new file.\n\nAfter: load the saved recipe with edf.PipelineRecipe.load(\"monthly_sales.json\"), wrap it in edf.Pipeline, then preview and apply it to the new file. The same explicit rules are replayed.\n\nJanuary and February are prepared the same way, so their numbers can be compared.\n\nSee the replay walkthrough at eazydatafix.com. Install with pip install eazydatafix.",
    title: "Replay the Same Rules",
    subtitle: "One recipe for every new monthly file",
    before: ["sales_jan.csv", "sales_feb.csv", "Rebuilt by hand"],
    after: ["Load the recipe", "Preview, then apply", "Same rules replayed"],
    code: "edf.PipelineRecipe.load(\"monthly_sales.json\")",
    points: [
      { label: "Load", outcome: "Read the saved recipe file" },
      { label: "Replay", outcome: "Apply the same explicit rules" },
      { label: "Compare", outcome: "Months are prepared the same way" },
    ],
    tag: "DataPipelines",
  },
  {
    id: "preview-apply-integrity",
    feature: "Pipeline preview then apply with an integrity check",
    api: "pipeline.preview()",
    brief:
      "plan = pipeline.preview(\"sales.csv\") does not modify the source file; print(plan.result.report()) shows the plan. pipeline.apply(\"sales.csv\", plan) re-executes and compares against the reviewed output. Changing the source or recipe requires a new preview. Plans are in-memory objects.",
    hook: "Approve the plan first. Apply only what you reviewed",
    caption:
      "Reviewing one thing and running another is a classic way for bad data to ship.\n\nBefore: you check a sample, then run the full job and assume it matches.\n\nAfter: plan = pipeline.preview(\"sales.csv\") builds the plan without modifying the source, and plan.result.report() prints it. pipeline.apply(\"sales.csv\", plan) then re-executes and compares against what you reviewed. If the source or the recipe changed, you need a new preview.\n\nWhat gets applied is what was approved.\n\nRead the review flow at eazydatafix.com. pip install eazydatafix.",
    title: "Preview, Approve, Apply",
    subtitle: "Apply only the plan you actually reviewed",
    before: ["Check a sample", "Run the full job", "Assume it matches"],
    after: ["plan = preview(...)", "Read the report", "apply(..., plan)"],
    code: "result = pipeline.apply(\"sales.csv\", plan)",
    points: [
      { label: "Preview", outcome: "Source file is not modified" },
      { label: "Report", outcome: "Read the plan before approving" },
      { label: "Apply", outcome: "Compared against what you reviewed" },
    ],
    tag: "DataGovernance",
  },
  {
    id: "invalid-value-policy",
    feature: "Invalid-value policy: reject, preserve or quarantine",
    api: "on_error",
    brief:
      "ColumnRule on_error controls conversion failures. reject (default) preserves the column and fails the readiness/export gate. preserve keeps the entire column and reports a warning. quarantine excludes invalid rows and retains their original values separately with evidence. Nothing silently becomes zero.",
    hook: "One bad value in a number column: you decide what happens",
    caption:
      "A number column contains 40000, 1250 and \"abc\". Many tools quietly turn \"abc\" into a blank and move on.\n\nBefore: invalid values disappear and nobody knows they existed.\n\nAfter: set on_error on the column rule. reject, the default, keeps the column and fails the readiness gate. preserve keeps the column and reports a warning. quarantine sets the invalid rows aside and keeps their original values separately.\n\nNothing silently becomes zero, and the policy is a written choice.\n\nPolicies are explained at eazydatafix.com. Install: pip install eazydatafix.",
    title: "Choose the Bad-Value Policy",
    subtitle: "Reject, preserve or quarantine invalid values",
    before: ["40000", "1250", "\"abc\""],
    after: ["reject: gate fails", "preserve: warn, keep", "quarantine: set aside"],
    code: "edf.ColumnRule(dtype=\"integer\", on_error=\"quarantine\")",
    points: [
      { label: "reject", outcome: "Default: keep column, fail the gate" },
      { label: "preserve", outcome: "Keep the column and warn" },
      { label: "quarantine", outcome: "Set invalid rows aside with evidence" },
    ],
    tag: "DataValidation",
  },
  {
    id: "rupee-amounts",
    feature: "Rupee amount conversion with declared currency symbols",
    api: "currency_symbols",
    brief:
      "edf.ColumnRule(dtype=\"number\", currency_symbols=(\"₹\",)) strips the declared currency symbol and honors thousands separators, so \"₹40,000\" becomes 40000. number uses floating-point storage, not exact financial Decimal.",
    hook: "\"₹40,000\" is text to pandas. Turn it into a real number",
    caption:
      "An amount column full of \"₹40,000\" cannot be summed, because every value is a string.\n\nBefore: \"₹40,000\" and \"₹1,250\" sit in a text column and the total fails.\n\nAfter: declare the rule edf.ColumnRule(dtype=\"number\", currency_symbols=(\"₹\",)). The symbol is stripped, the thousands separator is honored and the values become 40000 and 1250.\n\nYou stated which symbol to remove, so nothing is guessed. Note that number is floating point, not exact financial Decimal storage.\n\nTry it on your sales file: pip install eazydatafix. Guide at eazydatafix.com.",
    title: "Clean ₹ Amounts Properly",
    subtitle: "Declared currency symbols become real numbers",
    before: ["\"₹40,000\"", "\"₹1,250\""],
    after: ["40000.0", "1250.0"],
    code: "edf.ColumnRule(dtype=\"number\", currency_symbols=(\"₹\",))",
    points: [
      { label: "Declared", outcome: "You name the currency symbol" },
      { label: "Separators", outcome: "Thousands separators are honored" },
      { label: "Usable", outcome: "The column can be summed" },
    ],
    tag: "IndianData",
  },
  {
    id: "number-separators",
    feature: "Configured decimal and thousands separators",
    api: "edf.ColumnRule",
    brief:
      "A number ColumnRule accepts declared decimal_separator and thousands_separator, e.g. decimal_separator=\",\", thousands_separator=\".\" with currency_symbols=(\"€\",). Separator removal follows the declared convention; it does not infer a locale.",
    hook: "Is 1.234,50 one thousand or one point two? Declare it",
    caption:
      "\"1.234,50\" means one thousand two hundred thirty-four and a half in much of Europe, and is unreadable to a default parser.\n\nBefore: the column stays text, or worse, is parsed with the wrong convention.\n\nAfter: declare the convention on the rule: decimal_separator=\",\" and thousands_separator=\".\". The value becomes 1234.5.\n\nEazyDataFix follows the separators you declare and does not infer a locale, so the same file is read the same way on every machine.\n\npip install eazydatafix. Number rules are documented at eazydatafix.com.",
    title: "Declare Number Separators",
    subtitle: "Decimal and thousands marks you specify",
    before: ["\"1.234,50\"", "Thousand or decimal?"],
    after: ["1234.5", "As declared"],
    code: "decimal_separator=\",\", thousands_separator=\".\"",
    points: [
      { label: "Declared", outcome: "You set both separators" },
      { label: "No locale guess", outcome: "Nothing inferred from the machine" },
      { label: "Consistent", outcome: "Same reading on every run" },
    ],
    tag: "DataCleaning",
  },
  {
    id: "day-first-dates",
    feature: "Day-first dates with an explicit date_format",
    api: "date_format",
    brief:
      "edf.ColumnRule(dtype=\"datetime\", date_format=\"%d/%m/%Y\") parses day-first dates using the format you declare. datetime rules require an explicit date_format (including ISO8601).",
    hook: "03/04/2026: the 3rd of April or the 4th of March?",
    caption:
      "A day-first date read as month-first is still a valid date, which is exactly why the error goes unnoticed.\n\nBefore: \"03/04/2026\" from an Indian sales export is read as 4 March.\n\nAfter: declare the format on the rule: edf.ColumnRule(dtype=\"datetime\", date_format=\"%d/%m/%Y\"). The value is parsed as 3 April 2026, because you said so.\n\nDatetime rules require an explicit format, so the day and month are never swapped by a guess.\n\nSee the Indian sales walkthrough at eazydatafix.com. pip install eazydatafix.",
    title: "Day-First Dates, Done Right",
    subtitle: "An explicit format, never a guess",
    before: ["\"03/04/2026\"", "March or April?"],
    after: ["2026-04-03", "3 April, as declared"],
    code: "edf.ColumnRule(dtype=\"datetime\", date_format=\"%d/%m/%Y\")",
    points: [
      { label: "Explicit", outcome: "You declare %d/%m/%Y" },
      { label: "No swap", outcome: "Day and month are not guessed" },
      { label: "Required", outcome: "Datetime rules need a format" },
    ],
    tag: "IndianData",
  },
  {
    id: "preserve-identifiers",
    feature: "Preserving identifiers and leading zeroes",
    api: "edf.ColumnRule",
    brief:
      "edf.ColumnRule(dtype=\"string\") keeps identifiers as text, preserving leading zeroes in available source tokens (\"001\" stays \"001\"). The pipeline preserves identifiers, phone numbers, emails and leading zeroes. Zeroes an upstream program already discarded cannot be recovered.",
    hook: "Customer 001 is not customer 1. Keep your leading zeroes",
    caption:
      "An ID is a label, not a quantity. Turning it into a number destroys it.\n\nBefore: \"001\" and \"0420\" are converted to 1 and 420, and the join to the customer table stops matching.\n\nAfter: declare \"customer_id\": edf.ColumnRule(dtype=\"string\"). The identifier stays text and \"001\" stays \"001\".\n\nOne honest limit: zeroes that another program already dropped before the file reached you cannot be recovered.\n\nKeep your keys intact: pip install eazydatafix. Docs at eazydatafix.com.",
    title: "Keep IDs and Leading Zeroes",
    subtitle: "Identifiers stay text, exactly as written",
    before: ["\"001\"", "\"0420\""],
    after: ["\"001\"", "\"0420\"", "Not 1 and 420"],
    code: "\"customer_id\": edf.ColumnRule(dtype=\"string\")",
    points: [
      { label: "Text", outcome: "IDs are labels, not quantities" },
      { label: "Zeroes", outcome: "001 stays 001" },
      { label: "Joins", outcome: "Keys still match other tables" },
    ],
    tag: "DataCleaning",
  },
  {
    id: "percentage-values",
    feature: "Percentage conversion with percentage=True",
    api: "edf.ColumnRule",
    brief:
      "On a number ColumnRule, percentage=True converts suffixed values such as \"25%\" to 0.25. Unsuffixed numeric values are already treated as fractions.",
    hook: "\"25%\" in a text column cannot be averaged. Convert it",
    caption:
      "A discount column that reads \"25%\" is text, so the average discount is an error message.\n\nBefore: \"25%\" and \"7.5%\" are strings.\n\nAfter: declare edf.ColumnRule(dtype=\"number\", percentage=True). Suffixed values are converted to fractions, so \"25%\" becomes 0.25.\n\nGood to know: values without the % suffix are already treated as fractions, so check which form your source uses in the preview before applying.\n\nPreview it yourself: pip install eazydatafix. Rules reference at eazydatafix.com.",
    title: "Turn 25% Into 0.25",
    subtitle: "Percent text becomes a usable fraction",
    before: ["\"25%\"", "\"7.5%\""],
    after: ["0.25", "0.075"],
    code: "edf.ColumnRule(dtype=\"number\", percentage=True)",
    points: [
      { label: "Declared", outcome: "Opt in with percentage=True" },
      { label: "Fractions", outcome: "25% is stored as 0.25" },
      { label: "Preview", outcome: "Check suffixed and plain values" },
    ],
    tag: "DataTypes",
  },
  {
    id: "analysis-ready-report",
    feature: "Analysis Ready data with a readiness report",
    api: "edf.analysis_ready_with_report()",
    brief:
      "edf.analysis_ready_with_report(...) returns the prepared dataset with before_score, after_score, is_ready, changes, warnings and validations. It composes assessment, controlled fixing, preparation and final validation.",
    hook: "\"It's clean now\" needs evidence. Get a readiness report",
    caption:
      "Handing over a prepared dataset usually comes with a sentence, not proof.\n\nBefore: \"I cleaned it, it should be fine.\"\n\nAfter: result = edf.analysis_ready_with_report(\"employees.csv\") returns the prepared data together with result.before_score, result.after_score, result.is_ready, result.changes, result.warnings and result.validations.\n\nThe person receiving the data can see what changed, what still needs attention and whether it passed validation.\n\nInstall with pip install eazydatafix and see the Analysis Ready guide at eazydatafix.com.",
    title: "Analysis Ready, With Proof",
    subtitle: "Scores, changes, warnings and validations",
    before: ["\"I cleaned it\"", "\"Should be fine\""],
    after: ["before / after score", "changes + warnings", "validations"],
    code: "edf.analysis_ready_with_report(\"employees.csv\")",
    points: [
      { label: "Scores", outcome: "Quality before and after" },
      { label: "Changes", outcome: "What was prepared and how" },
      { label: "Warnings", outcome: "What still needs your attention" },
    ],
    tag: "DataAnalysis",
  },
  {
    id: "ml-ready-split-first",
    feature: "Leakage-safe ML inputs with edf.ml_ready()",
    api: "edf.ml_ready()",
    brief:
      "edf.ml_ready(path, target=...) requires an explicit target, splits rows before fitting learned transformations, and returns X_train, X_test, y_train, y_test with a readiness score and issues. It never trains or evaluates a model. Likely leakage fields, identifiers and constants are reported and excluded by default.",
    hook: "Scaling before the split leaks test data into training",
    caption:
      "If you scale or impute on the full table and split afterwards, the training rows have already seen the test rows.\n\nBefore: fit the scaler on everything, then split.\n\nAfter: result = edf.ml_ready(\"customer_churn.csv\", target=\"churned\") requires the target up front, splits the rows first and fits learned transformations on the training rows only. You get X_train, X_test, y_train and y_test plus a readiness score and reported issues.\n\nIt prepares inputs. It does not train or evaluate a model; that part stays yours.\n\nRead the ML Ready guide at eazydatafix.com. pip install eazydatafix.",
    title: "Split First, Then Fit",
    subtitle: "Leakage-safe inputs for supervised ML",
    before: ["Scale all rows", "Then split", "Test data leaked"],
    after: ["Split first", "Fit on train only", "No model trained"],
    code: "edf.ml_ready(\"customer_churn.csv\", target=\"churned\")",
    points: [
      { label: "Target", outcome: "Required explicitly, never guessed" },
      { label: "Order", outcome: "Split before learned transforms" },
      { label: "Scope", outcome: "Prepares inputs; trains no model" },
    ],
    tag: "MachineLearning",
  },
  {
    id: "ml-ready-artifact",
    feature: "Reusable training-only preprocessing artifact",
    api: "result.artifact",
    brief:
      "edf.ml_ready returns result.artifact holding preprocessing parameters fitted only from X_train; result.artifact.to_json(\"churn_preprocessing.json\") saves it so the same parameters are reused for inference. It is a preprocessing artifact, not a trained model.",
    hook: "Inference must reuse training preprocessing, not refit it",
    caption:
      "A model trained with one scaling and served with another gives confident wrong answers.\n\nBefore: preprocessing is refitted on new data at prediction time, so the numbers no longer mean what the model learned.\n\nAfter: edf.ml_ready returns result.artifact, with parameters fitted only from the training rows. Save it with result.artifact.to_json(\"churn_preprocessing.json\") and reuse the same parameters for inference.\n\nThis is a preprocessing artifact, not a trained model. Training and evaluation remain in your own code.\n\npip install eazydatafix. Artifact reuse is covered at eazydatafix.com.",
    title: "Reuse the Fitted Artifact",
    subtitle: "Training-only parameters for inference",
    before: ["Refit on new data", "Different scaling", "Wrong inputs"],
    after: ["Fitted on train only", "Saved as JSON", "Reused at inference"],
    code: "result.artifact.to_json(\"churn_preprocessing.json\")",
    points: [
      { label: "Train only", outcome: "Parameters come from X_train" },
      { label: "Saved", outcome: "A JSON file you can version" },
      { label: "Not a model", outcome: "Preprocessing only, no training" },
    ],
    tag: "MachineLearning",
  },
  {
    id: "powerbi-keys-relationships",
    feature: "Power BI key and relationship validation",
    api: "edf.powerbi_ready()",
    brief:
      "edf.powerbi_ready(tables, config) validates field types, keys and relationship cardinality (for example sales to customers many_to_one) and reports issues with a readiness score. It prepares model inputs; it does not create .pbix files, visuals, measures or dashboards.",
    hook: "Find the broken relationship before Power BI finds it",
    caption:
      "A many-to-one relationship with duplicate keys on the \"one\" side produces totals that look plausible and are wrong.\n\nBefore: load sales and customers, build the relationship, then notice the numbers are off.\n\nAfter: edf.powerbi_ready(tables, config) validates field types, the declared keys and the relationship cardinality, such as sales to customers many_to_one, and lists the issues with a readiness score.\n\nIt prepares and validates the tables you load. It does not create a .pbix file, visuals, measures or dashboards.\n\nSee the Power BI Ready example at eazydatafix.com. pip install eazydatafix.",
    title: "Validate Keys Before Power BI",
    subtitle: "Field types, keys and relationship cardinality",
    before: ["sales.customer_id", "customers.customer_id", "many-to-one?"],
    after: ["Keys validated", "Cardinality checked", "Issues listed"],
    code: "result = edf.powerbi_ready(tables, config)",
    points: [
      { label: "Keys", outcome: "Declared keys are checked" },
      { label: "Relationships", outcome: "Cardinality is validated" },
      { label: "Scope", outcome: "Model inputs only, no .pbix file" },
    ],
    tag: "PowerBI",
  },
  {
    id: "powerbi-date-table-exports",
    feature: "Power BI date table and CSV/Excel exports",
    api: "edf.powerbi_ready()",
    brief:
      "With generate_date_table=True and declared date_columns, edf.powerbi_ready can generate a continuous date dimension. result.save(\"powerbi_output\", formats=(\"csv\", \"excel\")) exports the tables with a JSON readiness report. No .pbix, visuals, measures or dashboards are created.",
    hook: "Time intelligence needs a continuous date table. Generate one",
    caption:
      "Month-over-month comparisons need a date table with no gaps, and building one by hand is a chore.\n\nBefore: order dates with missing days, and no date dimension to relate them to.\n\nAfter: set generate_date_table=True and declare your date columns in edf.powerbi_ready. You get a continuous date dimension, and result.save(\"powerbi_output\", formats=(\"csv\", \"excel\")) exports the typed tables with a JSON readiness report.\n\nYou load the files into Power BI yourself. EazyDataFix does not create a .pbix file, measures or visuals.\n\npip install eazydatafix. Walkthrough at eazydatafix.com.",
    title: "A Date Table for Power BI",
    subtitle: "Continuous dates plus CSV and Excel exports",
    before: ["order_date", "Gaps between days", "No date dimension"],
    after: ["Continuous date table", "CSV and Excel files", "Readiness report"],
    code: "result.save(\"powerbi_output\", formats=(\"csv\", \"excel\"))",
    points: [
      { label: "Date table", outcome: "Optional continuous dimension" },
      { label: "Exports", outcome: "CSV, Excel and a JSON report" },
      { label: "Scope", outcome: "No .pbix, measures or visuals" },
    ],
    tag: "PowerBI",
  },
  {
    id: "indian-id-validity",
    feature: "GSTIN, PAN, Aadhaar and PIN code validity checks",
    api: "edf.assess()",
    brief:
      "Data-quality assessment includes validity checks for GSTIN, PAN, Aadhaar and Indian PIN codes. These are validity checks on the values in your data. They are NOT official identity verification and do not confirm that an ID exists or belongs to anyone.",
    hook: "Catch malformed GSTIN, PAN and PIN codes before they spread",
    caption:
      "A vendor master with a mistyped GSTIN or a five-digit PIN code causes rejected invoices weeks later.\n\nBefore: malformed identifiers sit unnoticed in the vendor file.\n\nAfter: the data-quality assessment in EazyDataFix includes validity checks for GSTIN, PAN, Aadhaar and Indian PIN codes, so invalid values show up in the validity results.\n\nImportant: these are validity checks on your data. They are not official identity verification and do not confirm that an ID exists or belongs to a person or business.\n\nRun report = edf.assess(\"vendors.csv\"). pip install eazydatafix. Docs: eazydatafix.com.",
    title: "Check Indian ID Validity",
    subtitle: "GSTIN, PAN, Aadhaar and PIN code checks",
    before: ["GSTIN", "PAN", "PIN code"],
    after: ["Validity checked", "Shown in the report", "Not ID verification"],
    code: "report = edf.assess(\"vendors.csv\")",
    points: [
      { label: "Covered", outcome: "GSTIN, PAN, Aadhaar and PIN codes" },
      { label: "Early", outcome: "Malformed values surface up front" },
      { label: "Limit", outcome: "Not official identity verification" },
    ],
    tag: "IndianData",
  },
  {
    id: "number-words-en",
    feature: "Opt-in English number words (v2.2)",
    api: "number_words=\"en\"",
    brief:
      "New in v2.2.0: number_words=\"en\" on an integer or number ColumnRule accepts English cardinal whole numbers, e.g. \"forty thousand\" becomes 40000 and \"twenty-one\" becomes 21. Disabled by default. It does NOT support lakh/crore, ordinals, decimal words, mixed forms such as \"40 thousand\", or fuzzy spelling correction. Unrecognised words follow on_error.",
    hook: "Someone typed \"forty thousand\" in the amount column. Now what?",
    caption:
      "Hand-entered sheets often mix digits with words, and one \"forty thousand\" turns a number column into text.\n\nBefore: 40000, 1250 and \"forty thousand\" in the same column.\n\nAfter: in v2.2, opt in with edf.ColumnRule(dtype=\"integer\", number_words=\"en\"). English whole-number words are parsed, so \"forty thousand\" becomes 40000.\n\nIt is off by default and deliberately narrow: no lakh or crore words, no \"40 thousand\" mixed forms and no spelling guesses. Anything unrecognised follows your on_error policy instead of becoming zero.\n\nUpgrade: pip install --upgrade eazydatafix. Details at eazydatafix.com.",
    title: "Number Words to Numbers",
    subtitle: "Opt-in English whole-number words in v2.2",
    before: ["\"forty thousand\"", "\"twenty-one\""],
    after: ["40000", "21"],
    code: "edf.ColumnRule(dtype=\"integer\", number_words=\"en\")",
    points: [
      { label: "Opt-in", outcome: "Disabled unless you enable it" },
      { label: "English", outcome: "Whole-number words only" },
      { label: "Limits", outcome: "No lakh/crore, no spelling guesses" },
    ],
    tag: "DataCleaning",
  },
  {
    id: "category-mapping",
    feature: "Explicit category_mapping for approved values",
    api: "category_mapping",
    brief:
      "category_mapping on a ColumnRule maps known values you approve, e.g. {\"HYD\": \"Hyderabad\", \"BLR\": \"Bengaluru\"} or an approved known typo. It is a caller-approved literal, case-sensitive mapping, NOT automatic typo guessing or fuzzy correction. Unmapped text follows the declared error policy.",
    hook: "HYD, Hyd and Hyderabad are three cities to a group-by",
    caption:
      "One city spelled three ways gives you three rows in every summary.\n\nBefore: \"HYD\" and \"BLR\" sit beside \"Hyderabad\" and \"Bengaluru\", and the totals are split.\n\nAfter: declare the approved values with category_mapping={\"HYD\": \"Hyderabad\", \"BLR\": \"Bengaluru\"} on the column rule. Exactly those values are replaced.\n\nThis is an explicit mapping you approve. EazyDataFix does not guess typos or fuzzy-match spellings, so nothing is merged that you did not sign off.\n\npip install eazydatafix. Mapping rules are documented at eazydatafix.com.",
    title: "Map Known Values Explicitly",
    subtitle: "Approved replacements, never typo guessing",
    before: ["\"HYD\"", "\"BLR\""],
    after: ["\"Hyderabad\"", "\"Bengaluru\""],
    code: "category_mapping={\"HYD\": \"Hyderabad\", \"BLR\": \"Bengaluru\"}",
    points: [
      { label: "Explicit", outcome: "You list each approved mapping" },
      { label: "No guessing", outcome: "No fuzzy or automatic typo fixes" },
      { label: "Clean groups", outcome: "One label per real category" },
    ],
    tag: "DataCleaning",
  },
  {
    id: "report-formats",
    feature: "Report formats and the optional reports extra",
    api: "eazydatafix[reports]",
    brief:
      "Reporting supports Console, HTML, Excel, CSV, JSON and Markdown in the base install. PDF reports and PNG charts need the optional extra: pip install \"eazydatafix[reports]\". The base install does not include matplotlib or reportlab.",
    hook: "Share data findings in the format your team actually opens",
    caption:
      "Findings that stay in a notebook do not reach the people who need them.\n\nBefore: screenshots of a console pasted into a chat.\n\nAfter: EazyDataFix reporting supports Console, HTML, Excel, CSV, JSON and Markdown in the base install, so the same findings can go to a browser, a spreadsheet or a pipeline.\n\nPDF reports and PNG charts are available with the optional extra: pip install \"eazydatafix[reports]\". The base install stays light and does not pull in plotting or PDF libraries.\n\nSee the reports guide at eazydatafix.com.",
    title: "Reports in Useful Formats",
    subtitle: "HTML, Excel, JSON, Markdown and more",
    before: ["Console screenshot", "Pasted in a chat"],
    after: ["HTML and Markdown", "Excel, CSV and JSON", "PDF with [reports]"],
    code: "pip install \"eazydatafix[reports]\"",
    points: [
      { label: "Base install", outcome: "Console, HTML, Excel, CSV, JSON, MD" },
      { label: "Optional", outcome: "PDF and PNG charts need [reports]" },
      { label: "Light", outcome: "No plotting libraries by default" },
    ],
    tag: "DataReporting",
  },
  {
    id: "quarantine-evidence",
    feature: "Quarantined rows exported with evidence",
    api: "rejected_rows",
    brief:
      "With on_error=\"quarantine\", invalid rows are excluded and their original source values are retained separately; the pipeline result exposes rejected_rows, and exports write quarantined source rows to separate CSV files. Failures report the column, invalid count and row positions.",
    hook: "Bad rows should be set aside with evidence, not deleted",
    caption:
      "Dropping invalid rows makes the output clean and the problem invisible.\n\nBefore: rows that fail conversion are deleted, and nobody can go back to the source team with examples.\n\nAfter: with on_error=\"quarantine\" on a column rule, invalid rows are excluded from the output and their original values are kept separately. The result exposes rejected_rows, and exports write the quarantined rows to their own CSV files.\n\nYou ship a usable table and still have the evidence to get the source fixed.\n\nRead about error policies at eazydatafix.com. pip install eazydatafix.",
    title: "Quarantine, Don't Delete",
    subtitle: "Invalid rows kept separately with evidence",
    before: ["Row fails conversion", "Row deleted", "No trace left"],
    after: ["Row set aside", "Original values kept", "Separate CSV export"],
    code: "print(plan.result.rejected_rows)",
    points: [
      { label: "Excluded", outcome: "Invalid rows leave the output" },
      { label: "Retained", outcome: "Original values are kept" },
      { label: "Exported", outcome: "Quarantined rows get their own CSV" },
    ],
    tag: "DataValidation",
  },
];

function dateOnlyUtc(value: string) {
  return Date.parse(`${value}T00:00:00.000Z`);
}

/**
 * Stable feature index for an India calendar date and slot. Consecutive slots
 * always get different features, and because the record count shares no factor
 * with the four daily slots each feature rotates through every time of day.
 */
export function featureIndexForSlot(date: string, slot: number) {
  const dayNumber = Math.floor(dateOnlyUtc(date) / 86_400_000);
  const cursor = dayNumber * FEATURE_SERIES_SLOTS_PER_DAY + slot;
  const total = FEATURE_POSTS.length;
  return ((cursor % total) + total) % total;
}

export function featureForSlot(date: string, slot: number) {
  const index = featureIndexForSlot(date, slot);
  return { index, feature: FEATURE_POSTS[index] as FeaturePost };
}

export function featureHashtags(feature: FeaturePost) {
  return [
    ...new Set(["EazyDataFix", "DataCleaning", "Python", "Pandas", "DataQuality", feature.tag]),
  ];
}

/** The curated, reviewed copy for a feature. Its poster is rendered from the same record. */
export function buildFallbackFeaturePost(feature: FeaturePost) {
  return {
    pillar: FEATURE_SERIES_PILLAR,
    hook: feature.hook,
    caption: feature.caption,
    hashtags: featureHashtags(feature),
    image_prompt:
      "A branded EazyDataFix feature poster on a clean pale canvas in navy, cobalt and cyan, comparing a messy input panel with a prepared output panel above three short benefit rows.",
    image_alt: `${feature.title}: an EazyDataFix feature poster comparing data before and after.`,
    poster_title: feature.title,
    poster_subtitle: feature.subtitle,
    poster_points: feature.points,
  };
}

/** Editorial direction sent to OpenAI for one feature. */
export function featureDirection(feature: FeaturePost) {
  return `Write about exactly ONE EazyDataFix feature: ${feature.feature}.
Verified facts and limits for this feature (stay strictly inside them): ${feature.brief}
Reference example — before: ${feature.before.join(" | ")} — after: ${feature.after.join(" | ")}
Reference code (use it unchanged if you show code): ${feature.code}
Open with a hook on the real data problem, show a short simple before/after example, state the practical benefit, and close with a clear call to action to try, install (pip install eazydatafix) or read the docs at eazydatafix.com. Do not switch to another feature and do not write a generic Python or pandas tutorial.`;
}
