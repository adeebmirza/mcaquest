// Topic-wise study notes. Each topic's markdown lives in ./content/<topicId>.md.
// import.meta.glob matches only files that exist, so the app works while content
// is still being authored and picks up new files via HMR. Loaders are lazy, so
// each note's markdown is split into its own chunk and fetched on demand.
// Notes are shared across exams wherever the topic id matches.
const modules = import.meta.glob('./content/*.md', { query: '?raw', import: 'default' }) as Record<string, () => Promise<string>>

const LOADERS: Record<string, () => Promise<string>> = {}
for (const [path, loader] of Object.entries(modules)) {
  const id = path.split('/').pop()!.replace(/\.md$/, '')
  LOADERS[id] = loader
}

export const NOTE_TOPIC_IDS = Object.keys(LOADERS)
export const hasNotes = (topicId: string) => topicId in LOADERS
export const loadNote = async (topicId: string): Promise<string | null> => {
  const loader = LOADERS[topicId]
  return loader ? loader() : null
}