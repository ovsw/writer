# Project Context: Problem Statement & Goal

## **The Problem: Cognitive Overload & Context Decay**

Writing a rigorously consistent, framework-driven philosophical book exceeds the working memory of both human authors and AI models. When relying on standard AI workflows, two major points of failure occur:

1. **Knowledge Degradation:** As new notes are ingested or ideas evolve, nuanced definitions drift. AI context windows become bloated with irrelevant text, causing the AI to hallucinate or introduce logical contradictions into the philosophical framework.
2. **Administrative Paralysis:** The author becomes bogged down by the busywork of cross-referencing concepts, updating definitions across multiple chapters, and manually retrieving context for the AI, leaving little cognitive bandwidth for high-level reasoning and creative decision-making.

## **The Goal: The Cognitive Exoskeleton**

The objective is to build an AI-powered workspace that acts as a cognitive exoskeleton. It must seamlessly separate the _compounding of knowledge_ (the Wiki) from the _generation of output_ (the Manuscript) while keeping the human author strictly in the loop as the executive arbiter.

Specifically, the system aims to:

1. **Accumulate Knowledge Persistently:** Provide a mechanism where raw thoughts and transcripts are systematically ingested, vetted for contradictions, and permanently filed into an atomic, easily searchable knowledge base.
2. **Offload Administrative Labor:** Delegate semantic search, file updates, narrative continuity checks, and initial prose drafting to specialized AI personas (the Reasoner and the Ghostwriter).
3. **Enhance Critical Reasoning:** Use dedicated AI personas (the Reasoning Partner and the Critic) as adversarial peers to stress-test logical frameworks and grade drafts against explicit plans.
4. **Preserve Human Authority:** Guarantee that the AI never makes autonomous philosophical choices. The system handles the bookkeeping and synthesis, but every conceptual update, structural plan, and manuscript revision requires explicit human approval.

# System Architecture: Shared Understanding

## Core Idea

This project combines two closely related but distinct systems inside a single monorepo:

1. A **knowledge base / wiki** that stores the framework’s concepts, entities, definitions, distinctions, and relationships.
2. A **book manuscript system** that uses that knowledge base as grounded source material for planning, drafting, and critique.

The knowledge-base side of the project is an adapted implementation of **Andrej Karpathy’s LLM Wiki concept**: instead of relying on raw-document retrieval every time, the system incrementally builds and maintains a persistent, structured Markdown wiki that accumulates synthesized knowledge over time.

The manuscript side is a separate but connected system that uses the wiki as grounding when generating and refining book copy.

---

## 1. Monorepo Structure

The project lives in a single repository.

It contains, at minimum:

- `raw/to-ingest/` for uncurated source documents pending ingestion
- `raw/ingested/` for archived source documents that have been ingested
- `wiki/` for atomic concept files
- `manuscript/` for the book files, organized by part/chapter/section
- shared configuration, prompts, scripts, and logs

This is a **monorepo** because the manuscript depends directly on the wiki for grounding, and keeping both systems together simplifies tooling, search, and controlled access.

---

## 2. Knowledge Base Model

The wiki follows the **LLM Wiki** pattern rather than ordinary query-time RAG.

That means:

- raw source documents remain immutable
- the AI reads sources one at a time
- the AI updates a persistent Markdown wiki
- the wiki becomes the compounding knowledge layer between raw material and later reasoning/writing

The wiki is made of **atomic Markdown files**, not large consolidated concept documents. Each distinct concept or tightly bounded concept-unit gets its own file where possible.

This was chosen for:

- better retrieval precision
- safer AI edits
- lower context pollution
- clearer concept boundaries

### Wiki Maintenance (Linting)

To keep the wiki healthy as it grows, a periodic, AI-assisted **linting pass** is used based on Andrej Karpathy's LLM Wiki specifications. 
This process is **not automatic**; it is initiated explicitly by the user, likely as an Agent Skill executed by The Reasoner.

