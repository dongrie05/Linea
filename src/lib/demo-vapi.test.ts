import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { classifyVapiFailure } from "./demo-vapi.ts";

describe("classifyVapiFailure", () => {
  it("classifies restricted public key override rejections before generic 403", () => {
    assert.deepEqual(
      classifyVapiFailure(
        403,
        "Key doesn't allow squads, workflows, or assistant overrides other than variableValues."
      ),
      { status: 403, reason: "assistant_overrides" }
    );
  });

  it("keeps maxDurationSeconds validation failures under assistant_overrides", () => {
    assert.deepEqual(
      classifyVapiFailure(
        400,
        "assistantOverrides.maxDurationSeconds is invalid"
      ),
      { status: 400, reason: "assistant_overrides" }
    );
  });

  it("still classifies unrelated authorization failures", () => {
    assert.deepEqual(classifyVapiFailure(403, "Invalid Key"), {
      status: 403,
      reason: "authorization",
    });
  });
});
