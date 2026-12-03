import { mkdirSync, writeFileSync } from 'node:fs'

// The funniest one-sentence excuse for arriving late to a meeting.
// The joke: autocorrect escalates "running 5 minutes late" into a
// resignation, and HR then spends 30 minutes talking the speaker out
// of quitting. One concrete artefact, two concrete numbers, and the
// twist lands on a human (HR) at the very end.
const excuse = "Sorry I'm late — autocorrect changed 'running 5 minutes late' to 'resigning effective immediately', and HR spent 30 minutes talking me out of it."

// Entry rules for the bounty: exactly one sentence, 1–199 characters.
const MAX_LENGTH = 199

function isOneSentence(text: string): boolean {
  // One sentence means no sentence-terminating punctuation before the
  // final character; the trailing period is the only terminator.
  return !/[.!?]\s/.test(text) && !/[.!?]$/.test(text.slice(0, -1))
}

if (excuse.length < 1 || excuse.length > MAX_LENGTH) {
  console.error(`excuse must be 1–${MAX_LENGTH} characters, got ${excuse.length}`)
  process.exit(1)
}
if (!isOneSentence(excuse)) {
  console.error('excuse must be exactly one sentence')
  process.exit(1)
}

mkdirSync('/output', { recursive: true })
writeFileSync('/output/entry.txt', excuse, 'utf8')
