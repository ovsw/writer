#!/usr/bin/env node
/**
 * validate-wiki-edit-plan.mjs
 *
 * Validates a Wiki Edit Plan file against the required schema. This utility
 * proves that a generated plan is well-formed before handing it to The Librarian.
 *
 * Usage:
 *   node scripts/validate-wiki-edit-plan.mjs <path-to-plan.md>
 *
 * Exit codes:
 *   0 — valid plan
 *   1 — invalid plan (errors printed to stderr)
 *   2 — usage error
 */

import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

// ---------------------------------------------------------------------------
// Parser
// ---------------------------------------------------------------------------

/**
 * Parses and validates a Wiki Edit Plan from a Markdown string.
 *
 * @param {string} markdownText  Full text of the markdown file.
 * @returns {{ valid: boolean, operations: Array<{action: string, header: string}>, errors: string[] }}
 */
export function parseWikiEditPlan(markdownText) {
  const fence = /```wiki-edit-plan\n([\s\S]*?)```/
  const match = markdownText.match(fence)

  if (!match) {
    return {
      valid: false,
      operations: [],
      errors: ['No wiki-edit-plan code block found. Expected a fenced ```wiki-edit-plan block.'],
    }
  }

  const body = match[1]
  const errors = []
  const operations = []

  // Split into operation blocks by ### heading
  const opBlocks = body.split(/^###\s+/m).slice(1)

  if (opBlocks.length === 0) {
    errors.push('Wiki Edit Plan contains no ### Operation or ### Archive Step blocks.')
    return { valid: false, operations, errors }
  }

  for (const block of opBlocks) {
    const lines = block.split('\n')
    const header = lines[0].trim()

    const actionMatch = block.match(/\*\*Action:\*\*\s*(CREATE|UPDATE|DELETE|MOVE)/i)

    if (!actionMatch) {
      errors.push(`Block "${header}": missing or invalid **Action** (must be CREATE, UPDATE, DELETE, or MOVE)`)
      continue
    }

    const action = actionMatch[1].toUpperCase()
    operations.push({ action, header })

    if (action === 'MOVE') {
      const fromMatch = block.match(/\*\*From:\*\*\s*(\S+)/)
      const toMatch = block.match(/\*\*To:\*\*\s*(\S+)/)
      if (!fromMatch) errors.push(`Block "${header}": MOVE operation missing **From** path`)
      if (!toMatch) errors.push(`Block "${header}": MOVE operation missing **To** path`)
    } else {
      const targetMatch = block.match(/\*\*Target file:\*\*\s*(\S+)/)
      if (!targetMatch) {
        errors.push(`Block "${header}": missing **Target file**`)
      } else {
        const filePath = targetMatch[1].trim()
        // Path must be an explicit flat relative path — no globs, no ".." traversal
        if (filePath.includes('*') || filePath.includes('?')) {
          errors.push(`Block "${header}": Target file must be an explicit flat path, not a glob (got: ${filePath})`)
        }
        if (filePath.includes('..')) {
          errors.push(`Block "${header}": Target file must not use "../" directory traversal (got: ${filePath})`)
        }
        // Must start with a known top-level directory
        const allowedRoots = ['wiki/', 'raw/']
        if (!allowedRoots.some(r => filePath.startsWith(r))) {
          errors.push(`Block "${header}": Target file must start with wiki/ or raw/ (got: ${filePath}). The Librarian cannot operate on manuscript/ files.`)
        }
      }

      if (action !== 'DELETE') {
        const rationaleMatch = block.match(/\*\*Rationale:\*\*\s*(.+)/)
        if (!rationaleMatch) {
          errors.push(`Block "${header}": missing **Rationale**`)
        }
      }
    }
  }

  return { valid: errors.length === 0, operations, errors }
}

// ---------------------------------------------------------------------------
// CLI entry point
// ---------------------------------------------------------------------------

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const filePath = process.argv[2]

  if (!filePath) {
    process.stderr.write('Usage: node scripts/validate-wiki-edit-plan.mjs <path-to-plan.md>\n')
    process.exit(2)
  }

  const absPath = path.resolve(filePath)

  if (!fs.existsSync(absPath)) {
    process.stderr.write(`Error: File not found: ${absPath}\n`)
    process.exit(2)
  }

  const text = fs.readFileSync(absPath, 'utf8')
  const result = parseWikiEditPlan(text)

  if (result.valid) {
    process.stdout.write(`✅ Valid Wiki Edit Plan\n`)
    process.stdout.write(`   Operations: ${result.operations.map(o => `${o.action} (${o.header})`).join(', ')}\n`)
    process.exit(0)
  } else {
    process.stderr.write(`❌ Invalid Wiki Edit Plan\n\nErrors:\n`)
    for (const err of result.errors) {
      process.stderr.write(`  - ${err}\n`)
    }
    process.exit(1)
  }
}
