import User from '../models/User.js'
import {
  generateTokens,
  setAuthCookies,
  clearAuthCookies,
} from '../services/tokenService.js'

const GOOGLE_AUTH_URL = 'https://accounts.google.com/o/oauth2/v2/auth'
const GOOGLE_TOKEN_URL = 'https://oauth2.googleapis.com/token'
const GOOGLE_USERINFO_URL = 'https://www.googleapis.com/oauth2/v2/userinfo'

export function redirectToGoogle(req, res) {
  const clientId = process.env.GOOGLE_CLIENT_ID
  const redirectUri = process.env.GOOGLE_CALLBACK_URL

  if (!clientId || !redirectUri) {
    return res.status(500).json({ message: 'Google OAuth is not configured.' })
  }

  const params = new URLSearchParams({
    client_id: clientId,
    redirect_uri: redirectUri,
    response_type: 'code',
    scope: 'openid email profile',
    access_type: 'offline',
    prompt: 'consent',
  })

  return res.redirect(`${GOOGLE_AUTH_URL}?${params.toString()}`)
}

export async function handleGoogleCallback(req, res) {
  const { code } = req.query
  const clientUrl = process.env.CLIENT_URL || 'http://localhost:5173'

  if (!code) {
    return res.redirect(`${clientUrl}/?auth=error`)
  }

  try {
    const tokenResponse = await fetch(GOOGLE_TOKEN_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        code,
        client_id: process.env.GOOGLE_CLIENT_ID,
        client_secret: process.env.GOOGLE_CLIENT_SECRET,
        redirect_uri: process.env.GOOGLE_CALLBACK_URL,
        grant_type: 'authorization_code',
      }),
    })

    const tokenData = await tokenResponse.json()
    if (!tokenResponse.ok || !tokenData.access_token) {
      return res.redirect(`${clientUrl}/?auth=error`)
    }

    const userInfoRes = await fetch(GOOGLE_USERINFO_URL, {
      headers: { Authorization: `Bearer ${tokenData.access_token}` },
    })
    const profile = await userInfoRes.json()

    if (!userInfoRes.ok || !profile.id) {
      return res.redirect(`${clientUrl}/?auth=error`)
    }

    const user = await User.findOneAndUpdate(
      { googleId: profile.id },
      {
        googleId: profile.id,
        name: profile.name || profile.email,
        email: profile.email,
        avatar: profile.picture || '',
      },
      { upsert: true, new: true, setDefaultsOnInsert: true }
    )

    const { accessToken, refreshToken } = generateTokens(user._id.toString())
    setAuthCookies(res, accessToken, refreshToken)

    return res.redirect(clientUrl)
  } catch (error) {
    console.error('Google OAuth callback error:', error.message)
    return res.redirect(`${clientUrl}/?auth=error`)
  }
}

export async function getMe(req, res) {
  try {
    const user = await User.findById(req.userId).select('name email avatar')
    if (!user) {
      return res.status(404).json({ message: 'User not found' })
    }
    return res.json({ user })
  } catch {
    return res.status(500).json({ message: 'Failed to load user profile' })
  }
}

export function logout(req, res) {
  clearAuthCookies(res)
  return res.json({ message: 'Logged out successfully' })
}
