/**
 * 浏览器端登录态与火山方舟凭据（localStorage）。
 * 注意：密钥存于本地有被 XSS 读取的风险，仅适用于受控内网场景。
 */

export const AUTH_STORAGE_KEY = "gcxg_authed"
export const ARK_API_KEY_STORAGE = "gcxg_ark_api_key"
export const ARK_MODEL_STORAGE = "gcxg_ark_model"

/** 登录后展示用固定用户名（不可改） */
export const FIXED_LOGIN_USERNAME = "gcxg"

export function isClientAuthed(): boolean {
  if (typeof window === "undefined") return false
  return localStorage.getItem(AUTH_STORAGE_KEY) === "1"
}

export function setClientAuthed(value: boolean): void {
  if (typeof window === "undefined") return
  if (value) localStorage.setItem(AUTH_STORAGE_KEY, "1")
  else localStorage.removeItem(AUTH_STORAGE_KEY)
}

export function clearSession(): void {
  if (typeof window === "undefined") return
  localStorage.removeItem(AUTH_STORAGE_KEY)
  localStorage.removeItem(ARK_API_KEY_STORAGE)
  localStorage.removeItem(ARK_MODEL_STORAGE)
}

export function saveArkCredentials(apiKey: string, model: string): void {
  if (typeof window === "undefined") return
  localStorage.setItem(ARK_API_KEY_STORAGE, apiKey.trim())
  localStorage.setItem(ARK_MODEL_STORAGE, model.trim())
}

export function getArkCredentialsForRequest(): { arkApiKey: string; arkModel: string } {
  if (typeof window === "undefined") return { arkApiKey: "", arkModel: "" }
  return {
    arkApiKey: localStorage.getItem(ARK_API_KEY_STORAGE) ?? "",
    arkModel: localStorage.getItem(ARK_MODEL_STORAGE) ?? "",
  }
}
