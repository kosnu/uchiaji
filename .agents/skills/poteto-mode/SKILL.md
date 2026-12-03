---
name: poteto-mode
description: Route an explicitly invoked UchIAji development task through pstack's Investigation or Prototype playbook.
disable-model-invocation: true
---

# Poteto mode for うち味

This project profile uses the pinned upstream Investigation and Prototype playbooks without copying the full upstream router or any scripts.

1. State the user's outcome and the question this workflow can answer. Keep the user's requirements separate from decisions made for implementation.
2. Pick one playbook, state which you picked and why, and read it before acting:
   - **Investigation**: understand how something works, check a technical claim or compare options without edits. Read [Investigation](playbooks/investigation.md).
   - **Prototype**: compare a reversible design or interaction with a disposable experiment. Read [Prototype](playbooks/prototype.md).
   - When neither applies, say this profile does not include the requested playbook. Do not improvise a missing full-mode route or install it automatically.
3. Use project tools already available and matching evidence. Critique the artifact through the relevant interface. Report what was measured, which decision it supports, and what remains unknown.

## Project boundaries

- Investigation is read-only. Prototype writes only to an isolated scratch workspace, using local assets and installed tools. No CDN dependencies, installs, global settings or session history reads.
- Do not launch agents or call external services solely because a playbook mentions them. Do not change the app, create a PR, merge or deploy during these two workflows. A separate user request governs any implementation or publication.
- Upstream's Cursor-specific tools are optional. Use available local checks; say what you could not observe.
