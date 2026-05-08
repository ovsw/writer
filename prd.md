## Problem Statement

The problem that the user is facing, from the user's perspective.

The current system relies heavily on manual context retrieval, mental tracking of conceptual drift, and constant manual file updates. Writing a heavily structured, rigorously consistent philosophical framework exceeds the working memory of the author and standard AI context limits. It leads to knowledge degradation (hallucinations, contradictions) and administrative paralysis as managing the context blocks the actual productive conceptual work. We need an AI-powered "cognitive exoskeleton" that separates accumulating knowledge from drafting copy.

## Solution

The objective is to implement a new monorepo architecture bridging two systems: a resilient unstructured "Wiki" accumulating compounding atomic concepts (The LLM Wiki pattern), and the structured text output "Manuscript" using the Wiki for grounded copy generation. 

This must separate AI duties into three specialized distinct intellectual personas (Reasoner, Ghostwriter, Critic) and one mechanical persona (Librarian), fully governed by Human-in-the-Loop decision making, precise metadata-driven context targeting, state tracking via frontmatter, and strict workflow modalities, prioritizing plain-text edit planning and isolated execution. 

## User Stories

1. As an author, I want a unified monorepo for raw inputs, atomic wiki concepts, and manuscript files so that grounded retrieval occurs against local, controlled, immutable state.
2. As an author, I want to use `raw/to-ingest` and `raw/ingested` directories, so that I can visibly curate and audit the source material ingestion pipeline.
3. As an author, I want the system to preserve single concepts in atomic Markdown wiki files, so that semantic targeting is precise and context limits aren't bloated.
4. As an author, I want to invoke The Reasoner to analyze a raw source and compare it to the existing Wiki, so that I can figure out where the information goes and what it breaks.
5. As an author, I want The Reasoner to generate a plain-text Wiki Edit Plan, so that I can review and approve it before any files are permanently destroyed or altered.
6. As an author, I want The Librarian to mechanically execute approved Wiki Edit Plans, so that I don't have to manually edit the Markdown files myself.
7. As an author, I want the system to forcefully halt when discovering theoretical contradictions or Framework Conflicts, so that the Reasoner never silently papers over my framework structure.
8. As an author, I want to use The Reasoner to draft an Inline Plan in the Manuscript Frontmatter (YAML) and semantic HTML comment block, so that the Ghostwriter receives a deterministic, zero-guess blueprint.
9. As an author, I want the Ghostwriter to read `wiki_targets` and `previous_section` from YAML to assemble its context window, so that it consistently builds narrative continuity and accurate terminology.
10. As an author, I want the Manuscript files to internally track their structure (e.g. `status: planned`, `drafted`, `critiqued`) inside YAML, so I know exactly where each section is in its lifecycle without a disjointed tracking system.
11. As an author, I want to debate tone, logic, and alignment with The Critic via the chat interface rather than in-file comments or immediate overwrites, so my manuscript file remains perfectly clean of meta-commentary.
12. As an author, I want The Critic to generate a Manuscript Revision Plan for approved changes, so that I can safely hand off explicit, tightly scoped copy edits to The Ghostwriter.
13. As an author, I want my agent skills to be split into distinct personas (Reasoner, Critic, Ghostwriter, Librarian), so that each agent acts within strict behavioral and technical boundaries.
14. As an author, I want to maintain the system state using normal `git` commit functionality, so that if the AI execution hallucinated sweeping destructions, I can rollback trivially.

## Implementation Decisions

- Monorepo folder struct needs ensuring natively: `raw/to-ingest/`, `raw/ingested/`, `wiki/`, `manuscript/`.
- File naming needs formalizing on disk: `manuscript/PX - <Part Name>/CY - <Chapter Name>/CYSZ - <Section Name>.md`.
- No reliance on large vector DBs for execution in Day 1: we assume qmd/rg/grep semantic tooling inside the agent loop is satisfactory for reasoning.
- Development of at least four custom system-prompts mapping to personas for Pi/Agent integrations.
- Formal YAML frontmatter definition established for Manuscript files: required keys `wiki_targets`, `previous_section`, `status`.
- Manuscript inline plan formatting formalised to `<!-- INLINE PLAN ... -->` block immediately proceeding the frontmatter.
- Librarian needs a "Skill"/agent definition constraining it specifically around atomic file I/O operations and folder movement, banning reasoning output.
- All automation must adhere strictly to gating flags. File status logic relies on human modification; agent modifications must prompt before executing frontmatter edits.
- Formal artifact formats established for Wiki Edit Plan and Manuscript Revision Plan to ensure standard schema transfer between Agents.
- The build process must support Pandoc compiling the structured, deep file tree while stripping the Frontmatter and ignoring the HTML comment artifacts.
- Modality boundaries require setup to ensure The Ghostwriter cannot execute Librarian operations if they detect concept errors, requiring context switching tools.


## Testing Decisions

- A good test verifies the strict execution gating and schema adherence without brittle assertions on AI output prose.
- Testing should cover the file operation mechanisms (The Librarian correctly moves file X, reads plan Y).
- Prior art: mock repositories validating `rg` search logic, frontmatter parsing checks via JS/node, Pandoc compilation output checks (e.g. verifying HTML comments and YAML don't leak).
- Test suite specifically to assert the Ghostwriter fails quickly or correctly requests help when `wiki_targets` references non-existent files.


## Out of Scope

- An automated external web-dashboard or secondary tracking SaaS. Sticking closely to Git/Frontmatter.
- Completely detached custom UI for conflict resolution (all interaction assumes the CLI/Terminal/Pi chat).
- Direct Google Docs integration for bi-directional live sync. (Manual round-trips only).
- RAG embeddings as a service abstraction outside of QMD/CLI tools. It is local string and local binary vector lookup only.

## Further Notes

The success condition is whether the cognitive load of cross-referencing and maintaining wiki knowledge drops drastically, allowing the human to focus almost exclusively on defining the framework and reviewing output.
