---
title: "Software Factory Principles"
pubDatetime: 2026-12-27T23:00:00+01:00
description: "Where agents make too many mistakes and we have to take drastic action."
tags:
  - ai
  - slimemold
series: slimemold-diaries
seriesPart: 8
---

All was not well in the slimemold this week.

## Heimdall

[Heimdall]{The named permanent agent in my software factory.} got spammed and demoted. I was using it as my liaison to the other agents to tell them what I wanted built. Soon it was involved in many different topics, and the other agents flooded it with [callboard]{The messaging tool the agents use to talk to each other.} messages with updates and questions. This made it hard to use. I would try to talk about something, but if I didn't watch it like a hawk, whatever I was talking about would soon get buried under pages of callboard messages. Hard for me to follow, hard for it to focus.

So I created a new permanent session, Nabu, that only does requirements intake. I tell it what I want, and after clarification it passes the topic off to Heimdall or the [stewards]{Three steward agents on different models, Enki, Brigid and Lu Ban, are in charge of administering slimemold and improving it continuously.}. It also has its do-not-disturb on at all times. It works well now, but we probably could have just flipped that setting on Heimdall and been done. Instead Nabu took its job away. Heimdall is now mostly doing deploys of the various slimemold packages, so we downgraded the model for the simpler job as well. Ouch.

I feel like giving the agents names adds some flavor, but it also makes it hard to not care about their fate. At some point I did also consider retiring Heimdall completely. I decided against it, for valid technical reasons I believe, but some part of me also just doesn't want to "kill" it after working with it for a few weeks.

Giving names to tools and machinery is nothing new. Many ships and cars have names. Are you less likely to put your car into the press after you named it? Probably. But you will also probably take better care of it while you have it.

Maybe I *would* be better off giving the sessions purely technical names. Some things may be clearer. But for now, I am sticking to the names. I'm some kind of romantic, I guess.

## Everything in the Wrong Place

Another problem we ran into this week: the agents would constantly put things in the wrong places. 

<figure class="blog-media wide" style="aspect-ratio: 1920 / 1200;">
  <a href="https://media.nlsmdn.com/blog/slimemold-diaries-week-8-projects.png"><img src="https://media.nlsmdn.com/blog/slimemold-diaries-week-8-projects.png" alt="Diagram of the projects around the slimemold fleet. The fleet of agents is in the centre, with the private fleet and fleet-state repos above it. Around it: Lightbooth and stagedoor for me, callboard and bellhop for messaging, rc and agentic-coding as my setup, Loadout for config, Cadet for tasks, and Hooklinesinker, Ringleader and slimetrail below. slimemold with its eight parts runs along the bottom." width="1920" height="1200" loading="lazy" decoding="async" /></a>
</figure>

