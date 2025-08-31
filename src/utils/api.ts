import type { EmailApiResponse, FilterOptions } from "../types/email";

export const fetchEmails = async (
  apiKey: string,
  namespace: string,
  filters?: FilterOptions
): Promise<EmailApiResponse> => {
  if (!apiKey || !namespace) {
    throw new Error("API key and namespace are required");
  }

  const url = new URL("https://api.testmail.app/api/json");
  url.searchParams.set("apikey", apiKey);
  url.searchParams.set("namespace", namespace);
  url.searchParams.set("pretty", "true");

  // Add pagination parameters
  const limit = filters?.limit || 12;
  const offset = filters?.offset || 0;
  url.searchParams.set("limit", limit.toString());
  url.searchParams.set("offset", offset.toString());

  // Add tag filter if specified
  if (filters?.tag) {
    url.searchParams.set("tag", filters.tag);
  }

  try {
    const response = await fetch(url.toString());

    if (!response.ok) {
      throw new Error(
        `API request failed: ${response.status} ${response.statusText}`
      );
    }

    const data = await response.json();

    // Apply search filter (client-side filtering)
    if (data.emails && Array.isArray(data.emails)) {
      if (filters?.searchQuery) {
        const query = filters.searchQuery.toLowerCase();
        data.emails = data.emails.filter(
          (email: any) =>
            email.subject?.toLowerCase().includes(query) ||
            email.from?.toLowerCase().includes(query) ||
            email.to?.toLowerCase().includes(query)
        );
      }
    }

    return data;
  } catch (error) {
    console.error("Failed to fetch emails:", error);
    throw error;
  }
};
