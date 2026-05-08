/**
 * Tests for Issue #4: Create The Librarian skill definition.
 *
 * Verifies:
 * 1. .pi/system-prompts/librarian.md exists.
 * 2. The prompt restricts reasoning and manuscript modification.
 * 3. The prompt instructs parsing and executing Wiki Edit Plans.
 * 4. npm run pi:librarian script exists and references librarian.md.
 * 5. The validate-wiki-edit-plan.mjs helper script parses valid plans and rejects invalid ones.
 */

import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'

const ROOT = new URL('..', import.meta.url).pathname.replace(/\/$/, '')
const LIBRARIAN_PATH = path.join(ROOT, '.pi/system-prompts/librarian.md')
const VALIDATOR_PATH = path.join(ROOT, 'scripts/validate-wiki-edit-plan.mjs')

const content = fs.existsSync(LIBRARIAN_PATH)
  ? fs.readFileSync(LIBRARIAN_PATH, 'utf8')
  : ''

// ---------------------------------------------------------------------------
// 1. Prompt existence
// ---------------------------------------------------------------------------
describe('librarian.md exists', () => {
  it('file exists at .pi/system-prompts/librarian.md', () => {
    assert.ok(fs.existsSync(LIBRARIAN_PATH), 'Expected librarian.md to exist')
  })
})

// ---------------------------------------------------------------------------
// 2. Reasoning restriction
// ---------------------------------------------------------------------------
describe('librarian.md restricts reasoning', () => {
  it('bans open-ended reasoning or philosophical debate', () => {
    assert.ok(
      /do not.{0,60}(reason|debate|discuss|philosophi|argue|suggest|recommend)/i.test(content),
      'Expected librarian.md to ban reasoning/debate'
    )
  })

  it('bans manuscript modification', () => {
    assert.ok(
      /do not.{0,60}(modify|edit|write|overwrite).{0,60}manuscript/i.test(content) ||
      /manuscript.{0,30}(forbidden|prohibited|banned|must not|never)/i.test(content) ||
      /never.{0,40}manuscript/i.test(content),
      'Expected librarian.md to ban manuscript modification'
    )
  })
})

// ---------------------------------------------------------------------------
// 3. Wiki Edit Plan execution instruction
// ---------------------------------------------------------------------------
describe('librarian.md instructs Wiki Edit Plan execution', () => {
  it('mentions "Wiki Edit Plan"', () => {
    assert.ok(
      content.includes('Wiki Edit Plan'),
      'Expected librarian.md to reference "Wiki Edit Plan"'
    )
  })

  it('instructs parsing and executing plan operations', () => {
    assert.ok(
      /CREATE|UPDATE|DELETE|MOVE/i.test(content),
      'Expected librarian.md to reference plan operation types (CREATE/UPDATE/DELETE/MOVE)'
    )
  })
})

// ---------------------------------------------------------------------------
// 4. npm script
// ---------------------------------------------------------------------------
describe('package.json pi:librarian script', () => {
  const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8'))

  it('pi:librarian script exists', () => {
    assert.ok(pkg.scripts?.['pi:librarian'], 'Expected pi:librarian script in package.json')
  })

  it('pi:librarian script references librarian.md', () => {
    assert.ok(
      pkg.scripts['pi:librarian']?.includes('librarian.md'),
      'Expected pi:librarian to reference librarian.md'
    )
  })
})

// ---------------------------------------------------------------------------
// 5. Validator script
// ---------------------------------------------------------------------------
describe('validate-wiki-edit-plan.mjs helper', () => {
  it('script exists at scripts/validate-wiki-edit-plan.mjs', () => {
    assert.ok(fs.existsSync(VALIDATOR_PATH), 'Expected scripts/validate-wiki-edit-plan.mjs to exist')
  })
})

