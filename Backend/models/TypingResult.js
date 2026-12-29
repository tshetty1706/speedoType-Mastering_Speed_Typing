import mongoose from 'mongoose'

const typingResultSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    track: {
      type: String,
      enum: ['random', 'numbers', 'poems', 'quotes', 'stories', 'paragraphs'],
      required: true,
    },
    wpm: { type: Number, required: true, min: 0 },
    accuracy: { type: Number, required: true, min: 0, max: 100 },
    durationSeconds: { type: Number, default: 60 },
  },
  { timestamps: true }
)

export default mongoose.model('TypingResult', typingResultSchema)
