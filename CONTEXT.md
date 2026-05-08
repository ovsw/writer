# Glossary

- **Wiki File**: A markdown file in `wiki/` that captures background lore, logic, and philosophy. Acts as an atomic unit of knowledge for the system. A single source document can map to many Wiki Files.
  _Avoid_: Concept File, Wiki Page
- **Manuscript File**: A markdown file in `manuscript/` that contains the actual prose intended for the reader. Follows the naming convention `CYSZ - <Section Name>.md`.
- **Part Directory**: A top-level grouping directory within `manuscript/` that contains one or more Chapter Directories (e.g., `P01 - The Unanswered Question`).
- **Chapter Directory**: A subdirectory within a Part Directory that contains the individual Manuscript Files for a specific chapter (e.g., `C01 - The Moment I Asked`). Chapter numbers run sequentially and stay consistent throughout parts (e.g., if Part 1 ends with Chapter 4, Part 2 starts with Chapter 5). The chapter number `C00` is reserved for Frontmatter.
- **Context Inclusion**:
  The manual process of explicitly referencing a file (e.g., via `@` mention) to inject it into the AI's context.

- **Narrative Continuity**:
  The practice of injecting the immediately preceding manuscript section into context while drafting a new section to maintain tone and logical flow. This continuity crosses chapter and part boundaries (e.g., the first section of a new chapter uses the last section of the previous chapter as its previous section).

- **Grounded Retrieval**:
  The system-driven process of fetching files. Its behavior is strictly persona-dependent:
  - *Reasoner*: Uses semantic search (via QMD-style tools, or `rg`/`find` fallbacks) to discover relevant Wiki concepts during ingestion, conflict resolution, or planning.
  - *Ghostwriter*: Deterministically fetches exact files listed in the `wiki_targets` metadata of the Inline Plan, as well as the file listed in `previous_section`. Does *not* perform semantic search. All targets must be defined using full relative paths from the repository root (e.g., `wiki/Concept.md` or `manuscript/.../C01S04 - Title.md`). **The Reasoner must pre-resolve and flatten all conceptual dependencies and exact paths** so the Ghostwriter has all necessary context without needing to chase references or guess directory structures.
  - *Critic*: Optionally performs retrieval based on targets found in the inline plans of the target files it evaluates.
  _Avoid_: Auto-retrieval
- **Manuscript Frontmatter**: Standard YAML frontmatter (between `---` lines) at the absolute top of a Manuscript File. Contains structured metadata necessary for the system to operate (e.g., `wiki_targets`, `status`, `previous_section`). The exact paths for `wiki_targets` and `previous_section` must be explicitly determined as exact relative paths from the repository root by The Reasoner, never guessed by the Ghostwriter. Pandoc compilation scripts automatically strip this out before generating the final output.
- **Inline Plan**:
  A two-part structure placed at the top of a Manuscript File to guide drafting:
  1. The `wiki_targets` array located within the **Manuscript Frontmatter**. The Reasoner must ensure this array contains a fully flattened list of all necessary dependencies.
  2. Human-collaborated plain-language instructions placed immediately beneath the frontmatter, wrapped strictly in an HTML comment (`<!-- INLINE PLAN ... -->`).
  The Reasoner generates the targets and the plan block; the Ghostwriter strictly adheres to them. Pandoc natively ignores the comment during compilation.
- **Wiki Linting**:
  A periodic, user-initiated maintenance process where The Reasoner analyzes the Wiki for health issues (e.g., contradictions, orphan pages, missing cross-references, stale claims). Operates as an explicit AI diagnostic pass, generating suggestions that must be translated into an approved Wiki Edit Plan rather than being applied autonomously.
- **Wiki Edit Plan**:
  An intermediate markdown file (e.g., generated in `raw/to-ingest/`) produced collaboratively by the human and The Reasoner. It explicitly details which atomic Wiki Files should be created, updated, or modified from a source or discussion. It contains the exact text modifications and serves as an auditable blueprint that The Librarian blindly executes.
  _Avoid_: Ingestion Plan, Wiki Changeset
