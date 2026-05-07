## About this repo

This is a project for writing a philosophy book, With the help of AI.

### Structure:

- `01_Manuscript/`: Where the draft copy for the book is stored, in markdown files.
- `02_Concepts/`: A bunch of markdown files, each named after one particular concept, acting as a sort of rudimentary wiki. Ideas and concepts get stored here for reference,
- `03_System/`: Notes and resources about the system itself, such as PRDs, plans, scripts, etc.
- `04_Inbox/`: Location for stuff that needs to be processed.

### Manuscript Naming Convention

Naming is `PX/CY - <Chapter Name>/CYSZ - .md`, for example `01_Manuscript/P01 - The Unanswered Question/C01 - The Moment I Asked/C01S01 - Intro.md` where

- X is the part number (00, 01, 02, etc ),
- Y is the Chapter number (ex C01, C02, C03 etc),
- Z is the Section Number (S01, S02, S03).
  Note:
- Chapter numbers stay consistent throughout parts. If part 1 (`P01`) ends with Chapter 4 (C04) and Part 2 (`P02`) starts with Chapter 5 (`C05`).
- by contrast sections numbers are RESET for each chapter, starting anew from S01. For example, both chapter 3 and chapter 4 start with section 01: `C03S01` and `C04S01` respectively.

## Agent skills

### Issue tracker

Issues and PRDs for this repo live as GitHub issues. See `docs/agents/issue-tracker.md`.

### Triage labels

Using standard default labels for triage roles. See `docs/agents/triage-labels.md`.

### Domain docs

Standard single-context layout (one CONTEXT.md at the repo root). See `docs/agents/domain.md`.
