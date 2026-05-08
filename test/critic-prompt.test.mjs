/**
 * Tests for Issue #7: .pi/system-prompts/critic.md creation.
 *
 * Verifies:
 * 1. The file exists at the expected path.
 * 2. The file bans automated file write operations on manuscript text.
 * 3. The file defines the Manuscript Revision Plan output format.
 * 4. The npm run pi:critic script references critic.md.
 */

import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'

const ROOT = new URL('..', import.meta.url).pathname.replace(/\/$/, '')
const CRITIC_PATH = path.join(ROOT, '.pi/system-prompts/critic.md')

let content = ''
try {
  content = fs.readFileSync(CRITIC_PATH, 'utf8')
} catch {
  // file missing — tests will fail naturally
}

describe('critic.md exists', () => {
  it('file exists at .pi/system-prompts/critic.md', () => {
    assert.ok(
      fs.existsSync(CRITIC_PATH),
      'Expected .pi/system-prompts/critic.md to exist'
    )
  })
})

describe('critic.md bans file writes', () => {
  it('contains explicit ban on file write operations', () => {
    const banned = /do not.{0,60}(write|edit|overwrite|modify).{0,60}(file|manuscript)/i
    assert.ok(
      banned.test(content),
      'Expected critic.md to contain an explicit ban on writing/editing manuscript files'
    )
  })
})

describe('critic.md defines Manuscript Revision Plan', () => {
  it('mentions "Manuscript Revision Plan"', () => {
    assert.ok(
      content.includes('Manuscript Revision Plan'),
      'Expected critic.md to reference "Manuscript Revision Plan"'
    )
  })

  it('defines the output schema/format for the Manuscript Revision Plan', () => {
    // The prompt must define the format — look for structural markers like headings,
    // numbered lists, or field names that constitute the plan schema.
    const schemaMarkers = [
      /file.*path/i,
      /revision|change/i,
      /rationale|reason/i,
    ]
    for (const marker of schemaMarkers) {
      assert.ok(
        marker.test(content),
        `Expected critic.md to define plan schema (missing: ${marker})`
      )
    }
  })
})

describe('package.json pi:critic script', () => {
  const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8'))

  it('pi:critic script exists', () => {
    assert.ok(pkg.scripts?.['pi:critic'], 'Expected pi:critic script in package.json')
  })

  it('pi:critic script references critic.md', () => {
    assert.ok(
      pkg.scripts['pi:critic']?.includes('critic.md'),
      'Expected pi:critic script to reference critic.md'
    )
  })
})
