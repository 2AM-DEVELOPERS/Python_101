export type ApiMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";

export type ApiQuery = Record<
  string,
  | string
  | number
  | boolean
  | null
  | undefined
  | Array<string | number | boolean>
>;

export type ApiRequestOptions<TPayload = unknown> = {
  baseUrl: string;
  endpoint: string;
  payload?: TPayload;
  headers?: HeadersInit;
  query?: ApiQuery;
};

const hasRequestBody = (method: ApiMethod, payload: unknown) =>
  payload !== undefined && method !== "GET" && method !== "DELETE";

const buildUrl = (baseUrl: string, endpoint: string, query?: ApiQuery) => {
  const url = new URL(endpoint, `${baseUrl.replace(/\/$/, "")}/`);

  Object.entries(query ?? {}).forEach(([key, value]) => {
    if (value === undefined || value === null) {
      return;
    }

    if (Array.isArray(value)) {
      value.forEach((item) => url.searchParams.append(key, String(item)));
      return;
    }

    url.searchParams.set(key, String(value));
  });

  return url.toString();
};

const getErrorMessage = async (response: Response) => {
  try {
    const error = (await response.json()) as {
      detail?: string | { msg?: string }[];
      message?: string;
    };

    if (typeof error.detail === "string") {
      return error.detail;
    }

    if (Array.isArray(error.detail)) {
      return error.detail
        .map((item) => item.msg)
        .filter(Boolean)
        .join(", ");
    }

    return error.message ?? `Request failed with status ${response.status}`;
  } catch {
    return `Request failed with status ${response.status}`;
  }
};

const request = async <TResponse, TPayload = unknown>(
  method: ApiMethod,
  { baseUrl, endpoint, payload, headers, query }: ApiRequestOptions<TPayload>,
): Promise<TResponse> => {
  const requestHeaders = new Headers(headers);
  const body = hasRequestBody(method, payload)
    ? JSON.stringify(payload)
    : undefined;

  if (body && !requestHeaders.has("Content-Type")) {
    requestHeaders.set("Content-Type", "application/json");
  }

  const response = await fetch(buildUrl(baseUrl, endpoint, query), {
    method,
    headers: requestHeaders,
    body,
  });

  if (!response.ok) {
    throw new Error(await getErrorMessage(response));
  }

  if (response.status === 204) {
    return undefined as TResponse;
  }

  return (await response.json()) as TResponse;
};

export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://127.0.0.1:8000";

export const apiService = {
  get: <TResponse>(options: Omit<ApiRequestOptions, "payload">) =>
    request<TResponse>("GET", options),
  post: <TResponse, TPayload = unknown>(options: ApiRequestOptions<TPayload>) =>
    request<TResponse, TPayload>("POST", options),
  put: <TResponse, TPayload = unknown>(options: ApiRequestOptions<TPayload>) =>
    request<TResponse, TPayload>("PUT", options),
  patch: <TResponse, TPayload = unknown>(
    options: ApiRequestOptions<TPayload>,
  ) => request<TResponse, TPayload>("PATCH", options),
  delete: <TResponse>(options: Omit<ApiRequestOptions, "payload">) =>
    request<TResponse>("DELETE", options),
};
