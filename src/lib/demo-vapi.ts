export function classifyVapiFailure(status: number, message: string) {
  if (
    status === 402 ||
    /insufficient (?:credits|funds|balance)|payment|billing|credit balance/i.test(
      message
    )
  ) {
    return { status, reason: "billing" };
  }
  if (
    /assistant.{0,60}(?:not found|does not exist|could not be found)|(?:not found|could not find).{0,30}assistant/i.test(
      message
    )
  ) {
    return { status, reason: "assistant_not_found" };
  }
  if (
    /maxDurationSeconds|assistantOverrides|overrides other than variableValues|squads, workflows/i.test(
      message
    )
  ) {
    return { status, reason: "assistant_overrides" };
  }
  if (status === 401 || status === 403) {
    return { status, reason: "authorization" };
  }
  if (status === 429) return { status, reason: "rate_limit" };
  if (/transport|daily/i.test(message)) return { status, reason: "transport" };
  return {
    status,
    reason: status < 500 ? "request_rejected" : "provider_error",
  };
}
