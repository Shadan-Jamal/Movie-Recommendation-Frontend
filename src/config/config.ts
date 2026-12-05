const devBaseUrl = (import.meta.env.VITE_SERVER_URL_DEV || "/api").replace(
  /\/+$/,
  "",
)

const prodBaseUrl = (import.meta.env.VITE_SERVER_URL_PROD || "").replace(
  /\/+$/,
  "",
)

const baseUrl = import.meta.env.DEV ? devBaseUrl : prodBaseUrl

export function apiUrl(path: string): string {
  if (!baseUrl) {
    throw new Error(
      "Backend URL is not configured. Set VITE_SERVER_URL_PROD in the frontend .env file.",
    )
  }
  return `${baseUrl}/${path.replace(/^\/+/, "")}`
}

const config = {
  omdb_api: import.meta.env.VITE_OMDB_API ?? "",
  isProdBackendConfigured: Boolean(prodBaseUrl),
}

export default config
