// Conformance test vectors for agent-cards-spec v0.1 consumers.

export type VectorCategory = "valid" | "dirty" | "shape";

export type FindingCode =
  | "missing-agent-card-version"
  | "wrong-agent-card-version"
  | "missing-agent"
  | "malformed-agent-id"
  | "missing-agent-version"
  | "malformed-agent-version"
  | "missing-capabilities"
  | "missing-primary-purpose"
  | "missing-models-used"
  | "malformed-autonomy-level"
  | "malformed-memory-persistence"
  | "missing-refusal-taxonomy"
  | "missing-deployment"
  | "missing-safety-posture"
  | "autonomous-without-incident-response-uri"
  | "tool-without-side-effects";

export interface VectorManifest {
  id: string;
  category: VectorCategory;
  description: string;
  notes?: string;
  expectedFindings?: FindingCode[];
}

export interface LoadedVector<T = unknown> {
  manifest: VectorManifest;
  payload: T;
}

export interface VectorIndex {
  version: string;
  generatedAt: string;
  vectors: VectorManifest[];
}
