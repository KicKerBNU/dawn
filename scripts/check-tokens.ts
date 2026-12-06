import { readdirSync, readFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

export interface TokenViolation {
  file: string
  detail: string
}

const classToken = /^(?:[a-z0-9][a-z0-9-]*:)*[a-z][a-z0-9-]*?(?:-\[[^\s"'<>\]]+\])?$/

export function loadSpacing(css: string): Set<string> {
  const values = new Set<string>(['0'])
  for (const match of css.matchAll(/--spacing-\d+\s*:\s*([^;]+);/g)) values.add((match[1] ?? '').trim())
  return values
}

function classTexts(source: string): string[] {
  const regions: string[] = []
  for (const match of source.matchAll(/(?:^|\s):?class="([^"]*)"/g)) regions.push(match[1] ?? '')
  for (const match of source.matchAll(/'([^'\\]*)'|"([^"\\]*)"/g)) {
    const text = match[1] ?? match[2] ?? ''
    const parts = text.split(/\s+/).filter(Boolean)
    if (parts.length > 0 && parts.every((part) => classToken.test(part))) regions.push(text)
  }
  return regions
}

export function findViolations(source: string, file: string, spacing: Set<string>): TokenViolation[] {
  const violations: TokenViolation[] = []
  const seen = new Set<string>()
  for (const text of classTexts(source)) {
    for (const bracket of text.matchAll(/\[([^\]]+)\]/g)) {
      for (const length of (bracket[1] ?? '').matchAll(/(\d*\.?\d+)(rem|px)/g)) {
        const value = `${length[1] ?? ''}${length[2] ?? ''}`
        if (spacing.has(value) || seen.has(value)) continue
        seen.add(value)
        violations.push({
          file,
          detail: `${value} is not a spacing token. The scale ends at 4rem (--spacing-800).`,
        })
      }
    }
  }
  return violations
}

export function scanFiles(files: string[], spacing: Set<string>): TokenViolation[] {
  return files.flatMap((file) => findViolations(readFileSync(file, 'utf8'), file, spacing))
}

function sourceFiles(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) return sourceFiles(full)
    return entry.name.endsWith('.vue') || entry.name.endsWith('.stories.ts') ? [full] : []
  })
}

function printReport(violations: TokenViolation[]) {
  if (violations.length === 0) {
    console.log('PASS token gate')
    return
  }
  console.error('FAIL token gate')
  for (const violation of violations) {
    console.error(`${path.relative(process.cwd(), violation.file)}: ${violation.detail}`)
  }
}

const entry = process.argv[1] ?? ''
if (entry.endsWith('check-tokens.ts')) {
  const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
  const spacing = loadSpacing(readFileSync(path.join(root, 'src/shared/styles/tokens.css'), 'utf8'))
  const violations = scanFiles(sourceFiles(path.join(root, 'src')), spacing)
  printReport(violations)
  process.exit(violations.length === 0 ? 0 : 1)
}
