import "server-only";

const API_URL = process.env.API_URL ?? "http://localhost:3000";

export class ApiError extends Error {
  constructor(
    message: string,
    public status: number,
    public details?: Record<string, unknown>,
  ) {
    super(message);
    this.name = "ApiError";
  }

  /** Field -> first error message, for rendering under inputs. */
  get fieldErrors(): Record<string, string> {
    const out: Record<string, string> = {};
    for (const [k, v] of Object.entries(this.details ?? {})) {
      if (Array.isArray(v) && typeof v[0] === "string") out[k] = v[0];
    }
    return out;
  }
}

type Options = {
  method?: "GET" | "POST" | "PATCH" | "DELETE";
  token?: string | null;
  /** JSON body */
  json?: unknown;
  /** Multipart body (used for image uploads) */
  form?: FormData;
};

/** Thin wrapper over the Rails JSON API. Server-only: the token never reaches the browser. */
export async function api<T>(path: string, opts: Options = {}): Promise<T> {
  const headers: Record<string, string> = { Accept: "application/json" };
  if (opts.token) headers.Authorization = `Bearer ${opts.token}`;

  let body: BodyInit | undefined;
  if (opts.form) {
    body = opts.form; // fetch sets the multipart boundary itself
  } else if (opts.json !== undefined) {
    headers["Content-Type"] = "application/json";
    body = JSON.stringify(opts.json);
  }

  let res: Response;
  try {
    res = await fetch(`${API_URL}/api/v1${path}`, {
      method: opts.method ?? "GET",
      headers,
      body,
      cache: "no-store",
    });
  } catch {
    throw new ApiError("We couldn't reach the server. Please try again in a moment.", 503);
  }

  if (res.status === 204) return undefined as T;

  const data = await res.json().catch(() => null);
  if (!res.ok) {
    throw new ApiError(
      data?.error ??
        (res.status >= 500
          ? "The server ran into a problem. Please try again in a moment."
          : `Request failed (${res.status})`),
      res.status,
      data?.details,
    );
  }
  return data as T;
}
