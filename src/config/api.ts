const normalizeBaseUrl = (value: string) => value.replace(/\/+$/, "");

const configuredApiUrl = process.env.NEXT_PUBLIC_API_URL?.trim();

export const API_URL = configuredApiUrl
  ? normalizeBaseUrl(configuredApiUrl)
  : "https://dreams-cms-zyn8.onrender.com";
