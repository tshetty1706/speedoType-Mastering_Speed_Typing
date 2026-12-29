const TRACKS = [
  {
    slug: 'random',
    title: 'Random Words',
    description: 'Quick reflexes and speed building',
    accent: 'green',
  },
  {
    slug: 'numbers',
    title: 'Numbers & Symbols',
    description: 'Precision and keyboard mastery',
    accent: 'orange',
  },
  {
    slug: 'poems',
    title: 'Poems',
    description: 'Rhythm-based typing practice',
    accent: 'purple',
  },
  {
    slug: 'quotes',
    title: 'Quotes',
    description: 'Short focused sprints',
    accent: 'cyan',
  },
  {
    slug: 'stories',
    title: 'Stories',
    description: 'Long-form endurance',
    accent: 'blue',
  },
  {
    slug: 'paragraphs',
    title: 'Paragraphs',
    description: 'Real-world practice',
    accent: 'teal',
  },
]

export function getTracks(req, res) {
  return res.json({ tracks: TRACKS })
}
