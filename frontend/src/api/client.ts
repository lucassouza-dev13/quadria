const API_URL =
  import.meta.env.VITE_API_URL || 'http://localhost:3001/api'

export class ApiError extends Error {
  readonly status: number

  constructor(status: number) {
    super(`Erro na API: ${status}`)
    this.name = 'ApiError'
    this.status = status
  }
}

export async function apiFetch<T>(
  path: string,
  options?: RequestInit
): Promise<T> {
  const response = await fetch(`${API_URL}${path}`, options)

  if (!response.ok) {
    throw new ApiError(response.status)
  }

  return response.json() as Promise<T>
}