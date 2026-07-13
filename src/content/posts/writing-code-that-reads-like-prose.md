---
title: 'Writing Code That Reads Like Prose'
date: 2026-07-11
excerpt: 'Good code, like good writing, is mostly about revision. A short field guide to making the next reader''s job easier.'
slug: writing-code-that-reads-like-prose
image: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=1200&q=70'
imageAlt: 'A laptop screen showing lines of code'
---

We talk about *writing* code, but most of us treat it like typing. We get the
thing working, feel the small rush of a passing test, and move on. Yet the code
we leave behind is read far more often than it's written — usually by a tired
version of ourselves, months later, with no memory of what we were thinking.

The best programmers I know write for that reader.

## Name things like you mean it

A good name is a tiny act of kindness. Compare these two:

```js
// Before
function d(u) {
  return u.filter((x) => x.a > 0);
}

// After
function activeUsers(users) {
  return users.filter((user) => user.loginCount > 0);
}
```

The logic is identical. The difference is that the second version explains
itself. You should almost never need a comment to say *what* the code does — a
well-named function already said it.

## Comment the *why*, not the *what*

Save your comments for the things the code genuinely cannot express:

> `// We retry twice here because the payment gateway occasionally 500s on the
> first call after a cold start.`

That comment is worth ten that merely restate the line beneath them.

## A short checklist

Before I call a change done, I ask:

- Could a new teammate read this function top to bottom and follow it?
- Are the names honest about what the values actually are?
- Is there a clever line I could make boring?
- Did I delete the code I no longer need?

That last one matters more than it looks. **Deleting code is writing, too** —
often the best editing you'll do all day.

## The revision mindset

Nobody writes a clean first draft, in prose or in code. The trick is to treat
the first working version as exactly that: a draft. Get it running, then read
it back as a stranger would, and smooth the parts that made you squint.

Ship the version you'd be happy to explain out loud. Your future self, blinking
at this file six months from now, will thank you.
