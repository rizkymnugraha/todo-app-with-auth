const API_BASE = import.meta.env.VITE_API_URL || '/api'

interface RequestOptions {
  method?: string
  headers?: Record<string, string>
  body?: unknown
}

interface ApiErrorResponse {
  error?: string | { message?: string; details?: unknown }
  message?: string
}

export class ApiError extends Error {
  status: number
  details?: unknown

  constructor(status: number, message: string, details?: unknown) {
    super(message)
    this.status = status
    this.details = details
  }
}

class ApiClient {
  private baseURL: string

  constructor(baseURL: string = API_BASE) {
    this.baseURL = baseURL
  }

  private getToken(): string | null {
    return localStorage.getItem('token')
  }

  async request<T>(endpoint: string, options: RequestOptions = {}): Promise<T> {
    const url = `${this.baseURL}${endpoint}`
    const token = this.getToken()

    const config: RequestInit = {
      method: options.method || 'GET',
      headers: {
        'Content-Type': 'application/json',
        ...(token && { Authorization: `Bearer ${token}` }),
        ...options.headers,
      },
    }

    if (config.method !== 'GET' && options.body !== undefined) {
      config.body = JSON.stringify(options.body)
    }

    const response = await fetch(url, config)

    if (response.status === 204) {
      return null as T
    }

    const data = await response.json()

    if (!response.ok) {
      const errData = data as ApiErrorResponse
      const message =
        typeof errData.error === 'string'
          ? errData.error
          : errData.error?.message || errData.message || 'Request failed'
      throw new ApiError(response.status, message, errData.error)
    }

    return data as T
  }

  get<T>(endpoint: string, options?: RequestOptions): Promise<T> {
    return this.request<T>(endpoint, { method: 'GET', ...options })
  }

  post<T>(endpoint: string, body?: unknown, options?: RequestOptions): Promise<T> {
    return this.request<T>(endpoint, { method: 'POST', body, ...options })
  }

  patch<T>(endpoint: string, body?: unknown, options?: RequestOptions): Promise<T> {
    return this.request<T>(endpoint, { method: 'PATCH', body, ...options })
  }

  delete<T>(endpoint: string, options?: RequestOptions): Promise<T> {
    return this.request<T>(endpoint, { method: 'DELETE', ...options })
  }
}

export const api = new ApiClient()
