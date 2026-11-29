import "jsr:@supabase/functions-js/edge-runtime.d.ts"
import { createClient } from "npm:@supabase/supabase-js@2.39.3"

const maxBodyBytes = 16 * 1024
const maxLoginIdLength = 128
const maxPasswordLength = 4096
const invalidCredentials = { error: "Invalid login credentials." }

type LoginConfig = {
  supabaseUrl: string
  supabaseAnonKey: string
  loginId: string
  loginEmail: string
  allowedOrigins: Set<string>
}

function readConfig(): LoginConfig | null {
  const supabaseUrl = Deno.env.get("SUPABASE_URL")?.trim()
  const supabaseAnonKey = Deno.env.get("SUPABASE_ANON_KEY")?.trim()
  const loginId = Deno.env.get("LOGIN_ID")?.trim()
  const loginEmail = Deno.env.get("LOGIN_EMAIL")?.trim()
  const configuredOrigins = Deno.env.get("LOGIN_ALLOWED_ORIGINS")

  if (
    !supabaseUrl ||
    !supabaseAnonKey ||
    !loginId ||
    loginId.length > maxLoginIdLength ||
    !/^[a-zA-Z0-9]+$/.test(loginId) ||
    !loginEmail ||
    !configuredOrigins
  ) {
    return null
  }

  const allowedOrigins = new Set<string>()
  for (const value of configuredOrigins.split(",")) {
    const origin = value.trim()
    if (!origin) continue

    try {
      const parsedOrigin = new URL(origin)
      if (
        (parsedOrigin.protocol !== "http:" && parsedOrigin.protocol !== "https:") ||
        parsedOrigin.origin !== origin
      ) {
        return null
      }
    } catch {
      return null
    }

    allowedOrigins.add(origin)
  }

  if (allowedOrigins.size === 0) return null

  return {
    supabaseUrl,
    supabaseAnonKey,
    loginId: loginId.toLowerCase(),
    loginEmail,
    allowedOrigins,
  }
}

function corsHeaders(origin: string | null, allowedOrigins: Set<string>): Headers {
  const headers = new Headers({
    "Access-Control-Allow-Headers": "authorization, apikey, x-client-info, content-type",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Vary": "Origin",
  })

  if (origin && allowedOrigins.has(origin)) {
    headers.set("Access-Control-Allow-Origin", origin)
  }

  return headers
}

function jsonResponse(
  body: Record<string, string>,
  status: number,
  headers: Headers,
): Response {
  headers.set("Content-Type", "application/json; charset=utf-8")
  return new Response(JSON.stringify(body), { status, headers })
}

function isJsonObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value)
}

Deno.serve(async (req) => {
  const config = readConfig()
  if (!config) {
    console.error("Login function configuration is incomplete or invalid.")
    return new Response(JSON.stringify({ error: "Service unavailable." }), {
      status: 500,
      headers: { "Content-Type": "application/json; charset=utf-8" },
    })
  }

  const origin = req.headers.get("Origin")
  const headers = corsHeaders(origin, config.allowedOrigins)
  if (origin && !config.allowedOrigins.has(origin)) {
    return jsonResponse({ error: "Origin not allowed." }, 403, headers)
  }

  if (req.method === "OPTIONS") {
    return new Response(null, { status: 204, headers })
  }

  if (req.method !== "POST") {
    headers.set("Allow", "POST, OPTIONS")
    return jsonResponse({ error: "Method not allowed." }, 405, headers)
  }

  const contentType = req.headers.get("Content-Type")?.toLowerCase() ?? ""
  if (!contentType.startsWith("application/json")) {
    return jsonResponse({ error: "Content-Type must be application/json." }, 415, headers)
  }

  const contentLength = Number(req.headers.get("Content-Length"))
  if (Number.isFinite(contentLength) && contentLength > maxBodyBytes) {
    return jsonResponse({ error: "Request body is too large." }, 413, headers)
  }

  let requestBody: unknown
  try {
    const rawBody = await req.text()
    if (new TextEncoder().encode(rawBody).byteLength > maxBodyBytes) {
      return jsonResponse({ error: "Request body is too large." }, 413, headers)
    }
    requestBody = JSON.parse(rawBody)
  } catch {
    return jsonResponse({ error: "Invalid JSON request body." }, 400, headers)
  }

  if (!isJsonObject(requestBody)) {
    return jsonResponse({ error: "Invalid request body." }, 400, headers)
  }

  const { loginId, password } = requestBody
  if (
    typeof loginId !== "string" ||
    typeof password !== "string" ||
    password.length === 0 ||
    password.length > maxPasswordLength
  ) {
    return jsonResponse({ error: "Invalid login request." }, 400, headers)
  }

  const normalizedLoginId = loginId.trim()
  if (
    normalizedLoginId.length === 0 ||
    normalizedLoginId.length > maxLoginIdLength ||
    !/^[a-zA-Z0-9]+$/.test(normalizedLoginId)
  ) {
    return jsonResponse({ error: "Invalid login request." }, 400, headers)
  }

  if (normalizedLoginId.toLowerCase() !== config.loginId) {
    return jsonResponse(invalidCredentials, 401, headers)
  }

  try {
    const supabase = createClient(config.supabaseUrl, config.supabaseAnonKey, {
      auth: {
        autoRefreshToken: false,
        persistSession: false,
        detectSessionInUrl: false,
      },
    })
    const { data, error } = await supabase.auth.signInWithPassword({
      email: config.loginEmail,
      password,
    })

    if (error) {
      if (error.status === 429) {
        return jsonResponse({ error: "Too many login attempts." }, 429, headers)
      }
      if (error.status === 400 || error.status === 401 || error.status === 403) {
        return jsonResponse(invalidCredentials, 401, headers)
      }

      console.error("Supabase Auth is unavailable during login.", error.status ?? "unknown")
      return jsonResponse({ error: "Authentication service unavailable." }, 503, headers)
    }

    if (!data.session) {
      console.error("Supabase Auth returned no session after login.")
      return jsonResponse({ error: "Authentication service unavailable." }, 503, headers)
    }

    return jsonResponse(
      {
        access_token: data.session.access_token,
        refresh_token: data.session.refresh_token,
      },
      200,
      headers,
    )
  } catch {
    console.error("Supabase Auth request failed during login.")
    return jsonResponse({ error: "Authentication service unavailable." }, 503, headers)
  }
})
