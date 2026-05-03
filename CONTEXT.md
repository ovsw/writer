# Glossary

- **Concept File**: A markdown file in `02_Concepts/` that captures background lore, logic, and philosophy. Acts as an internal wiki for the AI.
- **Manuscript File**: A markdown file in `01_Manuscript/` that contains the actual prose intended for the reader. 
- **Context Inclusion**: The process of explicitly and surgically referencing a Concept File (e.g., via `@` mention in IDEs like Cursor or Open Code Desktop) during a drafting session to provide the AI with necessary background without triggering global context bloat.
- **Extract and Terminate Protocol**: The workflow of taking the successful outcome of an AI chat session (insight, logic, or prose) and immediately applying it to the canonical source of truth (a Concept or Manuscript file). Once applied, the chat thread is discarded to prevent chat history from becoming secondary storage.
- **Inbox**: The `04_Inbox/` folder. A holding area for transcripts or summaries of unresolved AI reasoning sessions, sprawling ideation, or incomplete thoughts that require later triage before they can be formalized into Concept or Manuscript files.
- **Reasoning Session**: An isolated AI chat session strictly focused on logic, critique, and philosophical exploration. Governed by a specific system prompt (e.g., `SYS_Reasoning.md`). Never used for drafting prose. Must be terminated after extracting conclusions to Concept Files.
- **Drafting Session**: A fresh, isolated AI chat session strictly focused on generating or editing manuscript prose according to a style guide. Governed by a specific system prompt (e.g., `SYS_Drafting.md`). Takes completed Concept Files as input and outputs to Manuscript Files.
- **System File**: A markdown template (e.g., `SYS_Reasoning.md`) stored in `03_System/` that establishes a broad, persistent persona and operational mode for the duration of a chat session.
- **Agent Skill**: Executable, specialized instructions installed in the project (e.g., via a `.claude/skills/` or `.agents/skills/` directory) that allow a coding agent to perform discrete, complex workflows autonomously within the project boundaries. Distinct from passive markdown templates.
- **Cross-Referencing**: Using plain text alphanumeric IDs (e.g., "See C04S01") within manuscript files instead of hardcoded file links, keeping the Pandoc compilation pipeline simple.
- **Section Numbering**: Sections always start at `S01`, not `S00` (e.g., `C01S01` for the first section of Chapter 1).
- **Footnotes**: Standard markdown footnotes (`[^1]`) used in manuscript files, which Pandoc natively compiles to the end of the document without requiring complex bibliography plugins.
- **Save State**: The practice of making a manual Git commit immediately before starting a major AI Drafting Session or invoking an Agent Skill, providing a safe restore point if the AI output is undesirable.
- **Reviewer Round-Trip**: The manual process of reading reviewer comments in a compiled Google Doc and applying those changes by hand to the canonical Markdown files, purposely avoiding automated sync to protect the single source of truth.
- **Obsidian**: The primary text editor UI the author uses for reading and navigating the raw Markdown files. IDEs (like Cursor) are used for AI interactions, but Obsidian is the primary human-reading interface.
