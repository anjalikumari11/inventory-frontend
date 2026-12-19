let accessToken = null
let refreshToken = null
let admin = null

export function getAccessToken() { return accessToken }
export function getRefreshToken() { return refreshToken }
export function getSessionAdmin() { return admin }

export function setAuthSession(payload) {
  accessToken = payload?.accessToken || null
  refreshToken = payload?.refreshToken || null
  admin = payload?.admin || null
  window.dispatchEvent(new CustomEvent('ayudravya:session', { detail: { admin } }))
}

export function clearAuthSession() {
  accessToken = null
  refreshToken = null
  admin = null
  window.dispatchEvent(new CustomEvent('ayudravya:session', { detail: { admin:null } }))
}
