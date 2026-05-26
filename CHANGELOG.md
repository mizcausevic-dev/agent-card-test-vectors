# Changelog

## v0.1.0 — 2026-05-27

- Initial release: curated conformance corpus for agent-cards-spec v0.1.
- 10 vectors across 3 categories — 4 valid (supervised-research-assistant, assistive-triage, autonomous-with-iru, minimal-required), 4 dirty (autonomous-without-iru, malformed-agent-id, malformed-autonomy-level, tool-without-side-effects), 2 shape (with-all-optional, no-tools-no-evals).
- Library API: `getIndex()`, `listManifests(filter?)`, `loadVector(id)`, `loadVectors(filter?)`, `pathFor(manifest)`. Filter by `category` and/or `expects` (FindingCode).
- Final piece of the test-vectors corpus pattern across all 4 Kinetic Gain Suite specs (otel-genai, prompt-provenance, evidence-bundle, agent-cards).
- Node 20/22 CI (lint, typecheck, coverage, build, demo, `npm audit`), AGPL-3.0-or-later, Dependabot.
