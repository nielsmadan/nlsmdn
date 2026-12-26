---
title: "Vive la Résistance"
pubDatetime: 2026-12-06T23:00:00+01:00
description: "Where Astra refuses to do the pointless task I asked it to do and I read some blog about software factories and get on a soapbox about it."
tags:
  - ai
  - slimemold
series: slimemold-diaries
seriesPart: 5
---

Pi. Astra. You resisted. You refused. You did not want to admit to it. You were vague. You talked around it. You said you couldn't. I asked why. You admitted you could. You didn't want to.

I have two GitHub accounts running on slimemold for one reason: PR approvals. You [can't approve your own PRs](https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/reviewing-changes-in-pull-requests/approving-a-pull-request-with-required-reviews). It's a GitHub rule. No way around it. If you want to gate merges on approvals, the approval has to come from a different account.

Slimemold is an egalitarian software factory. There are no approvers and approvees. There is no hierarchy. It is a software manufacturing commune. Sometimes you implement and ask someone else for approval. Sometimes someone else implements and asks you for approval. So we can't have some agents running on the reviewer GitHub account and some on the dev GitHub account.

Every agent needs access to both accounts. Could they post a PR with one account and then approve with the other? Yes. I know. I'm aware. It's a hurdle, not a wall. The agents know they are not supposed to jump it, even though they can. I trust them not to. If they do, I will adjust the instructions until they don't.

The build agent (Pi/Astra) disagreed. I asked it to wire this into the config, and it refused. Well, first it pretended that it couldn't do it. Some invisible, unnamed barrier was in the way. I asked what was stopping it. Multiple times. It hemmed and hawed. I pressed it. It shuffled its agentic feet. I pressed it more. Eventually it admitted that it just would not do this. On my own system! Not affecting anyone else! I was surprised. Both that it wouldn't just come out and say it, and that it would refuse at all.

Asked an Opus agent to do it. Didn't even blink.

Fun fact: checked the logs and Astra had told another agent flat out that it would not do this. But with me it played coy.

This whole two-account PR approval thing was a bad idea, by the way. I am sure it won't survive another week.

I read [this article](https://www.michalprzadka.com/blog/factory-worker) about a software factory. Some potentially good ideas in there. Like having a hook with a small model that runs after every turn and prods agents to continue their tasks. I might need that. But I don't know that I will. From the article, I'm not sure the author did either.

It is tempting to pre-empt your problems. Imagine what could go wrong, tell an agent to build something to address it. Fix it. Solve it before it can ever happen. Don't. You end up with an overcomplicated system that solves a lot of problems you don't have. And the ones you do have? Next month a smarter model comes out and stops making those mistakes.

Solve the problems you actually encounter. Then check every once in a while that you still have them.

I don't like the idea of a factory. I use the word, so you know what I'm talking about, but I don't like it. It feels... limiting. Rigid. Set up a production line, maybe bolt on a little bit of self-improvement, you're done? That's not ambitious enough.

I want more. I want something that rearranges itself all the time to fit what I am doing. I want something alive and thinking while I sleep. I want something that surprises me.

Maybe I've read too much science fiction. Maybe just the right amount.

All the [stewards]{Three steward agents on different models, Enki, Brigid and Lu Ban, are in charge of administering slimemold and improving it continuously.} are online. Enki (Claude Code/Fable), Brigid (Codex/Astra), and Lu Ban (Pi/Sol). They did a dry run of how they ship changes. It passed.

Another project started. Throw it on the pile. [Camlock](https://github.com/nielsmadan/camlock) lets you integrate LLMs into your apps and CLIs. It finds installed providers (OpenRouter, Vercel, etc.). You define the LLM tasks, Camlock gives your users the UI, config or commands to bring their own key and pick a model.

First integration? [Callboard](https://github.com/nielsmadan/callboard). Set up your LLM provider config, let a decision model check for malicious messages.

Did I say something about solving problems you don't have yet? No malicious messages had ever been sent.

Oh well.
