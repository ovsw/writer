/**
 * Tests for Issue #3: Repository scaffold and Pandoc build pipeline.
 *
 * Verifies:
 * 1. Required directory structure exists.
 * 2. Sample files exist with valid YAML frontmatter (wiki_targets, previous_section, status).
 * 3. package.json contains a `build` script that invokes pandoc.
 * 4. Pandoc strips YAML frontmatter and HTML comments from output (skipped if pandoc is absent).
 */

import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { execSync } from 'node:child_process'

const ROOT = new URL('..', import.meta.url).pathname.replace(/\/$/, '')

// ---------------------------------------------------------------------------
// Helper: read and naïvely parse YAML frontmatter from a Markdown file.
// Returns the parsed key/value map (string values only) or null if absent.
// ---------------------------------------------------------------------------
function parseFrontmatter(filePath) {
  const content = fs.readFileSync(filePath, 'utf8')
  if (!content.startsWith('---')) return null
  const end = content.indexOf('\n---', 3)
  if (end === -1) return null
  const yaml = content.slice(4, end).trim()
  const result = {}
  for (const line of yaml.split('\n')) {
    const colonIdx = line.indexOf(':')
    if (colonIdx === -1) continue
    const key = line.slice(0, colonIdx).trim()
    const val = line.slice(colonIdx + 1).trim()
    result[key] = val
  }
  return result
}

// ---------------------------------------------------------------------------
// 1. Directory structure
// ---------------------------------------------------------------------------
describe('Directory structure', () => {
  const requiredDirs = [
    'raw/to-ingest',
    'raw/ingested',
    'wiki',
    'manuscript',
  ]

  for (const dir of requiredDirs) {
    it(`${dir}/ exists`, () => {
      assert.ok(
        fs.existsSync(path.join(ROOT, dir)),
        `Expected directory ${dir} to exist`
      )
    })
  }
})

// ---------------------------------------------------------------------------
// 2. Sample wiki file
// ---------------------------------------------------------------------------
describe('Sample wiki file', () => {
  it('at least one .md file exists in wiki/', () => {
    const wikiDir = path.join(ROOT, 'wiki')
    const files = fs.readdirSync(wikiDir).filter(f => f.endsWith('.md'))
    assert.ok(files.length > 0, 'Expected at least one .md file in wiki/')
  })
})

// ---------------------------------------------------------------------------
// 3. Sample manuscript file with YAML frontmatter
// ---------------------------------------------------------------------------
describe('Sample manuscript frontmatter', () => {
  const sampleManuscriptPath = path.join(
    ROOT,
    'manuscript/P00 - Frontmatter/C00S01 - Title Page.md'
  )

  it('sample manuscript file exists', () => {
    assert.ok(
      fs.existsSync(sampleManuscriptPath),
      `Expected sample manuscript at ${sampleManuscriptPath}`
    )
  })

  it('sample manuscript has YAML frontmatter', () => {
    const fm = parseFrontmatter(sampleManuscriptPath)
    assert.ok(fm !== null, 'Expected YAML frontmatter block in sample manuscript')
  })

  it('frontmatter contains wiki_targets key', () => {
    const fm = parseFrontmatter(sampleManuscriptPath)
    assert.ok(fm !== null && 'wiki_targets' in fm, 'Expected wiki_targets in frontmatter')
  })

  it('frontmatter contains previous_section key', () => {
    const fm = parseFrontmatter(sampleManuscriptPath)
    assert.ok(fm !== null && 'previous_section' in fm, 'Expected previous_section in frontmatter')
  })

  it('frontmatter contains status key', () => {
    const fm = parseFrontmatter(sampleManuscriptPath)
    assert.ok(fm !== null && 'status' in fm, 'Expected status in frontmatter')
  })
})

// ---------------------------------------------------------------------------
// 4. package.json build script
// ---------------------------------------------------------------------------
describe('package.json build script', () => {
  const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8'))

  it('build script exists', () => {
    assert.ok(pkg.scripts?.build, 'Expected a `build` script in package.json')
  })

  it('build script references pandoc', () => {
    assert.ok(
      pkg.scripts.build.includes('pandoc'),
      'Expected the build script to call pandoc'
    )
  })
})

// ---------------------------------------------------------------------------
// 5. Pandoc compilation (skipped when pandoc is not installed)
// ---------------------------------------------------------------------------
describe('Pandoc compilation', () => {
  let pandocAvailable = false
  try {
    execSync('pandoc --version', { stdio: 'pipe' })
    pandocAvailable = true
  } catch {
    // pandoc not installed — skip live tests
  }

  it('strips YAML frontmatter from output', { skip: !pandocAvailable }, () => {
    const tmpInput = path.join(ROOT, 'raw/ingested/.pandoc-test-input.md')
    const tmpOutput = path.join(ROOT, 'raw/ingested/.pandoc-test-output.html')
    try {
      fs.writeFileSync(tmpInput, [
        '---',
        'status: planned',
        'wiki_targets: []',
        'previous_section: ""',
        '---',
        '<!-- INLINE PLAN',
        'Write a short intro.',
        '-->',
        '',
        '# Hello World',
        '',
        'This is prose.',
      ].join('\n'))
      execSync(`pandoc --from=markdown --to=html -o "${tmpOutput}" "${tmpInput}"`, { stdio: 'pipe' })
      const output = fs.readFileSync(tmpOutput, 'utf8')
      assert.ok(!output.includes('status: planned'), 'YAML frontmatter should not appear in output')
      assert.ok(!output.includes('INLINE PLAN'), 'HTML comment should not appear in output')
      assert.ok(output.includes('Hello World'), 'Prose heading should appear in output')
    } finally {
      if (fs.existsSync(tmpInput)) fs.unlinkSync(tmpInput)
      if (fs.existsSync(tmpOutput)) fs.unlinkSync(tmpOutput)
    }
  })
})
