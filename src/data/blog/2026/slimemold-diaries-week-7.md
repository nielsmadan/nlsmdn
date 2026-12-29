---
title: "Software Factory Architecture v1"
pubDatetime: 2026-12-20T23:00:00+01:00
description: "Where we reach the first prototype milestone."
tags:
  - ai
  - slimemold
series: slimemold-diaries
seriesPart: 7
---

The system builder agent got a promotion. It's the session I had been talking to the last couple weeks to create the first version of slimemold. It would break down changes, sync up with [stewards]{Three steward agents on different models, Enki, Brigid and Lu Ban, are in charge of administering slimemold and improving it continuously.} and project lead agents and babysit them until they were done. The plan was to retire it once the stewards were online, but I'm still not sure how to interact with them as a group, feels like I would always be distracting some of them? In any case, it's now a permanent fixture of the slimemold. I dubbed it Heimdall.

On Wednesday I woke up to find the fan of [the Studio]{The Mac Studio the agents live on.} going at full tilt. Turned out some agent had left zombie test processes behind, each hogging a whole CPU. I asked Heimdall to kill them and figured we should fast-track system resource monitoring.

I kickstarted Hestia as a permanent agent. It monitors CPU, RAM and disk space, and in the future things like mobile test devices, VMs and containers. Guard us against the [tragedy of the commons](https://en.wikipedia.org/wiki/Tragedy_of_the_commons)! A daemon snapshots resource usage every minute, and if something stays under pressure, it wakes Hestia to find the offending agent and tell it to cut it out. Then, if needed, contact the lead to make sure it doesn't happen again.

We also have implementer agents for the project leads now. Before, the leads made the changes themselves. It worked fine, but was obviously not going to scale. Some fairly powerful models were doing simple tasks, too. Instead leads can now spawn an implementer session with the right model for the task, create a worktree for it, brief it, and send it off. If the implementers have questions, they can contact the lead via [callboard]{The messaging tool the agents use to talk to each other: direct messages, group chats and mail.}.

Typing out implementers got tiresome after a while, so I tried to come up with a new name. Devs or workers seemed too drab. I asked an agent to use its imagination, and its own top suggestion was "spore" to fit the slimemold theme. So "spore" it is.

Behold the brave new world of the slimemold:

<figure class="blog-media wide" style="aspect-ratio: 1920 / 1200;">
  <video src="https://media.nlsmdn.com/blog/slimemold-diaries-week-7-fleet.mp4" poster="https://media.nlsmdn.com/blog/slimemold-diaries-week-7-fleet.png" aria-label="Animated diagram of the slimemold fleet: me and Heimdall on the left, three stewards on the right, project leads with their spores below, Hestia as monitor, and one spore going through startup, joining callboard, receiving its brief, implementation, review and the lead's check." width="1920" height="1200" autoplay loop muted playsinline style="width: 100%; height: 100%; display: block; margin: 0;"></video>
</figure>

We have made good progress so far, and I think callboard deserves a big share of the credit. Without it I would be passing information back and forth between agents by hand all day.

As I [suspected a few weeks ago](https://nlsmdn.com/posts/2026/slimemold-diaries-week-2/), we finally retired the second GitHub account. I had initially created it to review and approve PRs. GitHub does not allow the PR creator to approve, so we needed a second account for that step, but running the review process on GitHub looks like pointless overhead at this point. For a while we did the whole song and dance, open the PR, ping reviewer, reviewer adds comments, ping agent, fix issues, around and around, but when the reviewer and reviewee are both agents on the same machine, we are just complicating things for no reason.

Now we run the code-review skill locally inside the spore, and the lead only reviews the branch to check that it meets the requirements of the task. The PRs are only there to run CI and get auto-merged if they do.

It's easy to fall into the trap of rebuilding some human development process with agents. It's what we know works, after all. But in many cases we are just wasting time and tokens.

Week 7 stat selection: 165 PRs merged, [102 on slimemold](https://github.com/nielsmadan/slimemold/pulls?q=is%3Apr+is%3Amerged+merged%3A2026-12-13T23%3A00%3A00Z..2026-12-20T22%3A59%3A59Z), 3800+ callboard messages exchanged between agents.
