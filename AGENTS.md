<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

## Instagram feature series

- `src/lib/instagram-feature-series.ts` is the single source for automated Instagram content: the OpenAI brief, fallback caption and fallback poster for a slot all come from one record. Why: caption and image must never describe different features.
- Never hand-edit `src/assets/instagram-fallback/` or `src/lib/instagram-fallback-posters.ts`; after changing a record run `node scripts/generate-instagram-fallback-posters.mjs`, then `bun test ./scripts/instagram-feature-series.test.ts`. Why: posters and lookup are generated from the records.
- Keep `instagram-feature-series.ts` free of server-only imports. Why: the poster generator and checks load it directly.
