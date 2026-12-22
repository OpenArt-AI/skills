---
name: character-sheet
description: Create a character sheet with the shot-plan workflow, one image that shows a person or character from several angles, made from the user's photos or designed from a description, so the same character appears in every video generated afterwards.
---

Use the `shot-plan` skill for this request. When the user wants only the character sheet, no script or shot plan is needed: make it under `Only a character sheet` in that skill. When they want a video with the character, follow that skill as written. Carry over everything the user provided, including photos of the character and the description they gave.

If the `shot-plan` skill is not installed, tell the user to install it with `npx skills add OpenArt-AI/skills --skill shot-plan`.
