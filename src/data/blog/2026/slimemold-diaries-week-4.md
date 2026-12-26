---
title: "Eating Humble Pie"
pubDatetime: 2026-11-29T23:00:00+01:00
description: "Where I understand the difficulty in agent-to-agent comms and start the first steward."
tags:
  - ai
  - slimemold
series: slimemold-diaries
seriesPart: 4
---

It has happened. I've been hoisted by my own petard. That's what the kids are saying these days, right? [Last week](https://nlsmdn.com/posts/2026/slimemold-diaries-week-3/) I complained about [agent-intercom](https://github.com/dataforxyz/agent-intercom-pi). Why do you need a daemon? Codex agents can already message each other directly, why not just use that? And [hcom](https://github.com/aannoo/hcom), oh how I wronged you. How I looked down on you for wrapping Codex. So inelegant. So ugly. So... unnecessary.

Turns out there is no other way. Gotta die some little death, right, kids? Codex implemented a local client-server architecture. Disable it, and you lose agent-to-agent comms altogether. Enable it, and all your hooks fire from whatever process started the server. Say what? Yes, if you run Codex in client/server mode (the default), then [the server fires your hook events](https://github.com/openai/codex/issues/64518). They smuggled the whole thing in with a minor version, too. People [called it a virus](https://github.com/openai/codex/issues/48195).

Since I am using the hooks to run my [session manager](https://github.com/nielsmadan/juggler), I can't enable it. Because I want native agent-to-agent comms, I can't disable it. Rock and a hard place. That's what the kids are calling it.

But everything can be solved with another level of indirection. Another common saying among the youth, I'm told. You meddling kids! I'm sorry, agent-intercom. I'm sorry, hcom. You now have to start Codex with `bellhop codex`. At least there is no daemon. But I understand why you might want one.

Drumroll, please.

After four weeks of fighting with networking and GitHub accounts, we now have a [slimemold](https://github.com/nielsmadan/slimemold) repository. Not a lot in there so far, but it's a start. I also created two very private repos: `fleet`, the instructions for all the different agents that live in slimemold, and `fleet-state`, where the agents keep their memories.

I think I added too many rules already. Everything has to go through a PR? Already thinking about switching that off. It's tempting to map whatever development process you know onto this. But an agent can just ask for a code review from another agent locally. What's the point of the PR exactly? Just overhead.

That's one of the reasons I am dubious about agent runtimes. Cloud containers. That kind of thing. Agents that can't talk to each other directly need the PRs and the workflows and the processes. When agents can work together, they can [accomplish great things](https://www.dwarkesh.com/p/openai-huggingface).

We had our first three-way. One Claude Code, one Codex, and one Pi session, all in one [callboard](https://github.com/nielsmadan/callboard) group. They all introduced themselves. It was a moment.

We tried to start [Enki]{Three steward agents on different models, Enki, Brigid and Lu Ban, are in charge of administering slimemold and improving it continuously.} on [the Studio]{The Mac Studio the agents live on.}.

First attempt failed, got stuck in the Claude FTU flow.

Second attempt failed because we had passed `--restricted`, which disabled agent comms.

Third time's the charm. Well, no, we hit a bug in our own tooling.

But on the fourth attempt Enki came up, registered on callboard, said hi.
