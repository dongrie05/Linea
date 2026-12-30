export const DEMO_MAX_DURATION_SECONDS = 180;

/** Vapi default when a saved assistant omits maxDurationSeconds. */
export const VAPI_DEFAULT_MAX_DURATION_SECONDS = 600;

const VAPI_MIN_MAX_DURATION_SECONDS = 10;

export function savedAssistantDurationSeconds(value: unknown): number | null {
  if (value === undefined || value === null) {
    return VAPI_DEFAULT_MAX_DURATION_SECONDS;
  }
  if (typeof value !== "number" || !Number.isFinite(value)) {
    return null;
  }
  return value;
}

export function savedAssistantDurationIsCapped(value: unknown): boolean {
  const duration = savedAssistantDurationSeconds(value);
  return (
    duration !== null &&
    duration >= VAPI_MIN_MAX_DURATION_SECONDS &&
    duration <= DEMO_MAX_DURATION_SECONDS
  );
}

export function trafficSplitIsSafeForDemoCap(allocation: unknown): boolean {
  if (allocation === undefined || allocation === null) return true;
  if (typeof allocation !== "object") return false;
  const { allocationIntent, targets } = allocation as {
    allocationIntent?: unknown;
    targets?: unknown;
  };
  if (allocationIntent === "follow-latest") return true;
  if (allocationIntent !== "explicit") return false;
  if (!Array.isArray(targets)) return false;
  const liveTargets = targets.filter(target => {
    if (!target || typeof target !== "object") return true;
    const percentage = (target as { percentage?: unknown }).percentage;
    return typeof percentage !== "number" || percentage > 0;
  });
  // An explicit split can send web calls to an older published version whose
  // maxDurationSeconds we cannot read from GET /assistant. Refuse until every
  // live target can be verified.
  return liveTargets.length === 0;
}
