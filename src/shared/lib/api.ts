export class ApiError extends Error {
  readonly status: number
  readonly errors: Record<string, string>

  constructor(status: number, errors: Record<string, string> = {}) {
    super('api')
    this.name = 'ApiError'
    this.status = status
    this.errors = errors
  }
}

export async function api<T>(path: string, init?: RequestInit): Promise<T> {
  let response: Response
  try {
    response = await fetch(path, {
      ...init,
      headers: {
        Accept: 'application/json',
        ...(init?.body ? { 'Content-Type': 'application/json' } : {}),
        ...init?.headers,
      },
    })
  } catch {
    throw new ApiError(0)
  }

  if (response.status === 204) return undefined as T

  const payload: unknown = await response.json().catch(() => null)
  if (!response.ok) {
    const errors =
      payload && typeof payload === 'object' && 'errors' in payload && payload.errors && typeof payload.errors === 'object'
        ? (payload.errors as Record<string, string>)
        : {}
    throw new ApiError(response.status, errors)
  }

  return payload as T
}