- **Raw Sources**: The `raw/to-ingest/` folder. A holding area for uncurated source files, transcripts, or summaries that need manual selection for the AI to ingest into the Wiki.
  _Avoid_: Inbox, 04_Inbox, Inbox Raw, inbox_raw/
- **Ingested Sources**: The `raw/ingested/` folder. The archive destination for files from `raw/to-ingest/` after The Librarian successfully executes a Wiki Edit Plan.
- **The Reasoner**:
  The primary intellectual partner agent. Handles reasoning through concepts, stress-testing the framework, and maintaining the Wiki. Assists the human in deciding where new information belongs and generates a **Wiki Edit Plan**. Does not write manuscript prose or directly execute file edits to the Wiki.
  _Avoid_: Reasoning Session
- **The Librarian**:
  The execution agent for knowledge management. Its sole responsibility is to mechanically execute the file operations defined in an approved **Wiki Edit Plan** (creating/updating Wiki Files, moving raw sources to the archive). It does not engage in debate or reasoning.
- **The Ghostwriter**:
  The drafting agent. Generates initial prose and applies approved revisions to Manuscript Files based on an approved inline plan and grounded retrieval from the Wiki. Focuses purely on writing labor, not executive judgment or wiki maintenance.
  _Avoid_: Drafting Session
- **The Critic**:
  The evaluation agent. Assesses drafts for tone, argument quality, conceptual fit, and adherence to the plan. Delivers critique in the conversation UI but does *not* directly overwrite manuscript files or update the Wiki. If it detects a contradiction between the draft and the Wiki, it must raise a `FRAMEWORK_CONFLICT` flag rather than suggesting prose fixes.
- **Framework Conflict**: A conceptual discrepancy identified during either the ingestion of new source material (by The Reasoner) or the review of a manuscript draft (by The Critic) that contradicts the existing Wiki. When raised, the current workflow halts. Resolution of these conflicts must be explicitly handled by switching to The Reasoner to generate a new Wiki Edit Plan, updating the Wiki before the original writing task can resume.
- **System Prompt**: A markdown file located in `.pi/system-prompts/` (e.g., `reasoner.md`, `ghostwriter.md`, `critic.md`) that establishes the strict behavioral boundaries, access limits, and operational mode for a given agent persona. Invoked via npm scripts (e.g., `npm run pi:ghostwriter`).
- **Agent Skill**: Executable, specialized instructions installed in the project (e.g., via a `.claude/skills/` or `.agents/skills/` directory) that allow a coding agent to perform discrete, complex workflows autonomously within the project boundaries. Distinct from passive markdown templates.
- **Cross-Referencing**: Using plain text alphanumeric IDs (e.g., "See C04S01") within manuscript files instead of hardcoded file links, keeping the Pandoc compilation pipeline simple.
- **Section Numbering**: Sections always start at `S01`, not `S00` (e.g., `C01S01` for the first section of Chapter 1). Section numbers reset for each chapter.
- **Manuscript Status**:
  The current operational state of a Manuscript (e.g., `planned`, `drafted`, `critiqued`, `final`). Maintained in the frontmatter. All state transitions must be explicitly approved by the human; agents must never auto-increment status.
- **Compilation**: The entirely manual process of generating the final output document (e.g., via `npm run build`), which uses Pandoc to stitch together the Manuscript Files and automatically strips out the Manuscript Frontmatter. Agents do not trigger compilation automatically.
- **Save State**: The practice of making a manual Git commit immediately before delegating a major writing task to the Ghostwriter or Reasoner, providing a safe restore point if the output is undesirable.
- **Reviewer Round-Trip**: The manual process of reading reviewer comments in a compiled Google Doc and applying those changes by hand to the canonical Markdown files, purposely avoiding automated sync to protect the single source of truth.
- **Update Manuscript**: The explicit instruction from the human command to the Ghostwriter (or an equivalent execution agent) to apply the Critic's approved revisions to the Manuscript File, guided by a **Manuscript Revision Plan**. The Critic never applies these changes itself.
- **Manuscript Revision Plan**:
  A structured artifact generated by the Critic after a debate with the human. It clearly isolates and summarizes the exact, human-approved revisions to be made to a Manuscript File. The Ghostwriter reads this plan to execute the changes, preventing it from making unapproved, sweeping edits.
