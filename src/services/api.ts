type ApiConfig = {
  baseUrl?: string;
  headers?: HeadersInit;
};

const DEFAULT_BASE_URL = import.meta.env.VITE_API_URL ?? '';

export async function apiRequest<T>(
  path: string,
  options: RequestInit = {},
  config: ApiConfig = {}
): Promise<T> {
  const response = await fetch(`${config.baseUrl ?? DEFAULT_BASE_URL}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...config.headers,
      ...options.headers,
    },
    ...options,
  });

  if (!response.ok) {
    throw new Error(`API error: ${response.status}`);
  }

  return (await response.json()) as T;
}
