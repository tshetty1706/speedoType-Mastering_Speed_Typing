import mongoose from 'mongoose'

const typingResultSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true,
  },
  track: {
    type: String,
    enum: ['random', 'numbers', 'poems', 'quotes', 'stories', 'paragraphs'],
    required: true,
  },
  difficulty: {
    type: String,
    enum: ['easy', 'medium', 'hard'],
    required: true,
  },
  duration: {
    type: Number,
    enum: [15, 30, 60, 120],
    required: true,
  },
  wpm: {
    type: Number,
    required: true,
    min: 0,
  },
  bestWpm: {
    type: Number,
    required: true,
    min: 0,
  },
  accuracy: {
    type: Number,
    required: true,
    min: 0,
    max: 100,
  },
  totalWords: {
    type: Number,
    required: true,
    min: 0,
  },
  correctWords: {
    type: Number,
    required: true,
    min: 0,
  },
  incorrectWords: {
    type: Number,
    required: true,
    min: 0,
  },
  correctCharacters: {
    type: Number,
    required: true,
    min: 0,
  },
  incorrectCharacters: {
    type: Number,
    required: true,
    min: 0,
  },
  punctuation: {
    type: Boolean,
    default: true,
  },
  textCase: {
    type: String,
    enum: ['lowercase', 'uppercase'],
    default: 'lowercase',
  },
  completedAt: {
    type: Date,
    default: Date.now,
    index: true,
  },
})

typingResultSchema.index({ userId: 1, completedAt: -1 })

export default mongoose.model('TypingResult', typingResultSchema)
