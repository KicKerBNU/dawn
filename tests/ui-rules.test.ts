import { readdirSync, readFileSync } from 'node:fs'
import path from 'node:path'
import { describe, expect, it } from 'vitest'

function vueFiles(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) return vueFiles(full)
    return entry.name.endsWith('.vue') ? [full] : []
  })
}

describe('shared UI rules', () => {
  it('keeps design-system components on theme tokens', () => {
    const offenders = vueFiles(path.resolve('src/shared/ui')).filter((file) => {
      const source = readFileSync(file, 'utf8')
      return /#[0-9a-fA-F]{3,8}\b/.test(source) || /\[(?:#|rgb|hsl)/.test(source)
    })
    expect(offenders).toEqual([])
  })

  it('uses the shared components for controls outside the design system', () => {
    const roots = [path.resolve('src/domains'), path.resolve('src/app')]
    const offenders = roots.flatMap(vueFiles).filter((file) => {
      const source = readFileSync(file, 'utf8')
      return /<(button|input|textarea|select)(\s|>)/.test(source)
    })
    expect(offenders).toEqual([])
  })
})
