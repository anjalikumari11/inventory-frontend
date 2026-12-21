
const SESSION_KEY = 'ayudravya_auth_session'

function readSession() {
  try {
    const stored = localStorage.getItem(SESSION_KEY)
    return stored ? JSON.parse(stored) : null
  } catch {
    return null
  }
}

export function getAccessToken() {
  return readSession()?.accessToken || null
}

export function getRefreshToken() {
  return readSession()?.refreshToken || null
}

export function getSessionAdmin() {
  return readSession()?.admin || null
}

export function setAuthSession(payload) {
  const previous = readSession()

  const session = {
    accessToken: payload?.accessToken || null,
    refreshToken: payload?.refreshToken || null,
    admin: payload?.admin ?? previous?.admin ?? null,
  }

  if (!session.accessToken || !session.refreshToken) {
    throw new Error('Invalid authentication response')
  }

  localStorage.setItem(
    SESSION_KEY,
    JSON.stringify(session)
  )

  window.dispatchEvent(
    new CustomEvent('ayudravya:session', {
      detail: { admin: session.admin },
    })
  )
}

export function clearAuthSession() {
  localStorage.removeItem(SESSION_KEY)

  window.dispatchEvent(
    new CustomEvent('ayudravya:session', {
      detail: { admin: null },
    })
  )
}

