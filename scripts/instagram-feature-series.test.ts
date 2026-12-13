// Checks for the automated EazyDataFix Instagram feature series.
// Run with: bun test scripts/instagram-feature-series.test.ts
//
// Supabase, OpenAI and Meta are replaced by in-memory fakes: nothing is
// generated, stored or published by running these checks.
import { beforeEach, describe, expect, mock, test } from "bun:test";
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import {
  FEATURE_POSTS,
  FEATURE_SERIES_PILLAR,
  FEATURE_SERIES_PROMPT_VERSION,
  featureDirection,
  featureForSlot,
} from "../src/lib/instagram-feature-series";

const root = join(import.meta.dir, "..");
const posterDir = join(root, "src/assets/instagram-fallback");
const posterFiles = readdirSync(posterDir).sort();

// Vite inlines the posters as data URLs; do the same for bun.
for (const file of posterFiles) {
  const dataUrl = `data:image/jpeg;base64,${readFileSync(join(posterDir, file)).toString("base64")}`;
  mock.module(`@/assets/instagram-fallback/${file}?inline`, () => ({ default: dataUrl }));
}

type Row = Record<string, unknown>;
const db = {
  tables: {} as Record<string, Row[]>,
  uploads: [] as Array<{ path: string; bytes: Uint8Array }>,
};
const openai = { copy: "down" as "down" | "ok", image: "down" as "down" | "ok", calls: [] as Array<{ url: string; body: string }> };

function table(name: string) {
  return (db.tables[name] ??= []);
}

function from(name: string) {
  let op: "select" | "insert" | "update" = "select";
  let payload: Row = {};
  const filters: Array<[string, unknown]> = [];
  const run = () => {
    const rows = table(name);
    if (op === "insert") {
      const row = { id: crypto.randomUUID(), status: name === "instagram_generation_runs" ? "running" : undefined, ...payload };
      rows.push(row);
      return [row];
    }
    const matched = rows.filter((row) => filters.every(([column, value]) => row[column] === value));
    if (op === "update") matched.forEach((row) => Object.assign(row, payload));
    return matched;
  };
  const one = async () => ({ data: run()[0] ?? null, error: null });
  const query = {
    select: () => query,
    insert: (value: Row) => ((op = "insert"), (payload = value), query),
    update: (value: Row) => ((op = "update"), (payload = value), query),
    eq: (column: string, value: unknown) => (filters.push([column, value]), query),
    neq: () => query,
    not: () => query,
    order: () => query,
    limit: () => query,
    single: one,
    maybeSingle: one,
    then: (resolve: (value: { data: Row[]; error: null }) => unknown) =>
      Promise.resolve({ data: run(), error: null }).then(resolve),
  };
  return query;
}

mock.module("@/integrations/supabase/client.server", () => ({
  supabaseAdmin: {
    from,
    storage: {
      from: () => ({
        upload: async (path: string, bytes: Uint8Array) => (db.uploads.push({ path, bytes }), { error: null }),
        createSignedUrl: async (path: string) => ({ data: { signedUrl: `https://signed.test/${path}` }, error: null }),
      }),
    },
  },
}));

const AI_HOOK = "A hook written by the model for this exact feature post";
const aiImage = Buffer.from("ai-generated-image");
globalThis.fetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
  const url = String(input);
  openai.calls.push({ url, body: String(init?.body ?? "") });
  const json = (status: number, body: unknown) => new Response(JSON.stringify(body), { status });
  if (url.endsWith("/v1/responses")) {
    if (openai.copy === "down") return json(500, { error: { message: "copy unavailable" } });
    const post = {
      pillar: FEATURE_SERIES_PILLAR,
      hook: AI_HOOK,
      caption: `${"A model caption about one EazyDataFix feature. ".repeat(6)}Try it at eazydatafix.com.`,
      hashtags: ["EazyDataFix", "DataCleaning", "Python", "Pandas"],
      image_prompt: "A clean before and after data concept on a pale canvas in navy and cyan.",
      image_alt: "An EazyDataFix feature poster comparing data before and after.",
      poster_title: "Model Poster Title",
      poster_subtitle: "Model poster subtitle here",
      poster_points: [1, 2, 3].map((n) => ({ label: `Point ${n}`, outcome: `Outcome ${n}` })),
    };
    return json(200, { output: [{ content: [{ type: "output_text", text: JSON.stringify(post) }] }] });
  }
  if (url.endsWith("/v1/images/generations")) {
    if (openai.image === "down") return json(500, { error: { message: "image unavailable" } });
    return json(200, { data: [{ b64_json: aiImage.toString("base64") }] });
  }
  throw new Error(`Unexpected network call in checks: ${url}`);
}) as typeof fetch;
process.env["OPENAI_API_KEY"] = "test-key";

