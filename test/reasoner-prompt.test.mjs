/**
 * Tests for Issue #5: Updated .pi/system-prompts/reasoner.md.
 *
 * Verifies:
 * 1. The file exists.
 * 2. It instructs generating a Wiki Edit Plan (not directly writing files).
 * 3. It explicitly halts on Framework Conflicts.
 * 4. It mandates pre-computing absolute flat file paths for wiki_targets.
 * 5. It instructs drafting Inline Plans in manuscript frontmatter/comment blocks.
 */

import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'

const ROOT = new URL('..', import.meta.url).pathname.replace(/\/$/, '')
const REASONER_PATH = path.join(ROOT, '.pi/system-prompts/reasoner.md')

const content = fs.existsSync(REASONER_PATH)
  ? fs.readFileSync(REASONER_PATH, 'utf8')
  : ''

describe('reasoner.md exists', () => {
  it('file exists at .pi/system-prompts/reasoner.md', () => {
    assert.ok(fs.existsSync(REASONER_PATH), 'Expected reasoner.md to exist')
  })
})

describe('reasoner.md Wiki Edit Plan instruction', () => {
  it('mentions "Wiki Edit Plan"', () => {
    assert.ok(
      content.includes('Wiki Edit Plan'),
      'Expected reasoner.md to reference "Wiki Edit Plan"'
    )
  })

  it('instructs generating a Wiki Edit Plan rather than writing files directly', () => {
    // Should mention generating/producing/outputting the plan
    assert.ok(
      /generate|produce|output|create.{0,40}Wiki Edit Plan/i.test(content),
      'Expected reasoner.md to instruct generating a Wiki Edit Plan'
    )
  })
})

describe('reasoner.md Framework Conflict handling', () => {
  it('mentions "Framework Conflict"', () => {
    assert.ok(
      /framework.{0,10}conflict/i.test(content),
      'Expected reasoner.md to reference Framework Conflict'
    )
  })

  it('instructs halting on Framework Conflicts', () => {
    assert.ok(
      /halt|stop|do not proceed|refuse|reject/i.test(content),
      'Expected reasoner.md to instruct halting on Framework Conflicts'
    )
  })
})

describe('reasoner.md wiki_targets path requirement', () => {
  it('mentions wiki_targets', () => {
    assert.ok(
      content.includes('wiki_targets'),
      'Expected reasoner.md to reference wiki_targets'
    )
  })

  it('mandates absolute or full relative paths for wiki_targets', () => {
    assert.ok(
      /absolute|full.{0,20}path|exact.{0,20}path|flat.{0,20}path/i.test(content),
      'Expected reasoner.md to mandate absolute/full paths for wiki_targets'
    )
  })
})

describe('reasoner.md Inline Plan drafting', () => {
  it('references INLINE PLAN comment block', () => {
    assert.ok(
      content.includes('INLINE PLAN'),
      'Expected reasoner.md to reference the INLINE PLAN comment block'
    )
  })

  it('instructs placing the Inline Plan in the manuscript file', () => {
    assert.ok(
      /frontmatter|manuscript.{0,40}comment|comment.{0,40}block/i.test(content),
      'Expected reasoner.md to instruct placing the Inline Plan in manuscript frontmatter/comment'
    )
  })
})
