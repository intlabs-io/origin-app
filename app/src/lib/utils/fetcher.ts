export default function fetcher(input: RequestInfo | URL, init?: RequestInit) {
  // Error exception is gonna be handled by swr, in const {error, data} = useSWR("api/endpoint")
  return fetch(input, init).then(async (r) => {
    // also in 200 return {text}
    if (r.ok) {
      try {
        return await r.json();
      } catch (err) {
        throw new Error(`Failed to parse JSON response: ${err}`);
      }
    }

    let errorMessage;
    try {
      const errorBody = await r.text();
      try {
        // Try to parse as JSON first
        const jsonError = JSON.parse(errorBody);
        errorMessage = jsonError.message || jsonError.detail || errorBody;
      } catch {
        // If not JSON, use text directly
        errorMessage = errorBody;
      }
    } catch {
      errorMessage = 'Failed to read error response';
    }

    throw new Error(errorMessage);
  });
}
