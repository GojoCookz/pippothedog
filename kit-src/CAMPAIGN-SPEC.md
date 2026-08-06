# Campaign Kit Spec

**Read this file first whenever a new idea, product or campaign is pitched.**
It defines how to turn an idea into a full set of gated content pages.

Source of truth for every kit page. Version controlled in git, excluded from
deploy via `.vercelignore`. Nothing in this folder is ever publicly served.

---

## 0. What this system is

A layered, password-gated content system. One public login. The password
determines scope. Each scope unlocks a different set of pages.

```
/login          PUBLIC. one password field, no username
   |
/hub            shows only the tiles your scope unlocks
   |
   +-- /marketing     T1  brand voice           scope: main,  admin
   +-- /amplify       T2  reply to our posts    scope: comm,  admin
   +-- /raid          T3  reply under others    scope: comm,  admin
   +-- /press         T4  journalists           scope: press, admin
   +-- /ops           playbooks, scripts        scope: admin
   +-- /plan          launch sequence           scope: admin
   +-- /questions     meeting prep              scope: admin
   +-- /presentation  the pitch                 scope: admin
```

Auth is server-side Edge Middleware. Scope is HMAC-signed into the cookie so a
lower tier can never open a higher one. Passwords live in Vercel env vars and
the gate fails CLOSED if they are missing.

---

## 1. Intake - ask these before building anything

Do not start writing cards until these are answered. If the answer is unknown,
say so and mark the card as blocked rather than inventing content.

**About the idea**
1. What is it in one sentence, said to someone who does not care about crypto?
2. What is the single emotional hook? (not the mechanic - the feeling)
3. What is verifiably TRUE today, and what is only planned?
4. Who is the beneficiary / cause / subject, and is the relationship documented?
5. What can competitors copy in an afternoon, and what would take them months?

**About the audience**
6. Who runs the main account? One person or several?
7. Is there a community to amplify, or is it a cold start?
8. Is press realistic, or is this purely social?
9. Are there partners who need a pitch deck or a due-diligence list?

**About constraints**
10. What claims can we NOT make? (unverified partnerships, regulated language)
11. What is the deadline or milestone structure?
12. What is the failure mode we must design around?

---

## 2. Decision matrix - which pages to build

| Condition | Build |
|---|---|
| Always | `/hub`, `/marketing` (T1), `/ops` |
| There is a community to coordinate | `/amplify` (T2) |
| We want reach beyond our own followers | `/raid` (T3) |
| The story works outside crypto | `/press` (T4) |
| There is a partner meeting coming | `/questions`, `/presentation` |
| Launch has multiple dependent steps | `/plan` |

Do not build a tier with nothing real to put in it. An empty tier is worse than
a missing one - it signals the system is decorative.

---

## 3. Card counts and shape

| Page | Cards | Card shape |
|---|---|---|
| T1 marketing | 30 | post + hook + image prompt, <=280 chars |
| T2 amplify | 30 | trigger + exactly 3 alternative replies |
| T3 raid | 30 | scenario + reply + notes, <=280 chars |
| T4 press | 15-25 | mixed: targets, templates, rules |
| ops | 12-18 | mixed: gates, gameplay, scripts, logs |
| plan | 12-18 | phased, sequential |
| questions | 15-25 | question + good answer vs bad answer |
| presentation | 12-18 | ordered, one beat per card |

30 is the standard for the three social tiers. It is enough to rotate for a
month without repeating and small enough to actually write well.

---

## 4. Tone rules per tier

**T1 main account** - full punctuation, complete sentences, sourced claims only.
Long-form. No lowercase affectation. If a post would look strange coming from a
foundation, it does not belong here.

**T2 amplify** - casual, short, lowercase fine. Never carries the ticker (these
sit under our own posts; adding it makes organic support look purchased).
Always three alternatives so repliers do not stack identical text.

**T3 raid** - lowercase, meme-aware, carries the ticker (this is where new
people meet the project). Sorted by scenario so the right card is findable fast.
Must include a NEVER card - the situation where posting anything is wrong.

**T4 press** - dry, factual, zero hype. Journalists stop reading at the first
number that smells promotional.

**ops / plan / questions / presentation** - internal voice. Direct, blunt,
checklist-shaped. These are working documents, not marketing.

