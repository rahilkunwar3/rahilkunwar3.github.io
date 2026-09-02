export type ApiResult<T> =
  | { ok: true; data: T }
  | { ok: false; error: string; status?: number };

interface ErrorResponse {
  error?: string;
  message?: string;
}

function getApiBaseUrl() {
  const base = process.env.NEXT_PUBLIC_API_BASE_URL?.trim();
  return base ? base.replace(/\/+$/, "") : "";
}

export async function apiFetch<T>(
  path: string,
  init?: RequestInit
): Promise<ApiResult<T>> {
  const base = getApiBaseUrl();
  const url = base ? `${base}${path}` : path;

  try {
    const res = await fetch(url, {
      ...init,
      headers: {
        "Content-Type": "application/json",
        ...(init?.headers ?? {}),
      },
    });

    const isJson = res.headers.get("content-type")?.includes("application/json");
    const payload: unknown = isJson ? await res.json() : null;

    if (!res.ok) {
      // Type-safe way to extract error message
      let msg = `Request failed (${res.status})`;
      
      if (payload && typeof payload === 'object') {
        const errorPayload = payload as ErrorResponse;
        if (errorPayload.error) {
          msg = errorPayload.error;
        } else if (errorPayload.message) {
          msg = errorPayload.message;
        }
      }
      
      return { ok: false, error: msg, status: res.status };
    }

    return { ok: true, data: payload as T };
  } catch (e) {
    const errorMessage = e instanceof Error ? e.message : "Network error";
    return { ok: false, error: errorMessage };
  }
}