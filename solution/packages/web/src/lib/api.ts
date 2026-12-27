import { getSession } from "./auth";

export class ApiError extends Error {
  constructor(
    message: string,
    readonly status: number,
    readonly code?: string,
    readonly notificationId?: number,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

interface ApiOptions {
  method?: "GET" | "POST";
  body?: unknown;
}

export async function api<T>(
  path: string,
  options: ApiOptions = {},
): Promise<T> {
  const session = getSession();
  const hasBody = options.body !== undefined;
  const response = await fetch(`/api${path}`, {
    method: options.method ?? (hasBody ? "POST" : "GET"),
    headers: {
      ...(hasBody ? { "Content-Type": "application/json" } : {}),
      ...(session ? { Authorization: `Bearer ${session.token}` } : {}),
    },
    ...(hasBody ? { body: JSON.stringify(options.body) } : {}),
  });
  if (!response.ok) {
    const data = (await response.json().catch(() => null)) as {
      message?: string | string[];
      code?: string;
      notificationId?: number;
    } | null;
    const message = Array.isArray(data?.message)
      ? data.message.join(", ")
      : (data?.message ?? "Ошибка сервера, попробуйте позже");
    throw new ApiError(
      message,
      response.status,
      data?.code,
      data?.notificationId,
    );
  }
  return (await response.json()) as T;
}

export async function apiForm<T>(path: string, formData: FormData): Promise<T> {
  const session = getSession();
  const response = await fetch(`/api${path}`, {
    method: "POST",
    headers: {
      ...(session ? { Authorization: `Bearer ${session.token}` } : {}),
    },
    body: formData,
  });
  if (!response.ok) {
    const data = (await response.json().catch(() => null)) as {
      message?: string | string[];
      code?: string;
      notificationId?: number;
    } | null;
    const message = Array.isArray(data?.message)
      ? data.message.join(", ")
      : (data?.message ?? "Ошибка сервера, попробуйте позже");
    throw new ApiError(
      message,
      response.status,
      data?.code,
      data?.notificationId,
    );
  }
  return (await response.json()) as T;
}

export async function downloadFile(
  path: string,
  fallbackName: string,
): Promise<void> {
  const session = getSession();
  const response = await fetch(`/api${path}`, {
    headers: {
      ...(session ? { Authorization: `Bearer ${session.token}` } : {}),
    },
  });
  if (!response.ok) {
    throw new ApiError("Не удалось скачать файл", response.status);
  }
  const disposition = response.headers.get("Content-Disposition") ?? "";
  const match = /filename="?([^";]+)"?/.exec(disposition);
  const blob = await response.blob();
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = match?.[1] ?? fallbackName;
  document.body.append(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}
