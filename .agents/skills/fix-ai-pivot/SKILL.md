---
name: fix-ai-pivot
description: Scan and fix 'AI Pivot' cliches (Not X, but Y) in a given file. Draft Socratic Frame rewrites in chat for approval before editing.
---

# Fix AI Pivot

## Usage

`/skill:fix-ai-pivot <file_path_or_text>`

## Process

1. Determine if `<file_path_or_text>` is an existing file or raw text.
2. If file: Read file. If text: Use text directly.
3. Identify "AI Pivot" ("Not X, but Y", "It's not [A], it's [B]", "The question isn't [A], the question is [B]").
4. Draft copy fixes using rules below.
5. Print drafted fixes in chat using original text and rewritten text.
6. **Wait for user approval.** DO NOT edit file yet.
7. Once user approves:
   - If file: Use `edit` tool to apply exact fixes.
   - If text: Finalize rewrites in chat.

## Fix Rules: The Socratic Frame

AVOID the "Not X, but Y" cliché.
INSTEAD USE:
1. Ask a question about a common failure or reality.
2. Admit a "messy" truth or real failure example ("The Gritty Reality" - ego, bureaucracy, history).
3. Resolve tension with a specific, functional insight as the logical solution. (No "is not/is" or "Not X, but Y" in punchline. State functional reality, e.g., "X requires Y to function").

- Acknowledge paradoxes.
- Focus on specific human behaviors, not abstract concepts.

### Tone
- **Conversational/Authoritative:** Confident teacher shaking audience awake.
- **Provocative:** Bold, no hedging or qualifiers ("perhaps", "arguably"). 
- **Urgent/Morally Serious:** Treat subject as existentially important.

### Examples

**Example 1**
Avoid: "True freedom is not the absence of rules; it is the presence of discipline."
Use: "If you leave a child in a room with no boundaries and unlimited candy, are they 'free'? In the short term, maybe. But soon they’re sick, impulsive, and incapable of making a real choice. We mistake 'no rules' for autonomy. The reality is that without a structure to operate within, freedom just becomes a different kind of prison."

**Example 2**
Avoid: "Democracy is not a destination; it is a journey we take together."
Use: "Does holding an election automatically create a just society? We’ve seen dozens of nations go to the polls only to slide back into autocracy a year later. Voting is the easy part. The hard part—the part that actually keeps the lights on—is the boring, daily grind of maintaining institutions that people actually trust."
