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

  const projectUrl = SUPABASE_URL.endsWith('/') ? SUPABASE_URL.slice(0, -1) : SUPABASE_URL
  const response = await fetch(`${projectUrl}${path}`, {
    method,
    headers,
    body: body === undefined ? undefined : JSON.stringify(body),
  })

  const data = response.status === 204 ? null : await response.json().catch(() => null)

  if (!response.ok) {
    throw new Error(data?.msg || data?.message || data?.error_description || data?.details || 'Something went wrong. Please try again.')
  }

  return data
}

async function getValidSession() {
  let session = readSession()

  if (
    session?.refresh_token &&
    session.expires_at &&
    session.expires_at * 1000 < Date.now() + 60000
  ) {
    session = await request('/auth/v1/token?grant_type=refresh_token', {
      method: 'POST',
      body: { refresh_token: session.refresh_token },
    })
    saveSession(session)
  }

  return session
}

async function authenticatedRequest(path, options = {}) {
  const session = await getValidSession()
  if (!session?.access_token) {
    throw new Error('Please sign in again to sync your study data.')
  }

  return request(path, { ...options, accessToken: session.access_token })
}

export const supabase = {
  auth: {
    async getSession() {
      try {
        let session = readSession()
        const callbackParams = new URLSearchParams(window.location.hash.replace(/^#/, ''))
        const accessToken = callbackParams.get('access_token')
        const refreshToken = callbackParams.get('refresh_token')
        const callbackError = callbackParams.get('error_description') || callbackParams.get('error')

        if (accessToken && refreshToken) {
          const expiresIn = Number(callbackParams.get('expires_in')) || 3600
          const user = await request('/auth/v1/user', { accessToken })
          session = {
            access_token: accessToken,
            refresh_token: refreshToken,
            token_type: callbackParams.get('token_type') || 'bearer',
            expires_in: expiresIn,
            expires_at: Math.floor(Date.now() / 1000) + expiresIn,
            user,
          }
          saveSession(session)
          window.history.replaceState({}, document.title, window.location.pathname + window.location.search)
        } else if (callbackError) {
          window.history.replaceState({}, document.title, window.location.pathname + window.location.search)
          throw new Error(callbackError.replace(/\\+/g, ' '))
        }

        session = await getValidSession()
        if (session?.access_token && !session.user) {
          const user = await request('/auth/v1/user', { accessToken: session.access_token })
          session = { ...session, user }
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
        const redirectQuery = options.emailRedirectTo
          ? `?redirect_to=${encodeURIComponent(options.emailRedirectTo)}`
          : ''
        const data = await request(`/auth/v1/signup${redirectQuery}`, {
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

    async resetPasswordForEmail(email, { redirectTo } = {}) {
      try {
        const redirectQuery = redirectTo ? `?redirect_to=${encodeURIComponent(redirectTo)}` : ''
        await request(`/auth/v1/recover${redirectQuery}`, {
          method: 'POST',
          body: { email },
        })
        return { data: {}, error: null }
      } catch (error) {
        return { data: null, error }
      }
    },

    async updateUser(attributes = {}) {
      try {
        const session = await getValidSession()
        if (!session?.access_token) throw new Error('Your reset link has expired. Request a new password reset email.')
        const user = await request('/auth/v1/user', {
          method: 'PUT',
          body: attributes,
          accessToken: session.access_token,
        })
        if (session) saveSession({ ...session, user })
        return { data: { user }, error: null }
      } catch (error) {
        return { data: { user: null }, error }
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
    const tablePath = `/rest/v1/${encodeURIComponent(table)}`
    let method = 'GET'
    let body
    let prefer
    let maybeSingle = false
    let query = new URLSearchParams({ select: '*' })

    const applyFilters = filters => {
      Object.entries(filters || {}).forEach(([column, value]) => {
        query.set(column, `eq.${value}`)
      })
    }

    const execute = async () => {
      try {
        const data = await authenticatedRequest(`${tablePath}?${query.toString()}`, {
          method,
          body,
          prefer,
        })
        const result = maybeSingle && Array.isArray(data) ? (data[0] || null) : data
        return { data: result, error: null }
      } catch (error) {
        return { data: null, error }
      }
    }

    const builder = {
      select(columns = '*', filters = {}, options = {}) {
        method = 'GET'
        body = undefined
        prefer = undefined
        maybeSingle = false
        query = new URLSearchParams({ select: columns })
        applyFilters(filters)
        if (options.order) query.set('order', options.order)
        if (Number.isInteger(options.limit)) query.set('limit', String(options.limit))
        return builder
      },

      eq(column, value) {
        query.set(column, `eq.${value}`)
        return builder
      },

      in(column, values) {
        const safeValues = (values || []).map(value => {
          const text = String(value)
          return /^[a-zA-Z0-9_-]+$/.test(text) ? text : `"${text.replace(/\\/g, '\\\\').replace(/"/g, '\\"')}"`
        })
        query.set(column, `in.(${safeValues.join(',')})`)
        return builder
      },

      order(column, options = {}) {
        const direction = options.ascending === false ? 'desc' : 'asc'
        const existing = query.get('order')
        query.set('order', existing ? `${existing},${column}.${direction}` : `${column}.${direction}`)
        return builder
      },

      limit(count) {
        if (Number.isInteger(count) && count >= 0) query.set('limit', String(count))
        return builder
      },

      maybeSingle() {
        maybeSingle = true
        return builder
      },

      insert(values) {
        method = 'POST'
        body = values
        prefer = 'return=representation'
        query.set('select', '*')
        return builder
      },

      upsert(values, options = {}) {
        method = 'POST'
        body = values
        prefer = 'resolution=merge-duplicates,return=representation'
        query.set('on_conflict', options.onConflict || 'id')
        query.set('select', '*')
        return builder
      },

      update(values) {
        method = 'PATCH'
        body = values
        prefer = 'return=representation'
        query.set('select', '*')
        return builder
      },

      delete(filters = {}) {
        method = 'DELETE'
        body = undefined
        prefer = 'return=representation'
        query.set('select', '*')
        applyFilters(filters)
        return builder
      },

      then(resolve, reject) {
        return execute().then(resolve, reject)
      },

      catch(reject) {
        return execute().catch(reject)
      },
    }

    return builder
  },
}
