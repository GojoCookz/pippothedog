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
