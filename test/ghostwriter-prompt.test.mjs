/**
 * Tests for Issue #6: Updated .pi/system-prompts/ghostwriter.md
 *
 * Verifies:
 * 1. The file exists.
 * 2. It instructs strict adherence to YAML frontmatter wiki_targets for context.
 * 3. It has explicit restriction against meta-commentary inside manuscript blocks.
 * 4. It instructs halting and seeking user validation on broken/missing wiki_targets paths.
 */

import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'

const ROOT = new URL('..', import.meta.url).pathname.replace(/\/$/, '')
const GW_PATH = path.join(ROOT, '.pi/system-prompts/ghostwriter.md')

const content = fs.existsSync(GW_PATH)
  ? fs.readFileSync(GW_PATH, 'utf8')
  : ''

describe('ghostwriter.md exists', () => {
  it('file exists at .pi/system-prompts/ghostwriter.md', () => {
    assert.ok(fs.existsSync(GW_PATH), 'Expected ghostwriter.md to exist')
  })
})

describe('ghostwriter.md wiki_targets adherence', () => {
  it('references wiki_targets', () => {
    assert.ok(content.includes('wiki_targets'), 'Expected ghostwriter.md to reference wiki_targets')
  })

  it('instructs reading wiki_targets from frontmatter', () => {
    assert.ok(
      /frontmatter|yaml.{0,30}wiki_targets|wiki_targets.{0,30}frontmatter/i.test(content),
      'Expected ghostwriter.md to instruct reading wiki_targets from YAML frontmatter'
    )
  })

  it('references previous_section', () => {
    assert.ok(
      content.includes('previous_section'),
      'Expected ghostwriter.md to reference previous_section'
    )
  })
})

describe('ghostwriter.md meta-commentary restriction', () => {
  it('restricts writing meta-commentary into manuscript', () => {
    assert.ok(
      /do not.{0,60}(meta|comment|commenta|inline plan|plan|remark).{0,60}(manuscript|file|prose)/i.test(content) ||
      /(meta|commenta).{0,20}(not allowed|banned|prohibited|forbidden|must not|never)/i.test(content) ||
      /never.{0,40}(meta|inline plan|comment).{0,40}(manuscript|file|prose)/i.test(content),
      'Expected ghostwriter.md to restrict writing meta-commentary into manuscript files'
    )
  })
})

describe('ghostwriter.md broken path handling', () => {
  it('instructs halting on missing or broken wiki_targets paths', () => {
    assert.ok(
      /missing|broken|not found|404|does not exist|cannot find/i.test(content),
      'Expected ghostwriter.md to address missing/broken wiki_targets paths'
    )
  })

  it('instructs seeking user validation on broken paths', () => {
    assert.ok(
      /halt|stop|alert|notify|ask|seek|report.{0,40}(user|human)/i.test(content),
      'Expected ghostwriter.md to instruct halting and alerting the user on broken paths'
    )
  })
})
