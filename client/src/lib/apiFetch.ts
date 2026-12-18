export function createApiFetch(
  fetcher: typeof fetch = globalThis.fetch
): typeof fetch {
  return async (input, init) => {
    const response = await fetcher(input, {
      ...(init ?? {}),
      credentials: "include",
    });

    const contentType =
      response.headers.get("content-type")?.toLowerCase() ?? "";
    if (
      contentType.includes("application/json") ||
      contentType.includes("+json")
    ) {
      return response;
    }

    const rawUrl = input instanceof Request ? input.url : String(input);
    let requestPath = rawUrl;
    try {
      requestPath = new URL(rawUrl, "https://aura-x.invalid").pathname;
    } catch {
      // Keep the original request URL for the diagnostic if it is not parseable.
    }

    const looksLikeHtml = contentType.includes("text/html");
    console.error(
      "[tRPC transport] Expected JSON but received a non-JSON response",
      {
        path: requestPath,
        status: response.status,
        contentType: contentType || "missing",
        looksLikeHtml,
      }
    );

    throw new Error(
      `The AURA-X API returned ${looksLikeHtml ? "an HTML page" : "a non-JSON response"} (HTTP ${response.status}) for ${requestPath}. The API may be restarting or the route may be unavailable. Check whether the action completed before trying again.`
    );
  };
}