---

## 5. Content principles - apply to every card

1. **Hook or die.** The first line is the thumbnail. If it does not stop a
   thumb, nothing after it matters.
2. **Say the negatives.** Volunteering the limitation earns more trust than any
   claim. Put the disclosure BEFORE the proof, not after.
3. **Sourced or silent.** If it cannot be linked, it does not ship. Mark
   unverified claims as blocked rather than softening them.
4. **Automatic beats manual.** Any mechanic requiring the user to wait, claim or
   return is dead weight in an attention economy.
5. **Abrupt ending.** End on the hardest line and stop. No sign-off.
6. **FOMO for the cause, not the bag.** "You will miss the entry" is a
   securities problem. "It does not get funded this cycle" is true and urgent.
7. **Rotate the campaign, never the identity.** New goal monthly, same subject
   forever. Novelty without amnesia.
8. **Visible absence beats a progress bar.** An empty seat is stronger than a
   number going up.

---

## 6. Build pipeline

Everything lives in `kit-src/`.

```
kit-src/
  CAMPAIGN-SPEC.md      this file
  kit.css               shared stylesheet for all pages
  build-system.mjs      generates every HTML page
  content/
    tweets.json         T1
    amplify.json        T2
    raid.json           T3
    press.json          T4
    ops.json
    plan.json
    questions.json
    presentation.json
```

To build:

```bash
node kit-src/build-system.mjs
```

Guards are built in. The script exits non-zero if:
- a file has the wrong card count
- any T1/T3 post exceeds 280 chars
- any T2 card does not have exactly 3 replies

**Never hand-edit the generated HTML.** Edit the JSON and rebuild.

---

## 7. Adding a new campaign

1. Copy `content/` to `content-archive/<YYYY-MM>-<name>/`
2. Write new JSON files in `content/`
3. Update `CAMPAIGN` and `MONTH` constants at the top of `build-system.mjs`
4. `node kit-src/build-system.mjs`
5. Rotate the community password (see section 8)
6. Commit, deploy, run the verification script

Archive, never delete. Old cards get reused.

---

## 8. Scopes and passwords

Passwords are Vercel env vars, never in source:

```
KIT_SECRET      HMAC signing key for the scope cookie
KIT_PW_ADMIN    admin  - all pages
KIT_PW_MAIN     main   - T1 only
KIT_PW_PRESS    press  - T4 only
KIT_PW_COMM     comm   - T2 + T3
```

Set or rotate:

```bash
echo "NewPassword" | vercel env add KIT_PW_COMM production
vercel deploy --prod --yes
```

**Rotate `KIT_PW_COMM` every campaign.** Assume it has leaked, because it has.
**Never share `KIT_PW_ADMIN`** - it opens meeting prep and partner questions.

---

## 9. Adding a new page type

1. Write `content/<name>.json`
2. Add a `kitPage({...})` block in `build-system.mjs`
3. Add a tile to the `TILES` array (hub)
4. Add the path to the hub's client-side `GRANTS` map
5. Add `"/<name>", "/<name>.html"` to the middleware `matcher`
6. Add the path to the middleware `GRANTS` for each scope that should see it
7. Rebuild, deploy, verify

Steps 5 and 6 are the ones that get forgotten. A page not in the matcher is
**publicly readable** - it bypasses auth entirely.

---

## 10. Verification - run after every deploy

Test the full access matrix, not just the happy path:

- logged out: every gated page returns 401 and leaks no content
- each scope: allowed pages 200, disallowed pages 403
- wrong password: 401 and NO cookie issued
- forged / expired / tampered cookie: 401
- the public site itself: unaffected

A page that returns 200 to the wrong scope is a failure even if it "looks" fine.
This has caught two real bugs already:
- scope not signed into the cookie, so any login opened every tier
- a new page missing from the matcher, bypassing auth completely

---

## 11. Quality gate before publishing any campaign

```
[ ] every factual claim on every card is linkable
[ ] nothing claims a partnership that is not in writing
[ ] no card promises a benefit not confirmed by the third party
[ ] the NEVER card exists on any tier that replies to strangers
[ ] the disclosure card appears BEFORE the proof card in the posting order
[ ] no price, return, or "early" language anywhere
[ ] memorial / grief content has its own handling rules
[ ] the deadline has a defined consequence, not just an end date
[ ] the failure state is survivable and stated
```