const server = await import("../src/lib/instagram-studio.server");
const posters = await import("../src/lib/instagram-fallback-posters");
const serverSource = readFileSync(join(root, "src/lib/instagram-studio.server.ts"), "utf8");
const SLOTS = server.INSTAGRAM_DAILY_SLOTS;
const actorEmail = "checks@eazydatafix.com";
const posts = () => table("instagram_posts");
const sameBytes = (a: Uint8Array, b: Uint8Array) => Buffer.from(a).equals(Buffer.from(b));

beforeEach(() => {
  db.tables = {};
  db.uploads = [];
  openai.calls = [];
  openai.copy = "down";
  openai.image = "down";
});

describe("feature records", () => {
  test("at least 24 distinct, well-formed feature records", () => {
    expect(FEATURE_POSTS.length).toBeGreaterThanOrEqual(24);
    for (const key of ["id", "hook", "title", "caption", "feature"] as const) {
      expect(new Set(FEATURE_POSTS.map((post) => post[key])).size).toBe(FEATURE_POSTS.length);
    }
    for (const post of FEATURE_POSTS) {
      expect(post.hook.length).toBeGreaterThanOrEqual(35);
      expect(post.hook.length).toBeLessThanOrEqual(90);
      expect(post.caption.length).toBeGreaterThanOrEqual(300);
      expect(post.caption.length).toBeLessThanOrEqual(1100);
      expect(post.caption).toContain("eazydatafix.com");
      expect(post.caption).toMatch(/Before:[\s\S]+After:/);
      expect(post.points.length).toBe(3);
      expect(post.code.length).toBeLessThanOrEqual(58);
      for (const line of [...post.before, ...post.after]) expect(line.length).toBeLessThanOrEqual(24);
      expect(post.before.length).toBeLessThanOrEqual(3);
      expect(post.after.length).toBeLessThanOrEqual(3);
    }
  });

  test("no invented savings, testimonials, pricing or unsupported claims", () => {
    for (const post of FEATURE_POSTS) {
      const text = `${post.hook} ${post.caption} ${post.title} ${post.subtitle} ${JSON.stringify(post.points)}`;
      expect(text).not.toMatch(/\d+\s*(x|times|%)\s+(faster|better|quicker)|saves? \d+|hours? saved/i);
      expect(text).not.toMatch(/testimonial|customers? (say|love)|trusted by|pricing|paid plan|premium plan|free trial/i);
      expect(text).not.toMatch(/(?<!not |never )creates? (a )?(dashboard|\.pbix)|trains? (a|your|the) model for you|automatically (fix|correct|guess)e?s? typos/i);
      expect(text).not.toMatch(/verif(y|ies) (your |an? )?(identity|aadhaar|pan|gstin)/i);
    }
  });
});

describe("slot selection", () => {
  test("every slot of every day uses a feature plan, four distinct features a day", () => {
    const used = new Set<string>();
    for (let day = 0; day < 90; day += 1) {
      const date = new Date(Date.UTC(2026, 11, 13 + day)).toISOString().slice(0, 10);
      const ids = SLOTS.map((_, slot) => {
        const { index, feature } = featureForSlot(date, slot);
        expect(feature).toBe(FEATURE_POSTS[index]!);
        expect(featureDirection(feature)).toContain(feature.feature);
        expect(featureDirection(feature)).toContain("eazydatafix.com");
        return feature.id;
      });
      expect(new Set(ids).size).toBe(SLOTS.length);
      ids.forEach((id) => used.add(id));
    }
    expect(used.size).toBe(FEATURE_POSTS.length);
  });

  test("a feature is not repeated within a week and selection is stable", () => {
    const week: string[] = [];
    for (let day = 0; day < 7; day += 1) {
      const date = `2026-12-${13 + day}`;
      SLOTS.forEach((_, slot) => week.push(featureForSlot(date, slot).feature.id));
    }
    expect(new Set(week).size).toBe(week.length);
    expect(featureForSlot("2026-12-13", 2).index).toBe(featureForSlot("2026-12-13", 2).index);
  });
});

describe("fallback posters", () => {
  test("posters are regenerated from the same records, in the same order", () => {
    expect([...posters.FALLBACK_POSTER_FEATURE_IDS]).toEqual(FEATURE_POSTS.map((post) => post.id));
    expect(posterFiles).toEqual(FEATURE_POSTS.map((_, index) => `${String(index).padStart(2, "0")}.jpg`));
    const seen = new Set<string>();
    FEATURE_POSTS.forEach((_, index) => {
      const bytes = posters.fallbackPosterBytes(index);
      expect([bytes[0], bytes[1]]).toEqual([0xff, 0xd8]);
      seen.add(Bun.hash(bytes).toString());
    });
    expect(seen.size).toBe(FEATURE_POSTS.length);
    expect(() => posters.fallbackPosterBytes(FEATURE_POSTS.length)).toThrow();
  });

  test("the poster generator renders feature branding, not the Python series", () => {
    const generator = readFileSync(join(root, "scripts/generate-instagram-fallback-posters.mjs"), "utf8");
    expect(generator).toContain("EAZYDATAFIX FEATURE");
    expect(generator).toContain("instagram-feature-series.ts");
    expect(generator).not.toMatch(/PYTHON|FALLBACK_LESSONS/);
  });
});

