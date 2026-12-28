# et al.

**Real research, one card at a time.**

et al. is a free web app for discovering real research papers. It works like a short-form feed: one full-screen card per paper, swipe up for the next. Each card starts with a playful headline and leads you down to the original study.

Live at **[et-al-cyan.vercel.app](https://et-al-cyan.vercel.app)**

![et al. share image: four flat drawings of research subjects on coloured circles](public/og.png)

## What it is

- **Every card is a real, hand-checked paper.** Nothing is invented. Version one has 15 papers.
- **The evidence is on the card itself:** the study design, whether it is peer reviewed or a preprint, and whether the summary comes from the abstract or the full paper.
- **Tell me more** opens three tabs: Understand (the finding), Investigate (how it was studied and what it doesn't show) and Read (a link to the original paper).
- **Guess before you see** on a few cards: make a call first, then find out what the study found.
- **Contested cards** have a second side you can swipe to, with other studies that point a different way.
- **Browse** has nine hand-tagged modes, such as Who studied this?, Myth check and Origin stories.
- **Saved** keeps the papers you bookmark.
- **A flat drawing of each paper's subject**, on a bold colour for its field.

There are no accounts, no tracking and no backend. Your picked fields, saved papers and guesses stay in your browser.

## How to run it

You need [Node.js](https://nodejs.org) 22.12 or newer.

```bash
git clone https://github.com/raman2705/et-al.git
cd et-al
npm install
npm run dev
```

Then open the address that `npm run dev` prints.

To make a production build in the `dist` folder:

```bash
npm run build
npm run preview
```

The live site deploys to Vercel each time `main` is pushed to GitHub.

## How it's built

- **React and Vite**, in plain JavaScript.
- **Tailwind CSS**, with CSS variables for the field colours.
- **Fonts:** Bricolage Grotesque, Inter and Newsreader, from Google Fonts.
- **No router library.** The URL hash holds the current view and paper (for example `#/paper/P006` or `#/browse/who`), so any card or mode can be shared as a link.
- **No backend.** All the content is one static file, and the browser's local storage holds your picks, saves and guesses.

Where things are:

| Path | What it holds |
|---|---|
| `src/data/papers.json` | Every paper's text, tags and links |
| `public/art/` | One SVG drawing per paper, named by paper id |
| `src/components/` | The screens and pieces: card, opened card, onboarding, Browse, Saved, About |
| `src/modes.js` | Which papers belong to each Browse mode |
| `src/picks.js` | Your picked fields and the For You order |
| `src/App.jsx` | Views, saving, guesses and shareable links |

## The decisions behind it

The short version:

- **Accuracy over volume.** Every card was checked by hand against its DOI and source pages, so the first version ships with 15 papers rather than hundreds.
- **Honesty up front.** Most people never open a card's deeper layers, so the study design and the quality of the source are shown on the card itself.
- **Active, not passive.** Guess before you see turns scrolling into something you do, and helps the finding stick.
- **Surprise built in.** For You follows the fields you pick, but every fourth card comes from outside them.
- **No likes, no tracking.** The Browse modes come from how each paper is tagged by hand, so they work with no users and no data collection.
- **Bold colour, calm reading.** Each field has its own colour, and the reading sheets stay white and quiet.
- **Pictures about the actual study.** Each drawing is a simple flat illustration of the paper's subject, made in code. No AI images and no stock images.
- **Zero cost.** No paid APIs, no accounts and no AI calls while you read.

The full list, with the reasons for each and the open questions, is in [DECISIONS.md](DECISIONS.md).

et al. was designed and built with Claude: the decisions and design in a Claude chat, the papers researched in a separate chat, and the code in Claude Code. Every summary was prepared ahead of time, and nothing is generated while you use the app.

## Credits

Every finding belongs to the researchers who did the work. et al. only points the way. These are the papers on the cards:

- **Pigeons’ discrimination of paintings by Monet and Picasso.** Shigeru Watanabe, Junko Sakamoto, Masumi Wakita. *Journal of the Experimental Analysis of Behavior*, 1995. [doi.org/10.1901/jeab.1995.63-165](https://doi.org/10.1901/jeab.1995.63-165)
- **Intestines of non-uniform stiffness mold the corners of wombat feces.** Patricia J Yang, Alexander B Lee, Miles Chan, Michael Kowalski, Kelly Qiu, Christopher Waid, Gabriel Cervantes, Benjamin Magondu, Morgan Biagioni, Larry Vogelnest, Alynn Martin, Ashley Edwards, Scott Carver, David L Hu. *Soft Matter*, 2021. [doi.org/10.1039/d0sm01230k](https://doi.org/10.1039/d0sm01230k)
- **Bumblebees socially learn behaviour too complex to innovate alone.** Alice D Bridges, Amanda Royka, Tara Wilson, Charlotte Lockwood, Jasmin Richter, Mikko Juusola, Lars Chittka. *Nature*, 2024. [doi.org/10.1038/s41586-024-07126-4](https://doi.org/10.1038/s41586-024-07126-4)
- **Aerosol generation by raindrop impact on soil.** Young Soo Joung, Cullen R Buie. *Nature Communications*, 2015. [doi.org/10.1038/ncomms7083](https://doi.org/10.1038/ncomms7083)
- **Controlling fracture cascades through twisting and quenching.** Ronald H Heisser, Vishal P Patil, Norbert Stoop, Emmanuel Villermaux, Jörn Dunkel. *PNAS*, 2018. [doi.org/10.1073/pnas.1802831115](https://doi.org/10.1073/pnas.1802831115)
- **Civic honesty around the globe.** Alain Cohn, Michel André Maréchal, David Tannenbaum, Christian Lukas Zünd. *Science*, 2019. [doi.org/10.1126/science.aau8712](https://doi.org/10.1126/science.aau8712)
- **Revisiting the Marshmallow Test: A Conceptual Replication Investigating Links Between Early Delay of Gratification and Later Outcomes.** Tyler W Watts, Greg J Duncan, Haonan Quan. *Psychological Science*, 2018. [doi.org/10.1177/0956797618761661](https://doi.org/10.1177/0956797618761661)
- **Natural Sleep and Its Seasonal Variations in Three Pre-industrial Societies.** Gandhi Yetish, Hillard Kaplan, Michael Gurven, Brian Wood, Herman Pontzer, Paul R Manger, Charles Wilson, Ronald McGregor, Jerome M Siegel. *Current Biology*, 2015. [doi.org/10.1016/j.cub.2015.09.046](https://doi.org/10.1016/j.cub.2015.09.046)
- **Reviving-like prosocial behavior in response to unconscious or dead conspecifics in rodents.** Wenjian Sun, Guang-Wei Zhang, Junxiang J Huang, Can Tao, Michelle B Seo, Huizhong Whit Tao, Li I Zhang. *Science*, 2025. [doi.org/10.1126/science.adq2677](https://doi.org/10.1126/science.adq2677)
- **Two distinct populations of dark comets delineated by orbits and sizes.** Darryl Z Seligman, Davide Farnocchia, Marco Micheli, Olivier R Hainaut, Henry H Hsieh, Adina D Feinstein, Steven R Chesley, Aster G Taylor, Joseph Masiero, Karen J Meech. *PNAS*, 2024. [doi.org/10.1073/pnas.2406424121](https://doi.org/10.1073/pnas.2406424121)
- **Measuring the Impact of Early-2025 AI on Experienced Open-Source Developer Productivity.** Joel Becker, Nate Rush, Elizabeth Barnes, David Rein. *arXiv*, 2025 (preprint). [arxiv.org/abs/2507.09089](https://arxiv.org/abs/2507.09089)
- **Rubber hands ‘feel’ touch that eyes see.** Matthew Botvinick, Jonathan Cohen. *Nature*, 1998. [doi.org/10.1038/35784](https://doi.org/10.1038/35784)
- **Sounds emitted by plants under stress are airborne and informative.** Itzhak Khait, Ohad Lewin-Epstein, Raz Sharon, Kfir Saban, Revital Goldstein, Yehuda Anikster, Yarden Zeron, Chen Agassy, Shaked Nizan, Gayl Sharabi, Ran Perelman, Arjan Boonman, Nir Sade, Yossi Yovel, Lilach Hadany. *Cell*, 2023. [doi.org/10.1016/j.cell.2023.03.009](https://doi.org/10.1016/j.cell.2023.03.009)
- **A shared meaning component across languages in the human brain.** Andrea Gregor de Varda, Saima Malik-Moraleda, Greta Tuckute, Evelina Fedorenko. *Nature Neuroscience*, 2026. [doi.org/10.1038/s41593-026-02523-6](https://doi.org/10.1038/s41593-026-02523-6)
- **When bubbles bounce or stick.** Xiangyu Zhang, Zhenbo Xu, Steven Wang, Kim Meow Liew. *Nature Communications*, 2026. [doi.org/10.1038/s41467-026-70921-2](https://doi.org/10.1038/s41467-026-70921-2)

Studies shown on the other side of contested cards:

- **Predicting Adolescent Cognitive and Self-Regulatory Competencies From Preschool Delay of Gratification: Identifying Diagnostic Conditions** (1990). [scholarworks.smith.edu/psy_facpubs/79/](https://scholarworks.smith.edu/psy_facpubs/79/)
- **The Impact of AI on Developer Productivity: Evidence from GitHub Copilot** (2023). [arxiv.org/abs/2302.06590](https://arxiv.org/abs/2302.06590)
- **We are Changing our Developer Productivity Experiment Design** (2026). [metr.org/blog/2026-02-24-uplift-update/](https://metr.org/blog/2026-02-24-uplift-update/)

Fonts: [Bricolage Grotesque](https://fonts.google.com/specimen/Bricolage+Grotesque), [Inter](https://fonts.google.com/specimen/Inter) and [Newsreader](https://fonts.google.com/specimen/Newsreader), all under the SIL Open Font License.

The drawings were made in code for this project.