The linting pass involves The Reasoner health-checking the wiki by identifying:
- contradictions between Wiki Files
- stale claims that newer ingested sources have superseded
- orphan files with no inbound links
- important domain concepts mentioned but lacking their own dedicated Wiki File
- missing cross-references
- data gaps requiring additional research or sources

The Reasoner acts as a diagnostic consultant, suggesting corrections and questions to investigate, but all structural or conceptual maintenance requires a resulting **Wiki Edit Plan** and human approval before execution.

---

## 3. Source Ingestion Workflow

Source ingestion is **manual and curated**, not automatic.

The user may place many files in the inbox, but no agent should automatically process them in bulk. Each source is intentionally selected and explicitly processed one by one through the agent.

The ingestion workflow is:

1. User selects a specific source file to process and invokes The Reasoner.
2. The Reasoner reads the source and uses semantic search on the existing wiki to determine where the new information belongs and what existing files it affects.
3. The Reasoner collaboratively produces a **Wiki Edit Plan** with the human.
4. Any proposed changes within the Wiki Edit Plan require human review and approval.
5. Once approved, The Librarian executes the Wiki Edit Plan mechanically.
6. The Librarian moves the source file from `raw/to-ingest/` to `raw/ingested/` and the action is recorded in a log.

Both mechanisms are used:

- **directory moves** for quick visual status inspection
- **log.md** (or equivalent) for traceability, history, and recovery

---

## 4. Discovery and Search

The system relies on tooling around the wiki rather than relying only on a hand-maintained index.