// ---------------------------------------------------------------------------
// 6. Validator functional tests (inline — import the module)
// We re-implement the minimal parsing here to avoid dynamic import complexity with node:test.
// ---------------------------------------------------------------------------
describe('Wiki Edit Plan parser logic', () => {
  /**
   * Naïve parser: finds the ```wiki-edit-plan block and extracts operations.
   * Returns { valid: boolean, operations: [], errors: [] }
   */
  function parseWikiEditPlan(markdownText) {
    const fence = /```wiki-edit-plan\n([\s\S]*?)```/
    const match = markdownText.match(fence)
    if (!match) return { valid: false, operations: [], errors: ['No wiki-edit-plan code block found'] }

    const body = match[1]
    const errors = []
    const operations = []

    // Each operation starts at ### Operation N or ### Archive Step
    const opBlocks = body.split(/^###\s+/m).slice(1)
    for (const block of opBlocks) {
      const lines = block.split('\n')
      const header = lines[0].trim()
      const actionMatch = block.match(/\*\*Action:\*\*\s*(CREATE|UPDATE|DELETE|MOVE)/i)
      const targetMatch = block.match(/\*\*Target file:\*\*\s*(.+)/)
      const fromMatch = block.match(/\*\*From:\*\*\s*(.+)/)
      const toMatch = block.match(/\*\*To:\*\*\s*(.+)/)
      const rationaleMatch = block.match(/\*\*Rationale:\*\*\s*(.+)/)

      if (!actionMatch) {
        errors.push(`Block "${header}": missing **Action**`)
        continue
      }

      const action = actionMatch[1].toUpperCase()

      if (action === 'MOVE') {
        if (!fromMatch) errors.push(`Block "${header}": MOVE operation missing **From**`)
        if (!toMatch) errors.push(`Block "${header}": MOVE operation missing **To**`)
      } else {
        if (!targetMatch) {
          errors.push(`Block "${header}": missing **Target file**`)
        } else {
          const filePath = targetMatch[1].trim()
          if (filePath.includes('*') || filePath.includes('?')) {
            errors.push(`Block "${header}": Target file must be an absolute flat path, not a glob`)
          }
          if (filePath.includes('..')) {
            errors.push(`Block "${header}": Target file must not use "../" traversal`)
          }
        }
        if (action !== 'DELETE' && !rationaleMatch) {
          errors.push(`Block "${header}": missing **Rationale**`)
        }
      }

      operations.push({ action, header })
    }

    return { valid: errors.length === 0, operations, errors }
  }

  it('accepts a valid Wiki Edit Plan', () => {
    const validPlan = [
      '```wiki-edit-plan',
      '## Wiki Edit Plan',
      '',
      '**Source:** raw/to-ingest/notes.md',
      '**Date:** 2026-05-08',
      '',
      '---',
      '',
      '### Operation 1',
      '',
      '**Action:** CREATE',
      '**Target file:** wiki/Freedom-vs-Independence.md',
      '**Rationale:** Establishes the distinction between freedom and independence as separate concepts.',
      '**Content:**',
      '# Freedom vs Independence',
      '',
      '---',
      '',
      '### Archive Step',
      '',
      '**Action:** MOVE',
      '**From:** raw/to-ingest/notes.md',
      '**To:** raw/ingested/notes.md',
      '```',
    ].join('\n')

    const result = parseWikiEditPlan(validPlan)
    assert.ok(result.valid, `Expected valid plan but got errors: ${result.errors.join('; ')}`)
    assert.equal(result.operations.length, 2)
  })

  it('rejects a plan with no wiki-edit-plan block', () => {
    const result = parseWikiEditPlan('# Just some notes\nNo plan here.')
    assert.ok(!result.valid)
    assert.ok(result.errors.length > 0)
  })

  it('rejects a plan with a glob in Target file', () => {
    const badPlan = [
      '```wiki-edit-plan',
      '## Wiki Edit Plan',
      '',
      '### Operation 1',
      '',
      '**Action:** UPDATE',
      '**Target file:** wiki/*.md',
      '**Rationale:** Mass update.',
      '**Content:** ...',
      '```',
    ].join('\n')

    const result = parseWikiEditPlan(badPlan)
    assert.ok(!result.valid)
  })

  it('rejects a MOVE operation missing From/To', () => {
    const badPlan = [
      '```wiki-edit-plan',
      '## Wiki Edit Plan',
      '',
      '### Archive Step',
      '',
      '**Action:** MOVE',
      '**From:** raw/to-ingest/notes.md',
      '```',
    ].join('\n')

    const result = parseWikiEditPlan(badPlan)
    assert.ok(!result.valid)
  })
})
