import { HindsightClient, recallResponseToPromptString } from "@vectorize-io/hindsight-client";

let hindsightInstance = null;

/**
 * Lazily initializes and returns the HindsightClient instance.
 * Requires HINDSIGHT_API_URL, HINDSIGHT_API_KEY, and HINDSIGHT_BANK_ID.
 * Returns null to support graceful degradation when any are missing.
 * @returns {HindsightClient|null}
 */
function getHindsightClient() {
  if (!hindsightInstance) {
    const apiURL = process.env.HINDSIGHT_API_URL;
    const apiKey = process.env.HINDSIGHT_API_KEY;
    const bankId = process.env.HINDSIGHT_BANK_ID;

    if (!apiURL || !apiKey || !bankId) {
      console.warn(
        "Hindsight is not fully configured (requires HINDSIGHT_API_URL, HINDSIGHT_API_KEY, HINDSIGHT_BANK_ID). Memory services are offline."
      );
      return null;
    }

    try {
      // SDK: new HindsightClient({ baseUrl, apiKey })
      // apiKey is sent as Bearer token in Authorization header (required for cloud)
      hindsightInstance = new HindsightClient({
        baseUrl: apiURL,
        apiKey: apiKey,
      });
    } catch (error) {
      console.error("Failed to initialize Hindsight Client:", error);
      return null;
    }
  }
  return hindsightInstance;
}

/**
 * Stores a structured engineering memory containing metadata.
 * Uses the official SDK retain(bankId, content, options?) signature.
 * @param {string} question - The user's query.
 * @param {string} answer - The LLM generated response.
 * @param {Array<string>} [sources=[]} - Relevant document source types.
 */
export async function retainStructuredMemory(question, answer, sources = []) {
  try {
    const client = getHindsightClient();
    const bankId = process.env.HINDSIGHT_BANK_ID;
    if (!client || !bankId) return;

    // Create the structured engineering memory block as a plain text string.
    // The SDK retain(bankId, content) accepts a plain string as the memory content.
    const structuredContent = `[Structured Engineering Memory]
Type: Engineering Q&A
Question: ${question}
Answer: ${answer}
Timestamp: ${new Date().toISOString()}
Sources: ${sources.length > 0 ? sources.join(", ") : "None"}`;

    // SDK: retain(bankId: string, content: string, options?) → Promise<RetainResponse>
    await client.retain(bankId, structuredContent);
  } catch (error) {
    console.warn("Hindsight Memory Retention failed (service might be offline):", error.message);
  }
}

/**
 * Retrieves relevant context text blocks from semantic memories.
 * Uses the official SDK recall(bankId, query) and recallResponseToPromptString() helpers.
 * @param {string} query - The query to recall context for.
 * @returns {Promise<{ context: string, sources: Array<string> }>}
 */
export async function recallMemories(query) {
  try {
    const client = getHindsightClient();
    const bankId = process.env.HINDSIGHT_BANK_ID;
    if (!client || !bankId) {
      return { context: "", sources: [] };
    }

    // SDK: recall(bankId: string, query: string, options?) → Promise<RecallResponse>
    // RecallResponse.results → Array<RecallResult>
    // RecallResult fields: id, text, type?, context?, entities?, ...
    const response = await client.recall(bankId, query);

    if (response && response.results && response.results.length > 0) {
      // Use the official SDK utility to serialize the full RecallResponse into
      // an LLM-ready prompt string (handles facts + entities correctly).
      // recallResponseToPromptString(response: RecallResponse) → string
      const context = recallResponseToPromptString(response);

      // Extract unique type labels for structured memory source attribution.
      const uniqueSources = [
        ...new Set(
          response.results
            .filter((item) => item.type)
            .map((item) => item.type)
        ),
      ];

      return { context, sources: uniqueSources };
    }
  } catch (error) {
    console.warn("Hindsight Memory Retrieval failed (service might be offline):", error.message);
  }

  return { context: "", sources: [] };
}
