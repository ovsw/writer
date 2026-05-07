# Glossary

- **Wiki File**: A markdown file in `wiki/` that captures background lore, logic, and philosophy. Acts as an atomic unit of knowledge for the system.
  _Avoid_: Concept File, Wiki Page
- **Manuscript File**: A markdown file in `manuscript/` that contains the actual prose intended for the reader. 
- **Context Inclusion**:
  The manual process of explicitly referencing a file (e.g., via `@` mention) to inject it into the AI's context.

- **Grounded Retrieval**:
  The system-driven process of fetching files. Its behavior is strictly persona-dependent:
  - *Reasoner*: Uses semantic search (QMD-style) to discover relevant Wiki concepts during ingestion, conflict resolution, or planning.
  - *Ghostwriter*: Deterministically fetches exact Wiki Files listed in the `wiki_targets` metadata of the Inline Plan. Does *not* perform semantic search. Automatically fetches adjacent manuscript sections (previous/next) if available.
  - *Critic*: Optionally performs retrieval based on targets found in the inline plans of the target files it evaluates.
  _Avoid_: Auto-retrieval
- **Inline Plan**:
  Structured metadata (e.g., `wiki_targets: ["FileA.md"]`) and human-collaborated plain-language instructions placed at the top of a Manuscript File to guide drafting. The Reasoner generates the targets; the Ghostwriter strictly adheres to them.
- **Inbox Raw**: The `inbox_raw/` folder. A holding area for uncurated source files, transcripts, or summaries that need manual selection for the AI to ingest into the Wiki.
  _Avoid_: Inbox
- **The Reasoner**:
  The primary intellectual partner agent. Handles reasoning through concepts, stress-testing the framework, and maintaining the Wiki. Assists the human in deciding where new information belongs. Does not write manuscript prose.
  _Avoid_: Reasoning Session
- **The Ghostwriter**:
  The drafting agent. Generates initial prose for Manuscript Files based on an approved inline plan and grounded retrieval from the Wiki. Focuses purely on writing labor, not executive judgment or wiki maintenance.
  _Avoid_: Drafting Session
- **The Critic**:
  The evaluation agent. Assesses drafts for tone, argument quality, conceptual fit, and adherence to the plan. Delivers critique in the conversation UI but does *not* directly overwrite manuscript files or update the Wiki.
- **System File**: A markdown template (e.g., `SYS_Reasoning.md`) stored in `03_System/` that establishes a broad, persistent persona and operational mode for the duration of a chat session.
- **Agent Skill**: Executable, specialized instructions installed in the project (e.g., via a `.claude/skills/` or `.agents/skills/` directory) that allow a coding agent to perform discrete, complex workflows autonomously within the project boundaries. Distinct from passive markdown templates.
- **Cross-Referencing**: Using plain text alphanumeric IDs (e.g., "See C04S01") within manuscript files instead of hardcoded file links, keeping the Pandoc compilation pipeline simple.
- **Section Numbering**: Sections always start at `S01`, not `S00` (e.g., `C01S01` for the first section of Chapter 1).
- **Manuscript Status**:
  The current operational state of a Manuscript (e.g., `planned`, `drafted`, `critiqued`, `final`). Maintained in the frontmatter. All state transitions must be explicitly approved by the human; agents must never auto-increment status.
- **Footnotes**: Standard markdown footnotes (`[^1]`) used in manuscript files, which Pandoc natively compiles to the end of the document without requiring complex bibliography plugins.
- **Save State**: The practice of making a manual Git commit immediately before delegating a major writing task to the Ghostwriter or Reasoner, providing a safe restore point if the output is undesirable.
- **Reviewer Round-Trip**: The manual process of reading reviewer comments in a compiled Google Doc and applying those changes by hand to the canonical Markdown files, purposely avoiding automated sync to protect the single source of truth.
- **Obsidian**: The primary text editor UI the author uses for reading and navigating the raw Markdown files. IDEs (like Cursor) are used for AI interactions, but Obsidian is the primary human-reading interface.
