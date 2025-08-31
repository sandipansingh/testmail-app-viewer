export interface Email {
  id: string;
  from: string;
  to: string;
  subject: string;
  date: string;
  text?: string;
  html?: string;
  tag?: string;
  timestamp: number;
}

export interface EmailApiResponse {
  result: string;
  message: string | null;
  count: number;
  limit: number;
  offset: number;
  emails: Email[];
}

export interface AppSettings {
  apiKey: string;
  namespace: string;
  theme: "light" | "dark";
}

export interface FilterOptions {
  tag?: string;
  searchQuery?: string;
  limit?: number;
  offset?: number;
}
