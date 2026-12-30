import mongoose from 'mongoose'

const userSchema = new mongoose.Schema({
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true,
  },
  passwordHash: {
    type: String,
    default: null,
  },
  googleId: {
    type: String,
    default: null,
    unique: true,
    sparse: true,
  },
  authProvider: {
    type: String,
    enum: ['manual', 'google'],
    required: true,
  },
  username: {
    type: String,
    unique: true,
    sparse: true,
  },
  usernameAssignedAt: {
    type: Date,
    default: null,
  },
  typingSettings: {
    difficulty: { type: String, enum: ['easy', 'medium', 'hard'], default: 'medium' },
    track: {
      type: String,
      enum: ['random', 'numbers', 'poems', 'quotes', 'stories', 'paragraphs'],
      default: 'random',
    },
    duration: { type: Number, enum: [15, 30, 60, 120], default: 60 },
    textCase: { type: String, enum: ['lowercase', 'uppercase'], default: 'lowercase' },
    punctuation: { type: Boolean, default: true },
    soundEnabled: { type: Boolean, default: false },
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
})

userSchema.pre('validate', function enforceProviderFields(next) {
  if (this.authProvider === 'manual' && !this.passwordHash) {
    return next(new Error('Password hash is required for manual accounts'))
  }
  if (this.authProvider === 'google' && !this.googleId) {
    return next(new Error('Google identifier is required for Google accounts'))
  }
  return next()
})

export default mongoose.model('User', userSchema)