The architecture mandates using a **QMD-style search layer**, specifically leveraging implementations like [Jamie Quint's QMD (Query Markdown)](https://github.com/jamiequint/qmd). This semantic retrieval layer allows the AI to perform vector-based discovery over the atomic Wiki files without needing to parse the entire directory structure manually.

*Current Implementation Note:* Until QMD is locally integrated into the agent toolset, The Reasoner must simulate discovery using standard shell text-search utilities (e.g., `rg`, `find`, `grep`) combined with manual file reading.

The search system exists to help the agent:
- find relevant atomic wiki files
- avoid duplication
- understand where new information fits
- retrieve the right grounding for writing tasks

---

## 5. Compute and Tooling

The orchestration layer is centered on the **Pi Agent** ecosystem because it is extensible through prompts, skills, extensions, tools, commands, and interaction patterns.

The system is intended to use strong cloud models rather than local models by default, prioritizing ease of setup and maintenance over local execution.

The architecture assumes carefully designed **system-prompt restrictions** and scoped file access, rather than starting with hard code-level RBAC from day one. If empirical failures appear later, stricter enforcement can be introduced then.

---

## 6. The Agents: Three Intellectual, One Mechanical

The system uses four specialized AI agents, split into two categories based on their agency and responsibilities: three "intellectual personas" and one "mechanical executor".

### 1. The Reasoner (Intellectual Persona)

The Reasoner is the primary intellectual partner.

Its responsibilities include:

- reasoning through concepts
- debating definitions and distinctions
- stress-testing the framework
- helping determine where new information belongs in the wiki
- helping determine how new information affects existing wiki files
- synthesizing planning outputs for manuscript sections

### 2. The Ghostwriter (Intellectual Persona)

The Ghostwriter’s job is to generate initial prose drafts for manuscript sections based on an approved inline plan and grounded retrieval from the wiki.

It handles writing labor, not executive judgment.

### 3. The Critic (Intellectual Persona)

The Critic evaluates drafts, including not only tone and style but also argument quality, conceptual fit, and whether the prose fulfills the plan.

It may reason deeply and challenge the content, but it does **not** update the wiki directly.

### 4. The Librarian (Mechanical Executor)

The Librarian is the execution agent for knowledge management. 

Its sole responsibility is to mechanically execute file operations defined in an approved Wiki Edit Plan (e.g., creating/updating Wiki Files, moving raw sources to the archive). It does not engage in debate, reasoning, or content generation.

---

## 7. Human-in-the-Loop Mandate

This system is not intended to replace the human author.

Its purpose is to maximize the author’s limited cognitive resources by delegating labor, not decision-making.

The AI may:

- act as memory
- maintain files
- retrieve context
- draft copy
- critique reasoning
- surface contradictions
- serve as a thinking partner

But it must **not** make autonomous executive decisions about:

- resolving conceptual conflicts
- redefining the framework
- deciding final manuscript direction
- deciding how contradictions are settled

Those decisions remain with the human.

This is a foundational architectural rule of the whole system.

---

## 8. Contradictions and Conflict Handling

When ingestion surfaces a contradiction between new material and the existing wiki, the system follows a strict **human-in-the-loop conflict resolution** model.

The correct behavior is:

- the agent halts
- it flags the contradiction
- it refuses to autonomously resolve the conceptual conflict
- the human decides what to do

The same principle applies when the Critic exposes issues that imply upstream framework revisions: those revisions are not handled automatically by the writing personas.

---

## 9. Manuscript File Structure

The manuscript is stored in granular files, grouped by part and chapter directories with descriptive slugs, using the structure:

`manuscript/PX - <Part Name>/CY - <Chapter Name>/CYSZ - <Section Name>.md`

For example: `manuscript/P01 - The Unanswered Question/C04 - What If We Had the Answer/C04S03 - The Conversations You've Never Had.md`

Granularity is deliberate because it:

- keeps context windows smaller
- makes planning and drafting more targeted
- improves continuity control
- reduces accidental broad edits

---

## 10. Planning Model for Manuscript Sections

Each manuscript file contains an **inline plan** at the top.

This plan is not purely human-written; it is a **collaborative output** produced through interaction between the human and the Reasoner.

The plan format is hybrid:

- structured metadata for determinism within **YAML frontmatter** (`---`): a `wiki_targets: ["wiki/ConceptA.md"]` array containing exact Wiki files, and a `previous_section: "manuscript/.../C01S01 - Title.md"` reference. All paths must be full relative paths from the repository root.
- human-readable natural-language planning prose, stored immediately below the frontmatter, wrapped securely in an **HTML comment block** (`<!-- INLINE PLAN ... -->`).

Storing the prose plan in an HTML comment preserves both:

- **machine reliability**: The Ghostwriter doesn't guess or semantically search for what to read; it reads exactly the files the metadata tells it to (both the Wiki targets and the explicitly mapped previous section).
- **human readability and auditability**: The user can see plain-language logic and the exact files targeted before approving the plan. Because it is an HTML comment, Pandoc natively ignores it during compilation without requiring fragile YAML multi-line string manipulation.

The Reasoner should handle the labor of finding the right concepts via semantic search, turning the agreed discussion into that structured inline plan, and proposing it for approval.

---

## 11. Manuscript Status Tracking

Each manuscript file tracks its own lifecycle state locally, using frontmatter.

This self-contained status model is preferred over filename suffixes or an external-only tracker.

Typical states may include stages such as:

- `planned`
- `drafted`
- `critiqued`
- `final`

**State changes are strictly human-gated.** AI personas (Ghostwriter, Critic, Reasoner) must not automatically increment a file's state just because they performed an action on it. The state reflects human approval (e.g., a file is `drafted` not when the Ghostwriter finishes typing, but when the human reviews and approves the draft). Agents must seek explicit confirmation before updating the status frontmatter.

---

## 12. Book Drafting Retrieval Model

For copywriting, the system uses a **metadata-driven deterministic retrieval model** rather than fully autonomous guessing or fully manual file-path curation.

The intended workflow is:

1. Human + Reasoner collaborate to create a plan.
2. The Reasoner uses semantic search on the wiki to identify relevant concepts, and writes an approved plan specifying exact files in the `wiki_targets` frontmatter, while also explicitly mapping the `previous_section` frontmatter path.
3. The Ghostwriter reads those targeted files and the previous section deterministically to construct its context window. It performs no semantic search of its own.

This avoids busywork while preserving absolute control over what context the Ghostwriter sees when attempting to fulfill the prose plan.

---

## 13. Narrative Continuity

To preserve continuity between adjacent manuscript sections, the current preferred method is:

- inject the immediately previous section into context when drafting the next one

This is the primary method for now.

A rolling-summary approach remains a possible future experiment if adjacent-file injection proves insufficient in practice.

---

## 14. Critique Workflow

The Critic does **not** directly overwrite manuscript files and does **not** leave inline comments inside them.

Instead, the Critic delivers its critique in the terminal/UI conversation space, where discussion, pushback, and debate can occur.

This keeps manuscript files clean and preserves the human’s role as decision-maker.

Once the critique is debated and approved, The Critic generates a structured **Manuscript Revision Plan** summarizing the exact approved revisions. This plan is then explicitly handed off by the human to The Ghostwriter, which executes the specific changes. This ensures that the Ghostwriter does not perform unconstrained, sweeping edits beyond what was approved.

---

## 15. Modality Boundaries

The system uses **strict modality** between knowledge work and manuscript work. Modality transitions require explicit task switching by the user.

If a manuscript critique reveals a flaw in the underlying framework, the correction must not be patched casually inside the writing flow by The Ghostwriter or The Critic. This preserves conceptual hygiene.

The required hand-off workflow when a `FRAMEWORK_CONFLICT` occurs during manuscript work is:

1. The Critic halts its review and raises the contradiction to the user.
2. The user switches context, invoking The Reasoner.
3. The Reasoner investigates the conceptual conflict, debates the resolution with the human, and generates a Wiki Edit Plan.
4. The user approves the plan and The Librarian executes the Wiki updates.
5. The user returns to the manuscript flow, re-invoking The Ghostwriter/Critic to pull in the updated Wiki Files and resume the targeted writing task based on the corrected framework.

---

## 16. Access Restrictions

Persona restrictions are enforced initially through:

- strong system prompts
- scoped folder access
- carefully limited context exposure

The working assumption is that with high-capability models and carefully designed prompts, this is sufficient to start.

The access philosophy is roughly:

- Ghostwriter: can read the wiki as grounding, but only write manuscript targets it is explicitly allowed to work on
- Critic: can inspect relevant manuscript and supporting context, but not perform wiki updates
- Reasoner: can reason over curated context and, in the new system, perform the reasoning needed to maintain and update the wiki when invoked for that purpose

If prompt-level enforcement later proves insufficient, stronger enforcement can be added.

---

## 17. Output and Compilation

The manuscript will be compiled through an **automated Pandoc-based build process**.

This build should be configurable so it can export:

- the full manuscript
- selected parts
- selected chapters
- selected sections/scenes

The build process should strip planning/frontmatter as needed and generate shareable output suitable for external review.

For collaborator feedback, the current requirement is simple exportability; no deeper automation around collaborator workflows is required for now.

---

## 18. Version Control and Rollbacks

The entire system relies on **Git** as the foundational version control and safety net mechanism. 

While individual files track structural state via frontmatter constraints (e.g., `status: drafted`) and ingestion tasks use directory architecture (`raw/to-ingest/` moving to `raw/ingested/`), the system explicitly mandates a **Save State** practice for preventing destructive AI behavior.

A **Save State** is a manual Git commit made immediately before delegating any major or destructive task to an execution agent (e.g., handing off a Wiki Edit Plan to the Librarian, or a Manuscript Revision Plan to the Ghostwriter). If the AI execution introduces unwanted changes, hallucinates, or breaks continuity, the human can instantly roll back to the clean Save State commit, bypassing the need to manually undo AI edits line-by-line.

---

## 19. Guiding Principle

The entire project is best understood as a system for augmenting disciplined thought.

It combines:

- Karpathy-style **LLM Wiki** knowledge accumulation
- grounded manuscript generation
- explicit human oversight
- specialized AI roles
- granular files
- manual curation
- controlled retrieval
- clean compilation

Its purpose is not to automate authorship, but to build a reliable cognitive support system for developing, maintaining, and expressing a large philosophical framework without losing conceptual integrity.
