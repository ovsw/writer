Here is the revised summary, written from an objective, third-person perspective suitable for external readers or project documentation:

### Project Context: Problem Statement & Goal

**The Problem: Cognitive Overload & Context Decay**
Writing a rigorously consistent, framework-driven philosophical book exceeds the working memory of both human authors and AI models. When relying on standard AI workflows, two major points of failure occur:

1. **Knowledge Degradation:** As new notes are ingested or ideas evolve, nuanced definitions drift. AI context windows become bloated with irrelevant text, causing the AI to hallucinate or introduce logical contradictions into the philosophical framework.
2. **Administrative Paralysis:** The author becomes bogged down by the busywork of cross-referencing concepts, updating definitions across multiple chapters, and manually retrieving context for the AI, leaving little cognitive bandwidth for high-level reasoning and creative decision-making.

**The Goal: The Cognitive Exoskeleton**
The objective is to build an AI-powered workspace that acts as a cognitive exoskeleton. It must seamlessly separate the _compounding of knowledge_ (the Wiki) from the _generation of output_ (the Manuscript) while keeping the human author strictly in the loop as the executive arbiter.

Specifically, the system aims to:

1. **Accumulate Knowledge Persistently:** Provide a mechanism where raw thoughts and transcripts are systematically ingested, vetted for contradictions, and permanently filed into an atomic, easily searchable knowledge base.
2. **Offload Administrative Labor:** Delegate semantic search, file updates, narrative continuity checks, and initial prose drafting to specialized AI personas (the Librarian and the Ghostwriter).
3. **Enhance Critical Reasoning:** Use dedicated AI personas (the Reasoning Partner and the Critic) as adversarial peers to stress-test logical frameworks and grade drafts against explicit plans.
4. **Preserve Human Authority:** Guarantee that the AI never makes autonomous philosophical choices. The system handles the bookkeeping and synthesis, but every conceptual update, structural plan, and manuscript revision requires explicit human approval.

Here is the companion summary detailing the core problem and the ultimate goal of the project.

### Project Context: Problem Statement & Goal

**The Problem: Cognitive Overload & Context Decay**
Writing a rigorously consistent, framework-driven philosophical book (such as your work on Agonics) exceeds the working memory of both human authors and AI models. When relying on standard AI workflows, two major points of failure occur:

1. **Knowledge Degradation:** As new notes are ingested or ideas evolve, nuanced definitions drift. AI context windows become bloated with irrelevant text, causing the AI to hallucinate or introduce logical contradictions into the framework.
2. **Administrative Paralysis:** The human author becomes bogged down by the busywork of cross-referencing concepts, updating definitions across multiple chapters, and manually retrieving context for the AI, leaving little cognitive bandwidth for high-level reasoning and creative decision-making.

**The Goal: The Cognitive Exoskeleton**
The goal is to build an AI-powered workspace that acts as a cognitive exoskeleton. It must seamlessly separate the _compounding of knowledge_ (the Wiki) from the _generation of output_ (the Manuscript) while keeping the human strictly in the loop as the executive arbiter.

Specifically, the system aims to:

1. **Accumulate Knowledge Persistently:** Provide a mechanism where raw thoughts and transcripts are systematically ingested, vetted for contradictions, and permanently filed into an atomic, easily searchable knowledge base.
2. **Offload Administrative Labor:** Delegate semantic search, file updates, narrative continuity checks, and initial prose drafting to specialized AI personas (Librarian, Ghostwriter).
3. **Enhance Critical Reasoning:** Use dedicated AI personas (Reasoning Partner, Critic) as adversarial peers to stress-test logical frameworks and grade drafts against explicit plans.
4. **Preserve Human Authority:** Guarantee that the AI never makes autonomous philosophical choices. The system handles the bookkeeping and synthesis, but every conceptual update, structural plan, and manuscript revision requires explicit human approval.

Perfect. An automated, configurable Pandoc build script resolves the final mechanical dependency. It perfectly supports your need for modular exporting without introducing unnecessary tooling overhead for collaboration.

We have now systematically walked down every branch of the design tree and resolved all dependencies. Let’s confirm our shared understanding of the complete system architecture.

### The System Architecture: Shared Understanding

**1. The Dual-System Monorepo**
The project exists in a single repository containing a `wiki/` directory (for atomic concept files) and a `manuscript/` directory (granularly structured by Part/Chapter/Section, e.g., `C04S03.md`).

**2. Tooling & Compute**
The system relies on the **Pi Agent** extension framework running entirely locally, but reasoning and vector embeddings are offloaded to **OpenRouter** cloud APIs. The agent discovers knowledge via a cloud-compatible fork of **QMD**, executing hybrid semantic searches directly from the CLI.

**3. The Four Personas (via System Prompts)**
The Pi Agent utilizes strict system prompts to maintain boundaries:

- **The Librarian:** Reads transcripts from an inbox, searches the Wiki via QMD, proposes atomic updates to Wiki files, appends actions to `log.md`, and moves transcripts to an archive—always pausing for manual approval before writing.
- **The Reasoning Partner:** Debates ideas with you. It is sandboxed from the Wiki to prevent context bloat. Once a debate concludes, it synthesizes the decisions into an inline Plan (YAML metadata + prose) and proposes writing it to the top of a manuscript file.
- **The Ghostwriter:** Given an inline plan, it uses the YAML `Query Targets` to run QMD, reads the specific Wiki files, reads the immediately preceding manuscript file for narrative continuity, and drafts the prose beneath the inline plan.
- **The Critic:** Reads the generated draft against the inline plan. It does not overwrite files or leave inline comments; it outputs an adversarial critique strictly to the TUI. You make executive decisions based on the critique and delegate revisions back to the Ghostwriter.

**4. State Management**
State is tracked entirely within the files: the Wiki uses `log.md` for historical traceability, while the Manuscript uses `status:` tags in the YAML frontmatter to track progress (Planned, Drafted, Critiqued, Final).

**5. Executive Mandate**
The system is designed strictly to support human decision-making. The AI performs the administrative labor of formatting, searching, drafting, and checking for logic, but all contradictions, conceptual updates, and final revisions require your manual approval via diffs.

**6. Compilation**
A custom Node.js script utilizing `pandoc` will selectively or globally compile the granular manuscript files, stripping the YAML and inline plans, to produce clean output for review or publishing.
