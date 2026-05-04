I will skip the interview process and proceed directly to synthesizing the major modules and the PRD based on our established architecture.

### 1. Major Modules Sketch

To implement this workflow, you are building a system composed of three deep modules. Because we are using existing developer tools rather than writing a custom application, these "modules" represent structural configurations and protocols rather than software code.

- **Module 1: The Content Repository (File Architecture)**
  - _Encapsulates:_ The state, hierarchy, and version history of all written material.
  - _Interface:_ Markdown file conventions, Git CLI, and ID-based naming (`C04S03.md`).
  - _Depth:_ High. The AI and compilation scripts only need to know how to read markdown files; they don't need to know how those files are versioned or stored.
- **Module 2: The AI Orchestration Protocol (System Files & Agent Skills)**
  - _Encapsulates:_ The behavioral constraints, persona instructions, and operational skills of the AI.
  - _Interface:_ IDE explicit file mentions for System Files (`SYS_Reasoning.md`), and executable Agent Skills stored in project config directories (e.g., `.agents/skills/`) for discrete automated tasks.
  - _Depth:_ High. You interact with simple file tags or skill invocations, while the complex prompt engineering and autonomous execution logic are hidden.
- **Module 3: The Assembly Pipeline (Build System)**
  - _Encapsulates:_ The transformation of granular markdown files into reviewer-ready formats.
  - _Interface:_ A single CLI command or VS Code Task (`pandoc 01_Manuscript/C04/*.md -o C04_Review.docx`).
  - _Depth:_ High. Reviewers get a standard Google Doc, completely isolated from the raw markdown structure or compilation logic.

---

### 2. Product Requirements Document

## Problem Statement

The author's current AI writing software automatically injects highly-interlinked background lore into the LLM context window based on keyword matching, causing "sticky context" bloat. This degrades the AI's reasoning capabilities, dilutes its focus during copy generation for a philosophy book, and provides the user with no mechanism to surgically curate the exact context needed for a specific discussion. Additionally, extracting the compiled text for non-technical reviewers is highly manual and tedious.

## Solution

A developer-centric plain-text workflow utilizing Cursor (an AI-first IDE), granular Markdown files, Git, and Pandoc. This architecture guarantees 100% deterministic control over the AI's context window via explicit file tagging. It enforces strict separation between "Reasoning" and "Drafting" sessions, captures unresolved ideation in an Inbox folder, and automates the assembly of manuscript sections into Google Docs-compatible formats for reviewer feedback.

## User Stories

1. As an author, I want to store my manuscript in atomic, granular markdown files (down to the section level), so that I can load only the exact text I am currently working on into the AI's context.
2. As an author, I want to separate my background concepts from my manuscript drafts into distinct folders, so that background lore never accidentally leaks into a drafting session.
3. As an author, I want to use short alphanumeric IDs (like C04S01) for file names, so that I can instantly and accurately pull them into the AI context without fuzzy search errors.
4. As an author, I want a dedicated "Reasoning" mode file, so that the AI adopts a highly critical, truth-seeking persona without attempting to write book copy.
5. As an author, I want a dedicated "Drafting" mode file, so that the AI strictly follows my style guide (Stef Style) when generating manuscript prose.
6. As an author, I want to utilize an "Extract and Terminate" chat protocol, so that my chat histories do not bloat and my canonical markdown files remain the single source of truth.
7. As an author, I want a dedicated "Inbox" folder, so that I can quickly dump transcripts of multi-layered, unresolved AI reasoning sessions to triage later.
8. As an author, I want to define reusable AI instructions as "Skill" markdown files (e.g., Skill_Update_Concept), so that I can execute repeatable AI workflows reliably.
9. As an author, I want to use Git to version control my entire workspace, so that I have absolute psychological safety to let the AI rewrite text, knowing I can revert any changes instantly.
10. As an author, I want to automatically concatenate and convert all section files of a specific chapter into a Word document via a CLI tool, so that I don't have to manually copy-paste text.
11. As an author, I want to upload the compiled Word documents to Google Drive, so that my non-technical reviewers can provide line-by-line feedback natively in Google Docs.

## Implementation Decisions

- **IDE:** An AI-first IDE (e.g., Cursor or Open Code Desktop) will be used as the primary interface, utilizing explicit file mention features to enforce deterministic context windows.
- **Directory Schema:** The root environment will be divided into four strict namespaces: `01_Manuscript/`, `02_Concepts/`, `03_System/`, and `04_Inbox/`.
- **File Naming Convention:** Manuscript files will use a Part/Chapter/Section hierarchy and include an alphanumeric ID (e.g., `C04S01 - Subtitle.md`). Start section indices at 01, not 00 (`S01`, `S02`, etc.).
- **Version Control:** A local Git repository will be initialized in the root directory.
- **Compilation Tooling:** Pandoc will be used via the terminal to compile `.md` files into `.docx` format, bypassing the need for custom API scripts.
- **Extension Tooling:** VS Code extensions (Markdown All in One, LTeX, Word Count) will be installed to optimize the environment for prose.
- **AI Agentic Constraint:** While persistent autonomous loops without human intervention are out of scope, discrete "Agent Skills" (e.g., extracting notes to the Inbox) will be utilized. These are stored in environment folders (like `.agents/skills/`) and invoked by the author to perform reliable, repeatable workflows.

## Testing Decisions

Because this is a workflow architecture rather than a coded application, "testing" relies on validating system outputs against expected behavior:

- **Testing the Assembly Pipeline:** A good test verifies external behavior. Running the Pandoc CLI command must result in a properly formatted `.docx` file where headers and lists are correctly preserved, and the file ordering matches the alphanumeric ID sequence.
- **Testing AI Modes:** The `SYS_Reasoning` and `SYS_Drafting` modules will be tested via isolated chat sessions. A successful test of `SYS_Reasoning` will result in the AI refusing to draft prose and strictly critiquing logic.
- **Prior Art:** This mirrors integration testing in standard software development, where we test the interface boundaries (Prompt -> AI Output, Markdown -> Pandoc Output).

## Out of Scope

- Developing a custom web application for writing or ideation.
- Integrating directly with the Google Docs REST API.
- Implementing fully autonomous AI agents that run loops without human intervention.
- Setting up automated CI/CD deployment to the web (e.g., Quartz/VitePress), as the author opted for the Google Docs reviewer path instead.

## Further Notes

- The author must actively resist the "fiction-writing muscle memory" (e.g., calling sections "scenes") to maintain a philosophical mindset.
- The `Stef Style.md` and `Humanizer Skill` files from previous project stages will be migrated directly into the `03_System/` directory.
