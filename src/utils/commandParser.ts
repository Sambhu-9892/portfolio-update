import { argumentsFor, commandNames, getCommandSpec, resolveCommand } from '../data/commands'
import type { CommandSpec } from '../data/types'

/**
 * ============================================================================
 *  Command parser
 * ============================================================================
 *
 *  Pure functions only — no React, no state, no throwing. Every public
 *  function is total: bad input produces an error object, never an exception,
 *  because this runs directly on what a visitor types.
 */

/** Longest accepted input line. Keeps a pasted file from freezing the parser. */
export const MAX_INPUT_LENGTH = 400

export interface ParsedCommand {
  /** Canonical command name (alias resolved), lower-cased. */
  name: string
  /** Positional arguments, quotes removed. */
  args: string[]
  /** Lower-cased flag arguments, e.g. `-a` from `ls -a`. */
  flags: string[]
  /** The input exactly as typed, for the echoed prompt line. */
  raw: string
}

export interface ParseError {
  ok: false
  message: string
  /** Set when the failure was an unrecognised command name. */
  unknown?: string
}

export type ParseResult = { ok: true; value: ParsedCommand } | ParseError

/**
 * Splits a command line into tokens, honouring single and double quotes.
 * Returns `null` when a quote is never closed.
 */
export function tokenize(input: string): string[] | null {
  const tokens: string[] = []
  let current = ''
  let quote: '"' | "'" | null = null
  let started = false

  for (const char of input) {
    if (quote) {
      if (char === quote) {
        quote = null
      } else {
        current += char
      }
      continue
    }

    if (char === '"' || char === "'") {
      quote = char
      started = true
      continue
    }

    if (/\s/.test(char)) {
      if (started || current) tokens.push(current)
      current = ''
      started = false
      continue
    }

    current += char
  }

  if (quote) return null
  if (started || current) tokens.push(current)

  return tokens
}

/** Parses a raw input line into a command, or explains why it cannot. */
export function parseCommand(input: string): ParseResult {
  const raw = input.trim()

  if (raw.length > MAX_INPUT_LENGTH) {
    return { ok: false, message: `input too long (max ${MAX_INPUT_LENGTH} characters)` }
  }

  const tokens = tokenize(raw)
  if (!tokens) {
    return { ok: false, message: 'unexpected end of input: unclosed quote' }
  }
  if (tokens.length === 0) {
    return { ok: false, message: 'empty command' }
  }

  const [head, ...rest] = tokens
  const name = resolveCommand(head)

  if (!name) {
    return { ok: false, message: `${head}: command not found`, unknown: head }
  }

  const flags: string[] = []
  const args: string[] = []
  for (const token of rest) {
    if (/^--?[a-zA-Z][\w-]*$/.test(token)) flags.push(token.toLowerCase())
    else args.push(token)
  }

  return { ok: true, value: { name, args, flags, raw } }
}

export interface Completion {
  /** The input line after completion was applied. */
  value: string
  /** Every candidate — more than one means the shell should list them. */
  candidates: string[]
  /** True when the completed token is a command, so a trailing space is added. */
  isCommand: boolean
}

/**
 * Tab completion for the whole line.
 *
 * Completes the command name while the caret is still in the first word, and
 * the first argument afterwards (project ids, file names, command names for
 * `man`). Returns `null` when there is nothing to complete.
 */
export function complete(input: string): Completion | null {
  const trailingSpace = /\s$/.test(input)
  const tokens = tokenize(input)

  if (!tokens) return null

  const inFirstWord = tokens.length === 0 || (!trailingSpace && tokens.length === 1)

  if (inFirstWord) {
    const partial = (tokens[0] ?? '').toLowerCase()
    const candidates = commandNames().filter((candidate) => candidate.startsWith(partial))

    if (candidates.length === 0) return null

    if (candidates.length === 1) {
      return { value: `${candidates[0]} `, candidates, isCommand: true }
    }

    // Shared prefix: complete as far as it is unambiguous.
    const shared = longestCommonPrefix(candidates)
    if (shared.length > partial.length) {
      return { value: shared, candidates, isCommand: true }
    }

    return { value: input, candidates, isCommand: true }
  }

  // Second word onwards: complete the first argument of the command.
  const spec: CommandSpec | undefined = getCommandSpec(tokens[0])
  const args = spec ? argumentsFor(spec) : null
  if (!args) return null

  const wordIndex = trailingSpace ? tokens.length : tokens.length - 1
  // Only the argument directly after the command name is completed; deeper
  // positions are left alone rather than guessed at.
  if (wordIndex !== 1) return null

  const partial = (trailingSpace ? '' : (tokens[1] ?? '')).toLowerCase()
  const candidates = args.filter((candidate) => candidate.toLowerCase().startsWith(partial))
  if (candidates.length === 0) return null

  const head = tokens.slice(0, 1).join(' ')
  if (candidates.length === 1) {
    return { value: `${head} ${candidates[0]}`, candidates, isCommand: false }
  }

  const shared = longestCommonPrefix(candidates)
  if (shared.length > partial.length) {
    return { value: `${head} ${shared}`, candidates, isCommand: false }
  }

  return { value: input, candidates, isCommand: false }
}

/** Longest string every candidate starts with. */
export function longestCommonPrefix(values: string[]): string {
  if (values.length === 0) return ''

  let prefix = values[0]
  for (const value of values.slice(1)) {
    while (!value.startsWith(prefix)) {
      prefix = prefix.slice(0, -1)
      if (prefix === '') return ''
    }
  }
  return prefix
}

/**
 * Levenshtein distance, capped by `max` — once the distance is known to exceed
 * `max` the caller stops caring, and this keeps the loop small.
 */
export function editDistance(a: string, b: string, max = 3): number {
  if (a === b) return 0
  if (Math.abs(a.length - b.length) > max) return max + 1

  let previous = Array.from({ length: b.length + 1 }, (_, index) => index)

  for (let i = 1; i <= a.length; i += 1) {
    const current = [i]
    let rowMin = i

    for (let j = 1; j <= b.length; j += 1) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1
      const value = Math.min(current[j - 1] + 1, previous[j] + 1, previous[j - 1] + cost)
      current.push(value)
      if (value < rowMin) rowMin = value
    }

    if (rowMin > max) return max + 1
    previous = current
  }

  return previous[b.length]
}

/**
 * "Did you mean …?" for a mistyped command. Returns `undefined` when nothing
 * is close enough to be worth suggesting.
 */
export function suggestCommand(input: string): string | undefined {
  const candidate = input.toLowerCase()
  let best: { name: string; distance: number } | undefined

  for (const name of commandNames()) {
    const distance = editDistance(candidate, name)
    if (distance <= 2 && (!best || distance < best.distance)) {
      best = { name, distance }
    }
  }

  return best?.name
}
