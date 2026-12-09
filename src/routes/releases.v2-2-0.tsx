import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Hash, ShieldCheck } from "lucide-react";
import { CodeBlock } from "@/components/CodeBlock";
import {
  LATEST_PACKAGE_LABEL,
  LATEST_RELEASE_DATE,
  NUMBER_WORDS_EXAMPLE,
  PIP_INSTALL_COMMAND,
} from "@/content/package-release";

export const Route = createFileRoute("/releases/v2-2-0")({
  head: () => ({
    meta: [
      { title: `EazyDataFix ${LATEST_PACKAGE_LABEL} — English number words` },
      {
        name: "description",
        content:
          'EazyDataFix 2.2.0 adds opt-in English number-word conversion with ColumnRule(number_words="en"). 2.1.0 sharpened metadata and moved plotting and PDF reports to an optional extra.',
      },
      { property: "og:title", content: `EazyDataFix ${LATEST_PACKAGE_LABEL}` },
      {
        property: "og:description",
        content:
          "Opt in to English whole-number words. Digits, ₹ amounts and phrases such as forty thousand can become the same number.",
      },
    ],
    links: [{ rel: "canonical", href: "https://eazydatafix.com/releases/v2-2-0" }],
  }),
  component: ReleasePage,
});

function ReleasePage() {
  return (
    <div>
      <section className="border-b border-border bg-slate-950 text-white">
        <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-24">
          <div className="inline-flex rounded-full border border-cyan-300/25 bg-cyan-300/10 px-3 py-1.5 font-mono text-xs text-cyan-200">
            Latest stable release · {LATEST_RELEASE_DATE}
          </div>
          <h1 className="mt-6 max-w-4xl text-4xl font-semibold tracking-[-0.04em] sm:text-6xl">
            EazyDataFix {LATEST_PACKAGE_LABEL}
            <span className="mt-2 block text-cyan-300">English number words, still opt-in.</span>
          </h1>
          <p className="mt-6 max-w-3xl text-base leading-8 text-slate-300 sm:text-lg">
            <code className="text-cyan-100">ColumnRule(number_words=&quot;en&quot;)</code> lets a
            numeric recipe treat <code className="text-cyan-100">40000</code>,{" "}
            <code className="text-cyan-100">₹40,000</code> and{" "}
            <code className="text-cyan-100">forty thousand</code> as the same number. Typos still
            need an explicit <code className="text-cyan-100">category_mapping</code>. The release
            adds no new dependencies.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/docs/recipes"
              hash="number-words"
              className="inline-flex h-11 items-center gap-2 rounded-lg bg-cyan-300 px-5 text-sm font-semibold text-slate-950"
            >
              Read the recipe note <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href="https://pypi.org/project/eazydatafix/2.2.0/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center rounded-lg border border-white/15 bg-white/[0.04] px-5 text-sm font-medium text-white"
            >
              PyPI 2.2.0
            </a>
          </div>
        </div>
      </section>

      <section className="border-b border-border">
        <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6">
          <CodeBlock
            code={PIP_INSTALL_COMMAND}
            language="bash"
            filename="terminal"
            showActions={false}
          />
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <article className="rounded-2xl border border-border bg-card p-6">
              <Hash className="h-5 w-5 text-accent" />
              <h2 className="mt-4 text-lg font-semibold">Same number, three spellings</h2>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                Digits, a declared currency symbol and English cardinal words convert together.
                Parsing stays off until a column rule sets <code>number_words=&quot;en&quot;</code>.
              </p>
            </article>
            <article className="rounded-2xl border border-border bg-card p-6">
              <ShieldCheck className="h-5 w-5 text-accent" />
              <h2 className="mt-4 text-lg font-semibold">Typos stay explicit</h2>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                A misspelling such as <code>fourthy thousabd</code> converts only when you map it.
                Unmapped text follows the existing reject, preserve or quarantine policy.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="border-b border-border bg-muted/25">
        <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6">
          <h2 className="text-3xl font-semibold tracking-tight">A short runnable example</h2>
          <p className="mt-3 max-w-3xl text-base leading-7 text-muted-foreground">
            This is the synthetic preview from{" "}
            <a
              href="https://github.com/suneelprojects/eazydatafix/blob/main/examples/number_words_pipeline.py"
              className="text-accent hover:underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              examples/number_words_pipeline.py
            </a>
            . <code>40000</code>, <code>₹40,000</code>, <code>forty thousand</code> and the mapped
            typo become <code>40000</code>. <code>fourty thosand</code> is not mapped, so quarantine
            keeps that row out of the applied output. Preview does not modify the source.
          </p>
          <div className="mt-6">
            <CodeBlock
              code={NUMBER_WORDS_EXAMPLE}
              filename="number_words_pipeline.py"
              showLineNumbers
            />
          </div>
          <ul className="mt-6 max-w-3xl space-y-2 text-sm leading-6 text-muted-foreground">
            <li>
              Use it on an <code>integer</code> or <code>number</code> column rule.
            </li>
            <li>
              It composes with <code>currency_symbols</code> and existing failure policies.
            </li>
            <li>
              It does not parse lakh or crore, ordinals, decimals or mixed forms such as{" "}
              <code>40 thousand</code>, and it does not guess spellings.
            </li>
            <li>
              Saved recipes that include the field need 2.2.0 or later. Older recipes omit it.
            </li>
          </ul>
        </div>
      </section>

      <section className="border-b border-border">
        <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6">
          <h2 className="text-3xl font-semibold tracking-tight">Also in v2.1.0</h2>
          <p className="mt-3 max-w-3xl text-base leading-7 text-muted-foreground">
            Released 28 November 2026. The recipe API did not change. The README and PyPI metadata
            now emphasize pandas, CSV and Excel cleaning, Power BI exports, and Indian ₹ and
            day-first dates.
          </p>
          <ul className="mt-6 max-w-3xl space-y-2 text-sm leading-6 text-muted-foreground">
            <li>
              <code>pip install eazydatafix</code> no longer installs matplotlib or reportlab.
              Plotting and PDF reports use <code>pip install &quot;eazydatafix[reports]&quot;</code>
              .
            </li>
            <li>
              HTML, JSON, Markdown, CSV and Excel assessment reports still work with the base
              install. <code>AssessmentReport.to_pdf(...)</code> raises <code>ImportError</code>{" "}
              with the extra&apos;s install command when it is missing.
            </li>
            <li>
              <code>notebooks/quickstart.ipynb</code> and <code>examples/power_bi_ready/</code> ship
              with the package.
            </li>
          </ul>
          <p className="mt-6 text-sm">
            <Link to="/changelog" hash="v2-1-0" className="font-semibold text-accent">
              Full changelog
            </Link>
          </p>
        </div>
      </section>
    </div>
  );
}
