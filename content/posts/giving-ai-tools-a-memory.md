---
title: "Giving AI tools a memory with MCP"
date: "2026-08-01"
summary: "How Trudy keeps the useful parts of past conversations and hands them back to your assistant."
---

Every new chat with an AI assistant starts from zero. You re-explain your stack, your preferences and the fix you found last week. I built [Trudy](https://github.com/mcaupybugs/Trudy) to stop doing that.

## What it does

Trudy runs locally and watches your AI conversations. Using your own model key (or a local model), it pulls out durable facts and stores them on your machine. Then it hands them back in two ways:

- as context files like `.trudy.md` and `CLAUDE.local.md` in each project
- over **MCP**, so any compatible tool can ask for relevant memories

## Project facts vs global facts

The interesting part is deciding *where* a fact belongs.

- If you're in a git repo, Trudy derives a stable project ID from the `origin` remote. Without a remote, it hashes the directory path.
- During extraction, the model labels each fact as **project** (architecture decisions, setup quirks) or **global** (your preferences and habits).
- When it generates context for a folder, you get that project's memory plus your global preferences, and nothing from unrelated repos.

## What I learned

Memory isn't a storage problem, it's a *scoping* problem. Saving everything is easy. Surfacing only what's relevant to the folder you're in is what makes it useful.
