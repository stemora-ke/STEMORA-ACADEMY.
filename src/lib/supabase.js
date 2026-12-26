const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL
const SUPABASE_PUBLISHABLE_KEY = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY

const SESSION_KEY = 'stemora_supabase_session'

function readSession() {
  try {
    return JSON.parse(localStorage.getItem(SESSION_KEY) || 'null')
  } catch {
    return null
  }
}

function saveSession(session) {
  if (session) {
    const storedSession = { ...session }
    if (!storedSession.expires_at && storedSession.expires_in) {
      storedSession.expires_at = Math.floor(Date.now() / 1000) + storedSession.expires_in
    }
    localStorage.setItem(SESSION_KEY, JSON.stringify(storedSession))
  } else {
    localStorage.removeItem(SESSION_KEY)
  }
}

async function request(path, { method = 'GET', body, accessToken, prefer } = {}) {
  if (!SUPABASE_URL || !SUPABASE_PUBLISHABLE_KEY) {
    throw new Error('STEMORA is not connected yet. Please try again later.')
  }

  const headers = {
    apikey: SUPABASE_PUBLISHABLE_KEY,
    'Content-Type': 'application/json',
  }

  if (accessToken) headers.Authorization = `Bearer ${accessToken}`
  if (prefer) headers.Prefer = prefer

  const response = await fetch(`${SUPABASE_URL.replace(/\/$/, '')}${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  })

  const data = response.status === 204 ? null : await response.json().catch(() => null)

  if (!response.ok) {
    throw new Error(data?.msg || data?.message || data?.error_description || 'Something went wrong. Please try again.')
  }

  return data
}

export const supabase = {
  auth: {
    async getSession() {
      try {
        let session = readSession()
        if (session?.refresh_token && session.expires_at && session.expires_at * 1000 < Date.now() + 60000) {
          session = await request('/auth/v1/token?grant_type=refresh_token', {
            method: 'POST',
            body: { refresh_token: session.refresh_token },
          })
          saveSession(session)
        }
        return { data: { session }, error: null }
      } catch (error) {
        saveSession(null)
        return { data: { session: null }, error }
      }
    },

    async signUp({ email, password, options = {} }) {
      try {
        const data = await request('/auth/v1/signup', {
          method: 'POST',
          body: { email, password, data: options.data || {} },
        })
        if (data?.access_token) saveSession(data)
        return { data: { user: data?.user || data, session: data?.access_token ? data : null }, error: null }
      } catch (error) {
        return { data: { user: null, session: null }, error }
      }
    },

    async signInWithPassword({ email, password }) {
      try {
        const data = await request('/auth/v1/token?grant_type=password', {
          method: 'POST',
          body: { email, password },
        })
        saveSession(data)
        return { data: { user: data.user, session: data }, error: null }
      } catch (error) {
        return { data: { user: null, session: null }, error }
      }
    },

    async signOut() {
      const session = readSession()
      saveSession(null)
      try {
        if (session?.access_token) {
          await request('/auth/v1/logout', { method: 'POST', accessToken: session.access_token })
        }
        return { error: null }
      } catch (error) {
        return { error }
      }
    },
  },

  from(table) {
    return {
      async upsert(values, { onConflict = 'id' } = {}) {
        try {
          const session = readSession()
          if (!session?.access_token) throw new Error('Please sign in again to save your profile.')
          const query = `?on_conflict=${encodeURIComponent(onConflict)}`
          const data = await request(`/rest/v1/${encodeURIComponent(table)}${query}`, {
            method: 'POST',
            accessToken: session.access_token,
            prefer: 'resolution=merge-duplicates,return=representation',
            body: values,
          })
          return { data, error: null }
        } catch (error) {
          return { data: null, error }
        }
      },
    }
  },
}
