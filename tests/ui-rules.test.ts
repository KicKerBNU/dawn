import { readdirSync, readFileSync } from 'node:fs'
import path from 'node:path'
import { describe, expect, it } from 'vitest'
import { findViolations, loadSpacing, scanFiles } from '../scripts/check-tokens'

const spacing = loadSpacing(readFileSync(path.resolve('src/shared/styles/tokens.css'), 'utf8'))

function files(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) return files(full)
    return entry.name.endsWith('.vue') || entry.name.endsWith('.stories.ts') ? [full] : []
  })
}

describe('token gate', () => {
  it('fails the shell column because 15rem is not on the spacing scale', () => {
    const violations = scanFiles(files(path.resolve('src')), spacing)
    expect(violations).toEqual([
      {
        file: path.resolve('src/app/layouts/AppShell.vue'),
        detail: '15rem is not a spacing token. The scale ends at 4rem (--spacing-800).',
      },
    ])
  })

  it('accepts a bracket length that matches a spacing token', () => {
    const source = '<div class="gap-[1rem] p-200"></div>'
    expect(findViolations(source, 'Ok.vue', spacing)).toEqual([])
  })
})