---

## 12. Known failure modes to design against

| Failure | Design response |
|---|---|
| Coordinated replies look like a bot farm | stagger over 60 min, 3 alternatives per card, retype rule |
| Claim turns out to be false | sourced-or-silent rule, disclosure before proof |
| Deadline missed publicly | deadline promises a live send of whatever exists, not a target |
| Reward mechanic decays with volume | prefer burn over distribution; identity must not depend on yield |
| Partner never delivers | capped dollar fees from ops, never a perpetual percentage |
| Password leaks | rotate comm monthly; admin content is separately gated |
| Source files lost | this folder is version controlled and excluded from deploy |

---

## 13. Strategic doctrine

Added after the market-read session. This section outranks tactics. If a tactic
contradicts something here, the tactic is wrong.

### 13.1 The market read

The 2023-24 playbook is dead. Orchestration no longer determines outcomes:

- the space is oversaturated and audiences have stopped responding to the standard combo
- even top-cycle winners were substantially decided by luck, not execution
- chart manipulation and coordinated pushes have sharply diminishing returns

**Therefore: do not optimise for one perfect push.** Optimise for
**duration and optionality** - stay alive with many cheap live surfaces and let
one of them get lucky. A project alive in month 8 has had 8 months of lottery
tickets. Most die in week 3 because the only thing holding them up was a push
that ended.

### 13.2 The heart thesis

> The heart yearns to be accepted.

Every other memecoin asks the holder to **be right**. Being right is fragile -
the chart revokes it in an afternoon, and then they feel stupid and leave.

This one lets the holder **be good**. A drawdown cannot revoke that.

The spine line, which outperforms everything else we have:

> Too loud. Too intense. Too much. That's the shelter note on a search dog.
> **It's also what they said about you.**

Audience is a psychographic, not a demographic: people who have themselves been
called too much. The dog story is their story, told safely through an animal.

**The shame test.** Can a holder tell their partner what they bought without
wincing? Near-zero memecoins pass. This is the retention mechanism and the moat.

### 13.3 Integrity is the strategy, not a constraint

If the promise is acceptance, deception is self-cancelling. It gathers people at
their most vulnerable on the explicit premise that this one is different, then
confirms it is not. That is not a failed memecoin, it is real harm - and it
inverts the entire emotional thesis.

It is also the uncrowded lane. The deceptive path is saturated and getting
harder by the market's own account. The verifiable path has almost no
competition because it is slow and most operators will not do it.

### 13.4 The deck model

Roughly 50% engine, 50% flex. Know which is which before changing anything.

**ENGINE - never cut, never compromise:**
- the 1.5% charity flow and its on-chain verifiability
- the untouched wallet + a published distribution cadence (see 13.5)
- the "too much / they said about you" line
- every public claim being checkable in under a minute
- honest labelling of seed vs tax-derived funds

**FLEX - swap freely, test cheaply, kill fast:**
- which beneficiary (seasons)
- which communities (dog subs, SAR, furry cons, StockTwits)
- which platforms and which content formats
- paid amplification and raiders
- partners and thesis-carriers

### 13.5 The laundering-adjacency risk - READ THIS

A wallet that accumulates "charity" funds and never distributes is structurally
**indistinguishable from a laundering front or a slow rug**. This is the single
most common shape investigators and cynics look for.

Untouched proves integrity in the SHORT term only. Past a threshold it curdles
into hoarding and the optics invert. Correction to earlier guidance: untouched
is not permanently stronger than distributed.

**Required mitigations:**
1. Publish a distribution trigger BEFORE it is needed - e.g. "first distribution
   at $X or by date Y, whichever comes first". Ambiguity is the enemy.
2. Every distribution needs the PAIR: on-chain tx hash + written acknowledgement
   from the recipient. On-chain alone never proves the dollars landed.
3. Never imply the token will fund a beneficiary's headline goal unless the
   volume maths actually supports it. Say "contribute to", not "fund".
4. Get a CPA on constructive receipt before meaningful funds accrue. Funds in a
   wallet you control may be taxable income even if 100% is forwarded.
