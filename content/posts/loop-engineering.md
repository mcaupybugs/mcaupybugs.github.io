---
title: "Loop engineering: let the tests decide when the AI is done"
date: "2026-07-01"
summary: "Why I stopped writing giant prompts and started running small, stateless loops gated by real test results."
---

Most people use a coding model like a vending machine: one big prompt in, one big answer out. When it's wrong, they paste the error back and hope.

I wanted something I could actually watch converge, so I built a tiny harness that builds Conway's Game of Life on its own.

## The setup

- **A goal spec** written by a human (`GOAL.md`). This is the source of truth.
- **External memory** (`loop_state.md`). The loop's only state between iterations.
- **Fresh iterations.** Every run starts with no chat history: plan, write code, run tests, record what happened.
- **A doer/checker split.** A planner, an implementer and a verifier, each with one job.
- **Guardrails.** The loop may only write to allowed paths.

## The key move

The loop doesn't stop when the model *says* it's done. It stops when `pytest` passes.

When a test fails, the failing test names and the tail of the output go into the memory file, and the next iteration reads them. That's what makes the self-correction real: on camera you see it write a buggy version, go red, read the actual failure, fix it and go green.

## Why this matters for real systems

The same pattern works for production agents. Give them a written goal, state outside the model, short stateless steps, and a check that isn't another LLM's opinion. Most of the reliability problems I see in agents come from skipping one of those four.

The code is on [GitHub](https://github.com/mcaupybugs/loopengineering).
