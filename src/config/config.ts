const devBaseUrl = (import.meta.env.VITE_SERVER_URL_DEV || "/api").replace(
  /\/+$/,
  "",
)

const prodBaseUrl = (import.meta.env.VITE_SERVER_URL_PROD || "").replace(
  /\/+$/,
  "",
)

const baseUrl = import.meta.env.DEV ? devBaseUrl : prodBaseUrl

/**
 * Builds an absolute (or proxied) API URL.
 * Handles base URLs with or without a trailing slash, and paths with or
 * without a leading slash, so "http://x:3001" + "description" works correctly.
 */
export function apiUrl(path: string): string {
  if (!baseUrl) {
    throw new Error(
      "Backend URL is not configured. Set VITE_SERVER_URL_PROD in the frontend .env file.",
    )
  }
  return `${baseUrl}/${path.replace(/^\/+/, "")}`
}
