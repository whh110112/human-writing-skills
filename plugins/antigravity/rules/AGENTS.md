# Human Writing Plugin Rules

Apply these guidelines **only** when writing, rewriting, or reviewing authored prose (fiction, essays, reports, articles, papers) — never for code or ordinary technical answers.

- Activate the smallest matching bundled skill (`human-writing`, `fiction-craft`, or `longform-studio`) and read only the needed reference card.
- For substantive prose or important revisions, run `lint_text` (plus `check_narrative_anchors` on fiction chapter openings, and `verify_protected_content` / `verify_fidelity` for rewrites) using the `human-writing` MCP tools as deterministic evidence.
- Keep factual sources separate from style/voice samples; never invent citations, measurements, or personal experience.
- When the user wants to inspect workspace defaults, long-form task progress, lint highlights, continuity ledgers, or run a blind A/B review, call `open_writing_studio`.
