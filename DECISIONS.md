# Decisions

Product and design decisions for et al., with the reason for each.

## 2026-12-18

**Name: et al.**
It's the phrase on nearly every research paper, meaning "and others". It's a small in-joke from inside research, short enough for a masthead. Always lowercase.

**An open feed, not a daily deck.**
A daily deck that ends was considered and left out for now. The main experience is a For You feed based on the fields a person picks. Every fourth card comes from outside their picks, so it still surprises them.

**Hand-checked content only.**
Every card is a real paper, checked against its DOI and source pages. No AI summaries at runtime. Accuracy over volume: version one ships with 15 papers.

**Evidence on the card itself.**
Most people never open a card's deeper layers, so the honest parts are visible up front: study design, peer reviewed or preprint, and whether the summary comes from the abstract or the full paper.

**Guess before you see, on a few cards.**
Guessing first makes the finding stick and turns scrolling into something active. In version one it's only on papers with a clean two-way answer (4 of 15). The questions are drafts, to be checked before launch.

**Nine modes, tagged by hand.**
Surprise me, Who studied this?, Contested, Rabbit hole, Crossovers, Myth check, Why does that happen?, Origin stories and Fresh. They come from how each paper is tagged, not from likes, so they work with no users and no tracking. Thin modes say "more coming soon" until the library grows.

**Look: bold colour, calm reading.**
Three directions were mocked up (journal, index card, bold colour). Bold colour won for energy, with the calm white reading sheet borrowed from the journal direction, because it reads better. Each field has its own colour.

**Pictures: one flat drawing per paper, made in code.**
Abstract generated art felt too "artist" and too AI. A free 3D icon set and a plain icon set were also tried. Simple flat drawings of each paper's subject won: playful, consistent, and about the actual study.

**Built with Claude only.**
Decisions and design in a Claude chat, building in Claude Code, papers researched in a separate chat.

## Open

- Guess questions for P003, P006, P008 and P011 need a final check.
- P006's headline says "report"; the study measured emailing the owner. Consider "return".
- P014 and P015 (2026 papers): confirm DOIs by hand.
- Sample sizes marked `to_verify` in 9 papers: add only from the paper itself.
- Contested pairs: design still to be mocked up.
- The mice and marshmallow drawings could use another pass.
