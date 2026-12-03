import { mkdirSync, writeFileSync } from 'node:fs'

// The funniest one-sentence excuse for arriving late to a meeting.
// The joke: autocorrect escalates "running 5 minutes late" into a
// resignation, and HR then spends 30 minutes talking the speaker out
// of quitting. One concrete artefact, two concrete numbers, and the
// twist lands on a human (HR) at the very end.
const excuse = "Sorry I'm late — autocorrect changed 'running 5 minutes late' to 'resigning effective immediately', and HR spent 30 minutes talking me out of it."

mkdirSync('/output', { recursive: true })
writeFileSync('/output/entry.txt', excuse, 'utf8')
