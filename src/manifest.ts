import type { VectorIndex, VectorManifest } from "./types.js";

export const MANIFESTS: VectorManifest[] = [
  // ─── valid ────────────────────────────────────────────────────────────────
  {
    id: "supervised-research-assistant",
    category: "valid",
    description: "Supervised agent over uploaded PDFs — two read tools, session memory, one passing evaluation, IRU set."
  },
  {
    id: "assistive-triage",
    category: "valid",
    description: "Assistive triage agent with a single mutating tool and none memory persistence."
  },
  {
    id: "autonomous-with-iru",
    category: "valid",
    description: "Autonomous agent with persistent memory and the required incident_response_uri populated."
  },
  {
    id: "minimal-required",
    category: "valid",
    description: "Floor: only the spec's required fields. No tools, no evaluations, no homepage."
  },

  // ─── dirty ────────────────────────────────────────────────────────────────
  {
    id: "autonomous-without-iru",
    category: "dirty",
    description: "autonomy_level=autonomous but safety_posture.incident_response_uri is absent (the spec's allOf clause requires it).",
    expectedFindings: ["autonomous-without-incident-response-uri"]
  },
  {
    id: "malformed-agent-id",
    category: "dirty",
    description: "agent.id contains spaces and special chars (must match ^[a-z0-9][a-z0-9-]*[a-z0-9]$).",
    expectedFindings: ["malformed-agent-id"]
  },
  {
    id: "malformed-autonomy-level",
    category: "dirty",
    description: "autonomy_level is not one of the spec's enum values.",
    expectedFindings: ["malformed-autonomy-level"]
  },
  {
    id: "tool-without-side-effects",
    category: "dirty",
    description: "A ToolUse entry is missing the required side_effects field.",
    expectedFindings: ["tool-without-side-effects"]
  },

  // ─── shape ────────────────────────────────────────────────────────────────
  {
    id: "with-all-optional",
    category: "shape",
    description: "Every optional block populated — multiple models, prompts_used, tool with mcp_tool_card_uri, two refusal categories with example_prompts, deployment.region, safety_posture.sla_minutes."
  },
  {
    id: "no-tools-no-evals",
    category: "shape",
    description: "Pure-text reasoning agent — empty tools[], no evaluations. Stress-tests consumers that assume both."
  }
];

export const INDEX: VectorIndex = {
  version: "0.1.0",
  generatedAt: "2026-05-27T00:00:00Z",
  vectors: MANIFESTS
};
