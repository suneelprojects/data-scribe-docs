/**
 * Displayed latest EazyDataFix release.
 * Bump this when PyPI publishes a new stable version, then add the previous
 * release to `versions` in docs-nav.ts and to changelog.ts.
 * Package analytics still reads the live PyPI version separately.
 */
export const LATEST_PACKAGE_VERSION = "2.2.0";
export const LATEST_PACKAGE_LABEL = `v${LATEST_PACKAGE_VERSION}`;
export const LATEST_RELEASE_DATE = "1 December 2026";
export const LATEST_RELEASE_PATH = "/releases/v2-2-0";
export const PIP_INSTALL_COMMAND = "pip install eazydatafix";

/** Runnable demo aligned with examples/number_words_pipeline.py in the package repo. */
export const NUMBER_WORDS_EXAMPLE = `import pandas as pd

import eazydatafix as edf

source = pd.DataFrame(
    {
        "record_id": ["A", "B", "C", "D", "E"],
        "amount": [40000, "₹40,000", "forty thousand", "fourthy thousabd", "fourty thosand"],
    }
)
recipe = edf.PipelineRecipe(
    name="reviewed_number_words",
    detailed_audit=True,
    columns={
        "amount": edf.ColumnRule(
            dtype="integer",
            number_words="en",
            currency_symbols=("₹",),
            category_mapping={"fourthy thousabd": "forty thousand"},
            on_error="quarantine",
        )
    },
)
pipeline = edf.Pipeline(recipe)
plan = pipeline.preview(source)
print(plan.result.dataset.to_string(index=False))
print(plan.result.rejected_rows["data"].to_string(index=False))
result = pipeline.apply(source, plan)
print(result.dataset.to_string(index=False))
`;