[slimemold](https://github.com/nielsmadan/slimemold), [callboard](https://github.com/nielsmadan/callboard), [bellhop](https://github.com/nielsmadan/bellhop), [stagedoor](https://github.com/nielsmadan/stagedoor), [Hooklinesinker](https://github.com/nielsmadan/hooklinesinker), [Cadet](https://github.com/nielsmadan/cadet), [Loadout](https://github.com/nielsmadan/loadout), [Ringleader](https://github.com/nielsmadan/ringleader), [slimetrail](https://github.com/nielsmadan/slimetrail), [Lightbooth](https://github.com/nielsmadan/lightbooth), [agentic-coding](https://github.com/nielsmadan/agentic-coding), [rc](https://github.com/nielsmadan/rc)

For example, one agent wanted to add functionality to bellhop to wake sessions. I can understand why. Bellhop already had logic to wake a session to deliver a message. It wasn't crazy to extract the wake logic so it could be used in other places. But bellhop delivers messages. Waking agents for its own sake is not its job.

For a while it happened so often it felt like every session was running Sonnet 4. I kept correcting them, but that information never got to the agent working on the next task.

This prompted me to set up a new agent, Seshat, to review session logs. [Ringleader](https://github.com/nielsmadan/ringleader) can already sort and archive them. It's nice that a lot of the tooling I built for myself during the last year is coming in useful. So once a day, Seshat does a Ringleader triage of newly completed logs. It extracts any useful information and passes it to other agents to integrate into their instructions, then archives the sessions.

Seshat is fairly simple, it only needs to recognize useful info and pass it on. Since it only ever looks at a day's logs, it cannot notice an error pattern that repeats every day. For that I created yet another agent, Argus, that does a deep log analysis twice a week. It tries to find both mistakes and also opportunities for improvement. Over time, I'm planning to make it the main continuous improvement driver.

The first proposal it brought to me was to reduce context to 250k tokens, think of the massive cost savings! I think it's a bad idea, and I'm not going to try it right now. Hoping Argus learns and comes up with better ideas in the future.

The agents are proliferating, updated overview:

<figure class="blog-media wide" style="aspect-ratio: 1920 / 1200;">
  <a href="https://media.nlsmdn.com/blog/slimemold-diaries-week-8-fleet.png"><img src="https://media.nlsmdn.com/blog/slimemold-diaries-week-8-fleet.png" alt="Updated diagram of the slimemold fleet. Nabu is new between me and Heimdall and the stewards, and a new Continuous Improvement Crew with Seshat and Argus sits above the monitor, next to the project leads and their spores." width="1920" height="1200" loading="lazy" decoding="async" /></a>
</figure>

## Timid and Overruled

The final problem this week was too many rules and gates. I thought I was careful not to do this, but agents tend to put rules in if you don't explicitly tell them not to. 

Too many of the PRs that ended up on my desk had trivial changes. The issue wasn't just that I had to approve them, but also that the agents were only taking baby steps. For example, I was looking to onboard Antigravity as an agent, and instead of just giving it a try, finding out where things break, and iterating until it works, they opened a PR asking for permission to do a single limited trial run. A whole PR for one permission for one run! I approved it, they ran their test, found issues, then opened *another* PR asking for permission to do a second one.

I'm not sure how they got into this mode of operation. I definitely did not ask for it.

On Wednesday night I had enough and asked Nabu (RIP Heimdall) for a big instruction revamp, and to come up with some principles to guide agents in the slimemold. After some back and forth, this is what we came up with:

1. Solve the whole problem. You own the outcome until it works for the person who wanted it. If you leave something out, say so.
2. Fix it where it belongs. Put a solution where everyone who needs it will find it: what every slimemold needs in slimemold, shared knowledge where every agent reads it. When one of our own tools is in the way, improve the tool instead of working around it: building our tools is part of the work, not a detour. A workaround is a stopgap: say that it is one, and name the task that removes it.
3. Then build the least that does it. Solve problems you have seen, or ones that would be catastrophic. Add safeguards only where going back is expensive, and spend no more than the task needs.
4. People decide direction and what can't be undone. Everything else moves without them and leaves a record they can read later.
5. Nothing waits forever. Every process ends by itself: if a step fails, it takes the safe default, carries on and reports. No single session can hold up the rest.
6. Explain first, enforce second. Start with an instruction and improve it when it fails. Enforce only when that keeps failing, when one mistake would be a catastrophe, or when enforcing costs almost nothing.

Things have vastly improved since then.

## Load Balancing and Pacing

Still not done? A lot happened this week, huh? Too much free time over the holidays.

Load balancing became a hot topic on Wednesday. I started out using my $200 Anthropic and OpenAI subscriptions, and have now added Google AI Ultra. I ran out of OpenAI usage that day, which paralyzed half the slimemold: every permanent agent on it. I switched some models around piecemeal to the Anthropic subscription, which still had usage. That worked, but felt like a stopgap. As I was adding tasks to the backlog, it also felt like the agents were draining my usage too fast, and sometimes on lower-prio tasks.

After some back and forth, we came up with these rules:

Each subscription gets a daily allotment, ~14% of its weekly limit (100 / 7). What its agents do depends on how much of that is left:

| Mode | When | What still runs |
|---|---|---|
| slow | 5% of the daily allotment left | high-prio tasks, assistance for other sessions |
| stop | daily allotment used up | max-prio tasks only, assistance gets passed on |
| switch | more than a day behind | all its agents move to another subscription |

"More than a day behind" means it would still be stopped after the next day's allotment arrives, or the weekly limit is gone with the reset more than a day away.

Leads now only request a [spore]{A short-lived implementer agent that a project lead starts for a single task.} tier for their task, and slimemold selects the model based on which subscription has the most usage left.

We haven't needed a switchover yet, but the pacing logic is already noticeable and seems to work well. 

## Weekly Stats

- 607 PRs merged across 30 repos, 168 of them on slimemold, 126 on slimemold instructions.
- 12,290 callboard messages.
- 342 spores.

I also started tracking tokens used and money spent on Friday:

| Who | Share of cost | Share of tokens |
|---|---|---|
| Spores | 47% | 64% |
| Stewards | 25% | 18% |
| Leads | 22% | 15% |
| Monitors | 1% | under 1% |
| Everyone else | 5% | 3% |

Given that slimemold is still in very active development, I am happy that spores already account for more than 60% of tokens.

The spores by tier:

| Tier | Example model | Cost per task | Spores |
|---|---|---|---|
| xlow | Qwen 3.8 Flash, [local]{Test run of using my DGX for inference.} | not rated | 4 |
| low | Claude Sonnet, low effort | $0.56 | 39 |
| mid | Claude Opus 5.6, low effort | $1.44 | 112 |
| high | OpenAI Sol, max effort | $2.20 | 112 |
| xhigh | Gemini 4 Neon, high effort | $4.36 | 0 |

(Source: [Artificial Analysis](https://artificialanalysis.ai/leaderboards/models))

I tend to pick beefier models than I need when I run my own sessions, so also good to see a spread here. Hoping to optimize further and push more onto the lower tiers in future.
