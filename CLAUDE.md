# CLAUDE.md

Read this whole file before every task. It is the single source of truth for this project. The reasons behind decisions are in `DECISIONS.md`.

## What we are building

**et al.** (always lowercase, with the full stop). A free web app for discovering real research, one card at a time. It works like a short-form feed: a full-screen card per paper, swipe up for the next. Each card leads from a playful headline down to the original paper.

What makes it different:
- **Every card is a real, hand-checked paper.** Nothing is invented.
- **Evidence is visible on the card itself**: study design, peer reviewed or preprint, summary from abstract or full paper.
- **Guess before you see** on some cards.
- **A flat drawing of each paper's subject**, on a bold colour for its field.

Goal: a polished public MVP for a product portfolio, built in about 2 days.

## How to work with me

- Do **one ticket at a time** from the build order at the bottom. Stop after each one and wait for me.
- When you stop, tell me in **3 plain lines** what you changed and **what to look at** in the browser. I'm learning as we go, so no unexplained jargon.
- Commit after each ticket (`T3: opened card`), then push to GitHub at the end of every ticket without asking.
- When telling me what to look at, point me only to the live Vercel link (https://et-al-cyan.vercel.app), never to local addresses such as localhost.
- Ask before adding any new dependency.
- If something is unclear, make the simplest reasonable call and tell me which call you made.

## Hard rules

- **Never write, rewrite or invent paper content.** All paper text comes from `src/data/papers.json`. Do not edit its text fields. If a field is null or missing, hide that part of the UI.
- **No AI-generated images, no stock images.** Pictures are only the SVG files in `public/art/`.
- **Zero cost.** No paid APIs, no backend, no accounts or login, no runtime AI calls.
- Works on phone and desktop.
- Accessible: real `<button>` and `<a>` elements, visible focus states, text contrast of at least 4.5:1, touch targets of at least 44px, and respect `prefers-reduced-motion`.
- No em dashes in any user-facing copy or in the README.

## Stack

- React + Vite, plain JavaScript
- Tailwind CSS (current version, with its Vite plugin), plus CSS variables for the colours below
- Data: `src/data/papers.json` (static)
- Saved papers and picked fields: `localStorage`, wrapped in try/catch
- No router library. Views are React state, with the URL hash for the current view and paper (`#/paper/P006`, `#/browse/who`) so links can be shared.
- Deploy: Vercel, from the GitHub repo `raman2705/et-al`

## Files you start with

- `data/papers.json`: move to `src/data/papers.json` in T1.
- `art/P001.svg` to `art/P015.svg`: move to `public/art/` in T1. One drawing per paper, named by paper id. Show them with `<img>` and `alt` set to the paper's headline. Each SVG already has the right viewBox.

## Data

Fields the UI uses:

| Field | Used for |
|---|---|
| `id` | Key, URL, art file name |
| `headline`, `hook` | Card |
| `short_summary` | Top of the Understand tab |
| `deeper_explanation`, `why_it_matters`, `key_findings` | Understand tab |
| `research_methodology`, `limitations`, `authors`, `original_paper_title` | Investigate tab |
| `publication_year`, `publication_venue` | Meta line, e.g. "Science · 2019" |
| `publication_type` | `preprint` shows **Preprint**; anything else shows **Peer reviewed** |
| `summary_source` | `abstract` shows **From the abstract**; `full_text` shows **From the full paper** |
| `evidence.design` | `lab_experiment` Lab experiment · `field_experiment` Field experiment · `randomised_trial` Randomised trial · `observational` Observational · `lab_and_modelling` Lab + model |
| `evidence.subjects` | `humans` Humans · `animals` Animals · `plants` Plants · `physical_system` Physical system |
| `evidence.sample` | Show as-is. Hide the row when null |
| `family` | Colour and field label (see Design) |
| `modes` | Which Browse modes a paper is in (see Modes) |
| `guess` | Guess-before-you-see question, or null |
| `competing_evidence` | Non-empty means the paper is **contested** |
| `integrity_status` | If it is not `no_specific_issue_identified_in_reviewed_sources`, show a short neutral note in Investigate: `contested_interpretation` "Experts disagree on how to read this." · `historical_preprint_updated` "The authors have since posted an update on this result." |
| `original_paper_url`, `open_access_full_text_url`, `doi` | Read tab |
| `estimated_reading_time_minutes` | Small "2 min" label |

Ignore for now: `discovery_modes`, `subtopic_tags`, `suggested_visual_concept`, `related_research_questions`, `verification_*`, `reading_time_basis`.

## Design

Style: playful and clean. A bold colour for each field, a flat drawing of the subject, and calm white sheets for reading.

### Colours

```
--ink:    #121212   text, buttons, bottom nav
--white:  #FFFFFF   reading sheets, pills
--cream:  #FFF8EC   background of onboarding, Browse, Saved
--track:  #F2F0EA   tab track, soft boxes
--rule:   #E4E1D8   table lines
--muted:  #555555   small labels on white
```

Field colours (card background, active nav item, highlight boxes):

| `family` | Label | Colour |
|---|---|---|
| `animals_nature` | Animals & nature | `#7BD389` |
| `physical_world` | Physical world | `#7CC6FE` |
| `mind_brain` | Mind & brain | `#FF8A80` |
| `society_behaviour` | Society & behaviour | `#FFD23F` |
| `ai_tech` | AI & tech | `#C3B1FF` |

Text on these colours is always `--ink`.

### Type (Google Fonts)

- **Bricolage Grotesque** 700 and 800: the wordmark, headlines, big buttons
- **Inter** 400 to 600: interface, labels, pills, tables
- **Newsreader** 400 and italic: long reading text and the hook

Wordmark: "et al." in Bricolage 800, lowercase, tight letter-spacing.

### The card (For You)

Full screen on a phone, one paper per screen, vertical scroll-snap.

1. **Top bar** (60px) on the field colour: wordmark on the left, a white pill with the field label on the right.
2. **Picture zone** (about 250px) on the field colour: the paper's drawing, centred, about 260×220.
3. **White sheet** filling the rest, top corners rounded 26px, padding 20px:
   - Meta line, Inter 12px 600, muted: "Nature Communications · 2015"
   - Headline: Bricolage 800, 30px, line-height 1.05
   - Hook: Newsreader italic, 19px
   - Small evidence table (rows with a label on the left, value on the right, 14px, lines in `--rule`): Design, Sample (only if present), Status (Peer reviewed or Preprint), Summary (from the abstract or full paper)
   - Buttons at the bottom: "Tell me more" (ink pill, 56px tall, white text) and a round 56px save button (outlined, bookmark icon, filled when saved)
4. **Bottom nav** (60px, ink background): For you, Browse, Saved. The active item is in the current field colour, the others white.

**Guess cards** (papers where `guess` is not null): before the reveal, the white sheet shows a small ink pill "Before you look", the question (Bricolage 800, 27px), two 56px pill buttons with the two options, and a "Skip, just tell me" text link. After a pick, show one line ("You guessed More. You called it." or "You guessed Fewer. It went the other way."), then the normal card. Remember guesses in localStorage so a card isn't asked twice.

### The opened card

Opens from "Tell me more". On a phone it slides up over the card. On desktop it is a panel on the right.

- A 104px strip of the field colour at the top, with a small version of the drawing and a round ink close button (48px).
- A white sheet, top corners rounded 26px: meta line, headline (Bricolage 800, 23px), then a tab switcher. The track is `--track`, the active tab is ink with white text, and the tabs are **Understand**, **Investigate** and **Read**.
- **Understand**: `short_summary`, then `deeper_explanation` in Newsreader 18px, line-height 1.55. Then a "Why it matters" box in the field colour (radius 18px, Bricolage 700, 19px). Then "Key findings" as a simple list.
- **Investigate**: the full evidence table (Design, Who, Sample, Status, Summary). "How they studied it" with `research_methodology` in Newsreader. A "What this doesn't show" box in `--track` listing `limitations`. "The paper": title in Newsreader 18px, then authors, venue and year. The integrity note if there is one.
- **Read**: one Newsreader line ("You've had the short version. The original paper has the full method, the data and the authors' own caveats."), a "Read the paper" ink button linking to `original_paper_url` (new tab), a "Free full text" link if `open_access_full_text_url` is present, and the DOI in small text.

### Onboarding

Shown once, on first visit. Cream background.

- A row of 4 drawings (P001, P004, P006, P012), each on a circle of its field colour, slightly tilted and overlapping.
- "et al." in Bricolage 800, 68px. "Real research, one card at a time." in Bricolage 700, 22px. "Pick what you're curious about. We'll still surprise you now and then." in Inter 15px.
- Five field chips (46px tall, 2px ink border, pill shape). When picked, a chip fills with its field colour and shows a tick.
- "Start reading" ink button, plus a small line: "No account needed. Your picks stay on this device."
- Save picks in localStorage. If nothing is picked, treat it as all fields.

### Browse

Cream background. "Browse" in Bricolage 800, 36px, with the wordmark small on the right. A horizontal row of mode chips (selected chip is ink, others outlined), then the mode's one-line description and paper count. Then a two-column masonry grid of tiles: each tile has the field colour, 20px corner radius, the drawing, a meta line ("Animals & nature · 2021") and the headline (Bricolage 700, 17px). Tapping a tile opens that paper's card.

### Saved

Same grid as Browse, showing saved papers. Empty state: "Nothing saved yet. Tap the bookmark on any card to keep it here."

### Desktop (900px and wider)

Keep it simple. The card stays phone-width (about 420px), centred, with the field colour filling the rest of the screen behind it. The opened card shows as a 440px panel to the right of the card instead of sliding up. The bottom nav becomes a small top bar. Browse and Saved use 3 or 4 columns, max width 1100px. Arrow keys move between cards.

### Motion

Subtle: card snap, sheet slide, small press feedback on buttons. Under `prefers-reduced-motion`, no slides, just instant changes.

## Modes

Shown in Browse, in this order:

| id | Name | Description | Which papers |
|---|---|---|---|
| `surprise` | Surprise me | Fields you didn't pick. | Papers whose `family` is not in the user's picks. If they picked everything, a random 5. |
| `who` | Who studied this? | Real research that sounds made up. | `modes` includes `who` |
| `contested` | Contested | Findings with evidence on both sides. | `competing_evidence` is not empty |
| `rabbit` | Rabbit hole | Start somewhere and keep going deeper. | `modes` includes `rabbit` |
| `cross` | Crossovers | One question, explored by different fields. | `modes` includes `cross` |
| `myth` | Myth check | What people believe, next to what studies found. | `modes` includes `myth` |
| `why` | Why does that happen? | Everyday moments, explained by research. | `modes` includes `why` |
| `origin` | Origin stories | The papers that started a field. | `modes` includes `origin` |
| `fresh` | Fresh | Published in the last year or so. | `publication_year` is this year or last year |

If a mode has fewer than 3 papers, show them plus a small note: "More papers coming soon."

**For You order:** papers from the user's picked fields first, but every 4th card comes from a field they didn't pick. Shuffle once per visit.

## Build order (tickets)

**Day 1**
- **T1 Setup.** Vite + React + Tailwind. Fonts and colours. Move the data and art into place. A plain page listing all 15 headlines with their drawings, to prove everything loads. Commit. (I'll do the first push myself, then connect Vercel.)
- **T2 The card.** The card design above, with all 15 papers in a vertical scroll-snap feed. Save button can be visual only for now.
- **T3 Opened card.** Tell me more, with the three tabs. Slides up on a phone.
- **T4 Onboarding and For You order.** First-visit onboarding, saved picks, the For You ordering rule.

**Day 2**
- **T5 Browse and Saved.** Modes, the masonry grid, the empty states. Saving works and persists.
- **T6 Guess before you see.** On the 4 papers that have `guess`.
- **T7 Desktop layout.** As described above.
- **T8 Contested pairs.** STOP before building this one. The design will come from a mockup first. Ask me for it.
- **T9 Polish.** About page (what et al. is, how papers are chosen and checked, what the badges mean), page title and description, a share preview image, focus states, reduced motion, a final check on a phone and a laptop.
- **T10 README.** What it is, how to run it, the decisions behind it (link to `DECISIONS.md`), and credits to the papers' authors.
