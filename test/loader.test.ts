import { describe, expect, it } from "vitest";

import { getIndex, listManifests, loadVector, loadVectors, pathFor } from "../src/loader.js";
import { MANIFESTS } from "../src/manifest.js";

describe("manifest catalogue", () => {
  it("exposes 4 valid + 4 dirty + 2 shape vectors", () => {
    expect(MANIFESTS.filter((m) => m.category === "valid")).toHaveLength(4);
    expect(MANIFESTS.filter((m) => m.category === "dirty")).toHaveLength(4);
    expect(MANIFESTS.filter((m) => m.category === "shape")).toHaveLength(2);
  });

  it("every dirty vector lists at least one expectedFindings entry", () => {
    for (const m of MANIFESTS.filter((x) => x.category === "dirty")) {
      expect(m.expectedFindings ?? []).not.toHaveLength(0);
    }
  });

  it("getIndex returns version + every manifest", () => {
    const idx = getIndex();
    expect(idx.version).toMatch(/^\d+\.\d+\.\d+$/);
    expect(idx.vectors).toHaveLength(MANIFESTS.length);
  });

  it("pathFor maps id + category to vectors/<category>/<id>.json", () => {
    const m = MANIFESTS.find((x) => x.id === "supervised-research-assistant");
    expect(m).toBeDefined();
    expect(pathFor(m!)).toMatch(/vectors[\\/]valid[\\/]supervised-research-assistant\.json$/);
  });
});

describe("listManifests filters", () => {
  it("filters by category", () => {
    expect(listManifests({ category: "valid" }).every((m) => m.category === "valid")).toBe(true);
  });

  it("filters by expected finding code", () => {
    const r = listManifests({ expects: "autonomous-without-incident-response-uri" });
    expect(r).toHaveLength(1);
    expect(r[0].id).toBe("autonomous-without-iru");
  });

  it("returns the full set when no filter is supplied", () => {
    expect(listManifests()).toHaveLength(MANIFESTS.length);
  });
});

describe("loadVector / loadVectors", () => {
  it("loadVector returns manifest + payload conforming to spec required fields", () => {
    const v = loadVector<{ agent_card_version: string; agent: { id: string }; capabilities: { autonomy_level: string } }>("supervised-research-assistant");
    expect(v.payload.agent_card_version).toBe("0.1");
    expect(v.payload.agent.id).toBe("research-assistant");
    expect(v.payload.capabilities.autonomy_level).toBe("supervised");
  });

  it("loadVector throws on unknown id", () => {
    expect(() => loadVector("does-not-exist")).toThrow(/unknown vector id/);
  });

  it("loadVectors returns every manifest with payload", () => {
    const all = loadVectors();
    expect(all).toHaveLength(MANIFESTS.length);
    for (const v of all) expect(v.payload).toBeDefined();
  });

  it("loadVectors honors filter", () => {
    expect(loadVectors({ category: "dirty" })).toHaveLength(4);
  });
});

describe("vector payload sanity", () => {
  it("dirty/autonomous-without-iru has autonomous + empty safety_posture", () => {
    const v = loadVector<{ capabilities: { autonomy_level: string }; safety_posture: Record<string, unknown> }>("autonomous-without-iru");
    expect(v.payload.capabilities.autonomy_level).toBe("autonomous");
    expect(v.payload.safety_posture.incident_response_uri).toBeUndefined();
  });

  it("dirty/malformed-agent-id has a non-conforming id", () => {
    const v = loadVector<{ agent: { id: string } }>("malformed-agent-id");
    expect(v.payload.agent.id).not.toMatch(/^[a-z0-9][a-z0-9-]*[a-z0-9]$/);
  });

  it("dirty/malformed-autonomy-level uses a non-enum value", () => {
    const v = loadVector<{ capabilities: { autonomy_level: string } }>("malformed-autonomy-level");
    expect(["assistive", "supervised", "autonomous"]).not.toContain(v.payload.capabilities.autonomy_level);
  });

  it("dirty/tool-without-side-effects has a tool with no side_effects field", () => {
    const v = loadVector<{ capabilities: { tools: Array<Record<string, unknown>> } }>("tool-without-side-effects");
    expect(v.payload.capabilities.tools[0].side_effects).toBeUndefined();
  });

  it("shape/with-all-optional populates prompts_used + multiple refusal categories + mcp_tool_card_uri", () => {
    const v = loadVector<{ capabilities: { prompts_used?: unknown[]; tools: Array<Record<string, unknown>> }; refusal_taxonomy?: unknown[] }>("with-all-optional");
    expect((v.payload.capabilities.prompts_used ?? []).length).toBeGreaterThan(0);
    expect((v.payload.refusal_taxonomy ?? []).length).toBeGreaterThan(1);
    expect(v.payload.capabilities.tools[0].mcp_tool_card_uri).toBeDefined();
  });

  it("shape/no-tools-no-evals has empty tools[] and no evaluations", () => {
    const v = loadVector<{ capabilities: { tools: unknown[] }; evaluations?: unknown }>("no-tools-no-evals");
    expect(v.payload.capabilities.tools).toEqual([]);
    expect(v.payload.evaluations).toBeUndefined();
  });
});