5. Check charitable-solicitation registration exposure. Collecting funds for a
   charity you have no documented relationship with carries real state-level risk.

### 13.6 Volume reality check

Pre-bond structure: **4% total** = 1% platform protocol fee + 3% tax split
**50/50** (1.5% dividends, 1.5% charity, untouched).

At 1.5% of volume, funding a $600,000 beneficiary goal requires roughly **$40M
cumulative volume**. Plan against the realistic base case, not the outlier.
Messaging must not promise what the maths cannot deliver.

### 13.7 Distribution beats awareness

Driving attention to a token that is hard to buy wastes the scarcest resource:
**first contact with an interested person**. You get one per person.

Before spending attention, either fix the buy path or measure completion rate on
it. If you do not know what share of interested people successfully buy, you do
not know anything.

### 13.8 Thesis-carrier over raiders

What moves a project is one credible person carrying an **arguable thesis**, not
volume of paid replies. Paid raiders are the low tier and cannot do this.
Finding one credible voice who genuinely believes the argument outranks any
amount of amplification spend.

### 13.9 Verification discipline

Repeated failure mode: asserting stale notes as current fact. Live state changes
and notes rot.

**Before stating any number, balance, follower count, fee split or account state:
check it.** Never quote a stored figure as current. Say "unverified" or go look.



---

## 14. Feedback loop formulas

Supplied by Gojo from the platform-thinking work. These are load-bearing.
Apply them BEFORE building anything, not as a review afterwards.

### 14.1 Idle asset hunting loop

The engine for finding new value in what you already own. Three steps:

1. **Identify idle assets** - existing but untapped. Customer base, data,
   relationships, credentials, archives.
2. **Design a value proposition per new side** - each new player type gets its
   own reason to show up, consistent with the core identity.
3. **Get players on board** - the hard part. This is the chicken-or-egg problem.

**Applied here.** Idle assets we already hold and were not using:
- 293 documented SDF dog stories, free and sourced
- Robinhood's own 2023 tweet - a credential nobody else can claim
- 22 real dog photos
- the WIF/Bateman background as perspective, not a boast
- the shelters themselves, who will amplify for free if told

### 14.2 Virtuous loop of network effects

More content -> more end users -> more contributors -> more content.

**Applied here:** more dog stories -> more dog people -> more people submitting
photos and stories -> more dog stories. The archive is built to run this loop.
The missing-photo CTA is the on-ramp for step three.

### 14.3 Viral content engagement formula

The one to check every piece of content against:

1. **Curiosity hook** - a name or statement that spikes interest immediately.
2. **Huge TAM** - ground it in a massive, relatable problem.
3. **Research with credibility** - data that forces the audience to listen.
4. **Close and open loops** - close the current curiosity gap while opening the
   next one. This is what sustains attention rather than spending it.
5. **Trim dead space** - remove everything non-essential. Drive to the payoff.

**Scored against our own material:**

| Element | Ours | Status |
|---|---|---|
| Curiosity hook | "Too much." / three dogs, two became billion dollar coins | strong |
| Huge TAM | most people love dogs. America needs 450 search teams, has half. | strong |
| Credibility | 450 vs 225 teams, 1 in 30, $130k per dog, all sourced | strong |
| Close/open loops | **weak** - we state facts and stop | FIX |
| Trim dead space | improving, was 1,703 words | ongoing |

**Point 4 is the gap.** We answer every question we raise in the same breath.
Nothing pulls the reader forward. Each block should resolve the previous
curiosity and open a new one.

### 14.4 Pitch narrative formula - the children's story

Seven beats, in order. Use for any deck or long-form pitch:

1. **The hook** - the injustice or the surprise
2. **The evidence** - research that proves the demand is real
3. **The practical solution** - what it actually is, concretely
4. **Traction** - proof of execution speed
5. **The ask** - one number, one milestone

Keep it at a level a child could follow. If a beat needs a caveat, it is
the wrong beat.

### 14.5 How to use these

Before building anything, answer:
- which idle asset does this activate?
- which loop does it feed?
- what curiosity does it open, and where does that get resolved?
- what dead space can be cut before it ships?

If a thing cannot answer those, it is decoration.
