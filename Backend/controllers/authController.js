import bcrypt from 'bcryptjs'
import User from '../models/User.js'
import {
  generateTokens,
  setAuthCookies,
  clearAuthCookies,
} from '../services/tokenService.js'
import { assignUsernameIfMissing } from '../services/usernameService.js'

const GOOGLE_AUTH_URL = 'https://accounts.google.com/o/oauth2/v2/auth'
const GOOGLE_TOKEN_URL = 'https://oauth2.googleapis.com/token'
const GOOGLE_USERINFO_URL = 'https://www.googleapis.com/oauth2/v2/userinfo'

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function isValidEmail(email) {
  return typeof email === 'string' && EMAIL_REGEX.test(email.trim())
}

function isValidPassword(password) {
  return typeof password === 'string' && password.length >= 8
}

function sanitizeUser(user) {
  return {
    id: user._id,
    email: user.email,
    username: user.username || null,
    authProvider: user.authProvider,
  }
}

/* -------------------------------------------------------------------------- */
/*                               REGISTRATION                                 */
/* -------------------------------------------------------------------------- */

export async function register(req, res) {
  try {
    const { email, password, acceptTerms } = req.body || {}

    if (!isValidEmail(email)) {
      return res.status(400).json({ message: 'Please enter a valid email address.' })
    }
    if (!isValidPassword(password)) {
      return res.status(400).json({
        message: 'Password must be at least 8 characters long.',
      })
    }
    if (!acceptTerms) {
      return res.status(400).json({
        message: 'Please agree to the Terms & Privacy Policy.',
      })
    }

    const normalizedEmail = email.toLowerCase().trim()

    const existingUser = await User.findOne({ email: normalizedEmail })
    if (existingUser) {
      return res.status(409).json({
        message: "We couldn't create your account with these details. Try signing in.",
      })
    }

    const passwordHash = await bcrypt.hash(password, 12)
    const createdUser = await User.create({
      email: normalizedEmail,
      passwordHash,
      authProvider: 'manual',
    })

    const { user: updatedUser, isFirstLogin } = await assignUsernameIfMissing(createdUser)
    const { accessToken, refreshToken } = generateTokens(updatedUser._id.toString())
    setAuthCookies(res, accessToken, refreshToken)

    return res.status(201).json({
      user: sanitizeUser(updatedUser),
      isFirstLogin,
    })
  } catch (error) {
    if (error?.code === 11000) {
      return res.status(409).json({
        message: "We couldn't create your account with these details. Try signing in.",
      })
    }
    console.error('Register error:', error.message)
    return res.status(500).json({ message: 'Something went wrong. Please try again.' })
  }
}

/* -------------------------------------------------------------------------- */
/*                                   LOGIN                                    */
/* -------------------------------------------------------------------------- */

export async function login(req, res) {
  try {
    const { email, password } = req.body || {}
    if (!isValidEmail(email) || typeof password !== 'string' || !password) {
      return res.status(400).json({ message: 'Email or password is incorrect.' })
    }

    const normalizedEmail = email.toLowerCase().trim()
    const user = await User.findOne({ email: normalizedEmail })

    if (!user || user.authProvider !== 'manual' || !user.passwordHash) {
      return res.status(401).json({ message: 'Email or password is incorrect.' })
    }

    const validPassword = await bcrypt.compare(password, user.passwordHash)
    if (!validPassword) {
      return res.status(401).json({ message: 'Email or password is incorrect.' })
    }

    const { user: updatedUser, isFirstLogin } = await assignUsernameIfMissing(user)
    const { accessToken, refreshToken } = generateTokens(updatedUser._id.toString())
    setAuthCookies(res, accessToken, refreshToken)

    return res.status(200).json({
      user: sanitizeUser(updatedUser),
      isFirstLogin,
    })
  } catch (error) {
    console.error('Login error:', error.message)
    return res.status(500).json({ message: 'Something went wrong. Please try again.' })
  }
}

/* -------------------------------------------------------------------------- */
/*                               GOOGLE OAUTH                                 */
/* -------------------------------------------------------------------------- */

export function redirectToGoogle(req, res) {
  const clientId = process.env.GOOGLE_CLIENT_ID
  const redirectUri = process.env.GOOGLE_CALLBACK_URL

  if (!clientId || !redirectUri) {
    return res.status(500).json({ message: 'Something went wrong. Please try again.' })
  }

  const params = new URLSearchParams({
    client_id: clientId,
    redirect_uri: redirectUri,
    response_type: 'code',
    scope: 'openid email',
    prompt: 'select_account',
  })

  return res.redirect(`${GOOGLE_AUTH_URL}?${params.toString()}`)
}

export async function handleGoogleCallback(req, res) {
  const { code } = req.query
  const clientUrl = process.env.CLIENT_URL || 'http://localhost:5173'

  if (!code) {
    return res.redirect(`${clientUrl}/signin?auth=unavailable`)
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
      return res.redirect(`${clientUrl}/signin?auth=unavailable`)
    }

    const userInfoRes = await fetch(GOOGLE_USERINFO_URL, {
      headers: { Authorization: `Bearer ${tokenData.access_token}` },
    })
    const profile = await userInfoRes.json()

    const googleId = profile.id || profile.sub
    const email = profile.email?.toLowerCase().trim()

    if (!userInfoRes.ok || !googleId || !email || !profile.verified_email) {
      return res.redirect(`${clientUrl}/signin?auth=unavailable`)
    }

    // Strict login-only: NEVER create or auto-link an account here
    const user = await User.findOne({
      googleId,
      authProvider: 'google',
    })

    if (!user) {
      return res.redirect(`${clientUrl}/signin?auth=unavailable`)
    }

    const { user: updatedUser, isFirstLogin } = await assignUsernameIfMissing(user)
    const { accessToken, refreshToken } = generateTokens(updatedUser._id.toString())
    setAuthCookies(res, accessToken, refreshToken)

    return res.redirect(isFirstLogin ? `${clientUrl}/tracks?welcome=1` : `${clientUrl}/tracks`)
  } catch (error) {
    console.error('Google callback error:', error.message)
    return res.redirect(`${clientUrl}/signin?auth=unavailable`)
  }
}

/* -------------------------------------------------------------------------- */
/*                           ACCOUNT MANAGEMENT                               */
/* -------------------------------------------------------------------------- */

export async function getMe(req, res) {
  try {
    const user = await User.findById(req.userId).select('email username authProvider')
    if (!user) {
      return res.status(404).json({ message: 'Unable to load profile.' })
    }
    return res.json({ user: sanitizeUser(user) })
  } catch {
    return res.status(500).json({ message: 'Something went wrong. Please try again.' })
  }
}

export function logout(req, res) {
  clearAuthCookies(res)
  return res.json({ message: 'Signed out successfully.' })
}
