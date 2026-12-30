import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  DEMO_MAX_DURATION_SECONDS,
  savedAssistantDurationIsCapped,
  savedAssistantDurationSeconds,
  trafficSplitIsSafeForDemoCap,
  VAPI_DEFAULT_MAX_DURATION_SECONDS,
} from "./demo-duration.ts";

describe("saved assistant duration cap", () => {
  it("treats a missing duration as the Vapi default of 600 seconds", () => {
    assert.equal(
      savedAssistantDurationSeconds(undefined),
      VAPI_DEFAULT_MAX_DURATION_SECONDS
    );
    assert.equal(savedAssistantDurationIsCapped(undefined), false);
    assert.equal(savedAssistantDurationIsCapped(null), false);
  });

  it("accepts a saved duration of at most 180 seconds", () => {
    assert.equal(
      savedAssistantDurationIsCapped(DEMO_MAX_DURATION_SECONDS),
      true
    );
    assert.equal(savedAssistantDurationIsCapped(60), true);
    assert.equal(savedAssistantDurationIsCapped(10), true);
  });

  it("rejects durations above the demo cap or outside the Vapi range", () => {
    assert.equal(savedAssistantDurationIsCapped(181), false);
    assert.equal(savedAssistantDurationIsCapped(600), false);
    assert.equal(savedAssistantDurationIsCapped(9), false);
    assert.equal(savedAssistantDurationIsCapped("180"), false);
    assert.equal(savedAssistantDurationIsCapped(Number.NaN), false);
  });
});

describe("traffic split safety", () => {
  it("allows follow latest routing and a missing allocation", () => {
    assert.equal(trafficSplitIsSafeForDemoCap(undefined), true);
    assert.equal(
      trafficSplitIsSafeForDemoCap({ allocationIntent: "follow-latest" }),
      true
    );
  });

  it("refuses an explicit split that can route to another version", () => {
    assert.equal(
      trafficSplitIsSafeForDemoCap({
        allocationIntent: "explicit",
        targets: [
          { assistantVersion: "v2", percentage: 90 },
          { assistantVersion: "v3", percentage: 10 },
        ],
      }),
      false
    );
  });
});
