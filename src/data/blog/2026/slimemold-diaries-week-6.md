---
title: "Liftoff"
pubDatetime: 2026-12-13T23:00:00+01:00
description: "Where we fly."
tags:
  - ai
  - slimemold
series: slimemold-diaries
seriesPart: 6
---

We are up and running.

I started two sessions to build the system, one Astra, one Opus. After the Astra agent [got ideas above its station](https://nlsmdn.com/posts/2026/slimemold-diaries-week-5/) I mostly used the Opus one to communicate with the [stewards]{Three steward agents on different models, Enki, Brigid and Lu Ban, are in charge of administering slimemold and improving it continuously.}. They have a group chat that includes the builders, but I don't have a way to participate yet. It's on the todo list.

On Thursday I had the builder ask the stewards to pick a simple task for a first slimemold-driven change. They discussed in their group and agreed to add a missing unit test. Enki (Claude Code/Fable) wrote it, opened the PR. Brigid reviewed and approved.

During the night, while I was soundly asleep, seven more PRs were opened, reviewed, approved, merged. A few issues along the way, but the builder and the stewards solved them.

I had been wondering what would happen if I (or a builder) posted a request into the steward group. Would they all reply at the same time? Would they all volunteer? Or would one agent, whoever is on the fastest model, always be quicker than the others and get all the tasks? Would I have to build a round-robin mechanism to prevent it? Turns out, no. It just works. Score one for *not* building solutions to [problems I never encountered]{See my [previous post](https://nlsmdn.com/posts/2026/slimemold-diaries-week-5/) for my profound thoughts on this.}.

Started onboarding the projects that serve a function in slimemold itself. Bellhop for message delivery, stagedoor to forward to Telegram, lightbooth as the slimemold control plane. Every project got a lead agent, responsible for dispatching tasks to implementers, syncing with stewards and me, managing the backlog. For now they are doing the implementation themselves, but that will change soon.

The builder agent implemented the daily restart. Once a day all the stewards wrap up their work, write down their memories, document what needs documenting, write a handover for their future selves. Then they quit and start again. This should prevent drift and keep agents aligned. Score one for solving problems I never encountered.

More imaginary problems: what if the stewards get callboard messages while they are wrapping up? What if they get distracted, delayed?

So I implemented vacation auto-replies. When agents wrap up, they put the auto-reply on, and all messages go to their inbox. After the restart they wake up and check it.

Also implemented federation in callboard, so now the agents on my MacBook can talk to the agents on [the Studio]{The Mac Studio the agents live on.}. SSH over Tailscale, with just a dedicated key for security. More than 6k LoC to make sure every message arrives exactly once, it won't die on connection drops or the other machine being asleep. A few years ago, this could have taken a week of careful implementation and testing. Agents just did it. Barely even any guidance from me.

I miss some things about, you know, writing code and all that, but I don't miss having to fight through this kind of task.

Actually, that's not true. I do miss the process. What I don't miss is how long it took, and how little you had to show for it at the end.

At the end of the week, 31 PRs got merged by the slimemold.
