# 0001: Manual Reviewer Round-Trip

## Status

Accepted

## Context

We use Pandoc to compile granular Markdown files into Word documents, which are uploaded to Google Docs for non-technical reviewers. Reviewers leave comments and suggested edits directly in the Google Doc. We need a way to incorporate these edits back into the canonical Markdown files. 

It is tempting to build an automated two-way sync or an ingestion script that converts Google Docs suggestions back into Git commits or Markdown edits.

## Decision

We will **not** automate the ingestion of Google Docs comments or edits back into the Markdown source. 

The reviewer round-trip will remain strictly manual:
1. The author views the Google Doc on one monitor.
2. The author manually applies the requested edits to the canonical `.md` files in their IDE on another monitor.
3. The author resolves the comment in Google Docs.

## Consequences

*   **Positive:** The canonical `.md` files remain the absolute single source of truth without risk of corruption from a fragile two-way sync script.
*   **Positive:** Forces the author to actively review and rewrite every suggestion, maintaining philosophical rigor rather than blindly accepting stylistic changes.
*   **Negative:** Adds manual data-entry overhead for the author when processing reviews.
*   **Negative:** Reviewers cannot directly edit the source code; they can only suggest changes on a compiled artifact.