describe("automated prompts", () => {
  test("no generic Python learning topics survive in the server", () => {
    expect(serverSource).not.toMatch(
      /Daily Python Learning|python-daily|LearnPython|PythonTips|FALLBACK_LESSONS|DAILY_EDUCATION|dailyEducation|Python learners|comprehensions|Matplotlib/,
    );
    expect(serverSource).not.toMatch(/not a promotional post|must not feel like a continuous advertisement|never add a sales pitch/);
    expect(serverSource).toContain("Never write generic Python or pandas tutorials, motivational quotes, memes");
    expect(FEATURE_SERIES_PROMPT_VERSION).toBe("instagram-feature-series-v1");
  });

  test("the OpenAI brief and poster for a slot name that slot's feature", async () => {
    openai.copy = "ok";
    openai.image = "ok";
    const { feature } = featureForSlot("2026-12-13", 1);
    const result = await server.generateInstagramDraft({ actorEmail, runType: "slot_1230", runDate: "2026-12-13" });
    const [copyCall, imageCall] = openai.calls;
    expect(copyCall!.body).toContain(feature.feature);
    expect(copyCall!.body).toContain(JSON.stringify(feature.code).slice(1, -1));
    expect(imageCall!.body).toContain("EAZYDATAFIX FEATURE");
    expect(result.promptVersion).toBe(FEATURE_SERIES_PROMPT_VERSION);
    expect(posts()[0]!["hook"]).toBe(AI_HOOK);
    expect(posts()[0]!["pillar"]).toBe("EazyDataFix Feature");
    expect(sameBytes(db.uploads[0]!.bytes, aiImage)).toBe(true);
  });
});

describe("fallback caption and image share one selection", () => {
  test("OpenAI fully down: every record yields its own caption and its own poster", async () => {
    for (let cursor = 0; cursor < FEATURE_POSTS.length; cursor += 1) {
      const date = new Date(Date.UTC(2026, 11, 13 + Math.floor(cursor / 4))).toISOString().slice(0, 10);
      const slot = cursor % 4;
      const { index, feature } = featureForSlot(date, slot);
      await server.generateInstagramDraft({ actorEmail, runType: SLOTS[slot]!.key, runDate: date });
      const post = posts().at(-1)!;
      expect(post["hook"]).toBe(feature.hook);
      expect(post["caption"]).toBe(feature.caption);
      expect(post["quality_score"]).toBe(100);
      expect(sameBytes(db.uploads.at(-1)!.bytes, posters.fallbackPosterBytes(index))).toBe(true);
    }
    expect(new Set(posts().map((post) => post["hook"])).size).toBe(FEATURE_POSTS.length);
  });

  test("copy succeeds but image fails: caption switches to the poster's own record", async () => {
    openai.copy = "ok";
    for (const [slot, { key }] of SLOTS.entries()) {
      const { index, feature } = featureForSlot("2026-12-14", slot);
      await server.generateInstagramDraft({ actorEmail, runType: key, runDate: "2026-12-14" });
      const post = posts().at(-1)!;
      expect(post["hook"]).toBe(feature.hook);
      expect(post["caption"]).toBe(feature.caption);
      expect(post["image_alt"]).toContain(feature.title);
      expect(post["model"]).toBe("built-in-features-v1");
      expect(sameBytes(db.uploads.at(-1)!.bytes, posters.fallbackPosterBytes(index))).toBe(true);
    }
  });
});

describe("slot and date idempotency", () => {
  test("a retried slot never generates a second post", async () => {
    const first = await server.generateInstagramDraft({ actorEmail, runType: "slot_1800", runDate: "2026-12-13" });
    const callsAfterFirst = openai.calls.length;
    const retry = await server.generateInstagramDraft({ actorEmail, runType: "slot_1800", runDate: "2026-12-13" });
    expect(first.skipped).toBe(false);
    expect(retry.skipped).toBe(true);
    expect(retry.postIds).toEqual(first.postIds);
    expect(posts().length).toBe(1);
    expect(table("instagram_generation_runs").length).toBe(1);
    expect(db.uploads.length).toBe(1);
    expect(openai.calls.length).toBe(callsAfterFirst);
  });

  test("the four daily slots stay 07:00, 12:30, 18:00 and 23:00 IST", () => {
    expect(SLOTS.map((slot) => slot.label)).toEqual(["07:00", "12:30", "18:00", "23:00"]);
    expect(SLOTS.map((slot) => slot.minutes)).toEqual([420, 750, 1080, 1380]);
  });
});
