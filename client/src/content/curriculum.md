# The Complete Online Poker Curriculum

**Beginner → advanced · 6-max No-Limit Hold'em cash · micro-stakes → low-stakes**

*Generated 2026-12-29 from `poker/content.py` and `poker/plan_data.py` by `poker/build.py`.*

> **Honest framing first.** Poker is a skill game with a built-in house edge (rake). Most players lose money. Nothing here guarantees profit, a win rate, or an income. This plan is built to give you a real, measurable edge, protect your bankroll, and tell you honestly when you are **not** ready to move up. Play only with money you can afford to lose, check the law where you live, and follow your poker site's terms of service.

## Contents

1. [Read this first: what this plan is and how to use it](#1-read-this-first)
2. [The deal: what poker can and cannot give you](#2-the-deal-what-poker-can-and-cannot-give-you)
3. [Your lane, bankroll and move rules](#3-your-lane-bankroll-and-move-rules)
4. [How to study: the loop that makes this work](#4-how-to-study-the-loop-that-makes-this-work)
5. [The curriculum: stages 1–10, lesson by lesson](#5-the-curriculum)
6. [Progression gates and checklists](#6-progression-gates-and-checklists)
7. [Integrity, safety and the rules](#7-integrity-safety-and-the-rules)
8. [FAQ: honest answers to the questions everyone asks](#8-faq-honest-answers)
9. [Using the study tracker](#9-using-the-study-tracker)
10. [After the first 12 weeks](#10-after-the-first-12-weeks)
11. [Files, regeneration and verification](#11-files-regeneration-and-verification)

## 1. Read this first

This document is the go-to guide for the whole journey. It is written for one specific lane on purpose, because switching between tournaments, Spin & Gos, PLO, rush/fast-fold and 9-max tables in your first months is the fastest way to learn nothing deeply.

### What's in the app and the repository

Everything you use day to day lives inside the **Study Tracker web app** (`poker-web/`): open one URL on any device, sign in, and work from its tabs. The written guides are built into the app's **Library** tab as well.

| Where | What it is | How to use it |
|---|---|---|
| Library tab · [Full lesson plan](curriculum.md) | This document | Read Sections 1–4 once, then work through one stage at a time |
| Library tab · [Resource directory](resources.md) | Curated free resource directory + optional books | Open when a lesson points to a resource; don't binge |
| Library tab · [Appendices: math, heuristics, glossary](appendices.md) | Math formulas, playbook heuristics, sizing tables, glossary, FAQ extras | Reference during drills and hand reviews |
| Study Tracker web app (`poker-web/`) | Dashboard, Sessions, Bankroll, Leaks, Drills, Curriculum, Library, Weekly Review, Resources, Settings / Data | Sign in from any device; log every session, lesson, leak, drill and gate |
| [Variance / bankroll simulator](variance_sim.py) | Variance / bankroll Monte Carlo simulator (project folder) | Run it when you doubt whether a downswing is normal |
| `curriculum.json` | Machine-readable version of the whole plan (project folder) | For scripts, Notion/Anki imports, or checking numbers |
| `poker/build.py`, `model.py`, `md_docs.py`, `content.py`, `plan_data.py`, `check_links.py`; `poker-web/` app source | Source files | Edit the content, then rebuild the docs, seed data and Library copies with one command |

### The plan on one page

| Item | Decision |
|---|---|
| Game and format | 6-max No-Limit Hold'em cash games |
| Stack depth | 100 big blinds |
| Starting stake | $0.02/$0.05 (5NL) |
| Starting bankroll | $500 = 100 buy-ins at 5NL |
| Table cap | 2 tables in week 1; 3–4 after that, only while focus stays ≥ 4/5 |
| Session stop | Stop at −3 buy-ins or 2 hours, whichever comes first; tilt ≥ 4/5 ends the session immediately |
| Weekly stop | Two consecutive −3 buy-in sessions → done for the day and a mandatory review before playing again |
| Move up when | 30,000–50,000 hands at the current stake with a positive measured win rate + 50 buy-ins for the next stake + the stage gates passed |
| Move down when | Drop a stake whenever the bankroll falls below 30 buy-ins for the current stake |
| Weekly rhythm | 3–4 sessions, ~4,400 hands/week (50k in 12 weeks), 3–5 hours of study, one leak focus per week |
| Never | Bots, real-time assistance (RTA), collusion, account sharing, and any HUD/tracker your site does not allow |

**Bottom line:** one lane, one chart set, one leak per week, 3 sessions a week, 72 lessons (108 lesson hours in total; 62 hours in the 12-week starter path), one solver spot per week once you reach Stage 4, and a hard rule that you do not move up until both the bankroll and the skill gates say so.

### The 12-week starter roadmap

The first 12 weeks take you from setup to a 50,000-hand sample at 5NL, with preflop and postflop playbooks, solver-study habits, and the mental-game routines that keep you in the game. It assumes roughly 9–11 hours per week: 3–4 play sessions (~4–5 h), 3–5 h of lessons and drills, and 1–1.5 h of review. **That pace is ambitious.** If you have 5–6 hours per week, the same gates simply take 18–24 weeks. Gates matter; the calendar is a target.

| Week | Lessons | Lesson time | Play this week | Cumulative hands | Focus / checkpoint |
|---:|---|---:|---|---:|---|
| 0 | 1.1, 1.2, 1.3, 1.4, 1.5 | 4 h | Setup week: no real-money play needed until the checklist is complete. | 0 | Read, write the rules, install tools, open the tracker. |
| 1 | 1.6, 2.1, 2.2 | 3.5 h | 3 sessions × 60 min at 2 tables (~1,000 hands). | 1,000 | Apply one open-range chart strictly, even when bored. |
| 2 | 2.3, 2.4, 2.5 | 4.5 h | 3 sessions × ~100 min at 3 tables (~4,400 hands). | 5,400 | 3-bet, BB-defense and SB drills before play. |
| 3 | 2.6, 2.7, 2.8, 3.1 | 5 h | 3 sessions × ~100 min at 3 tables (~4,400 hands). | 9,800 | Take the 100-question preflop quiz; write the one-page preflop playbook. |
| 4 | 3.2, 3.3, 3.4 | 5 h | 3 sessions × ~100 min at 3 tables (~4,400 hands). | 14,200 | Pot-odds and EV drills before each session. |
| 5 | 3.5, 3.6 | 4 h | 3 sessions × ~100 min at 3–4 tables (~4,400 hands). | 18,600 | Classify 10 flops a day; start the flop heuristic. |
| 6 | 3.7, 3.8 | 4 h | 3 sessions × ~100 min at 3–4 tables (~4,400 hands). | 23,000 | Turn and river review; compute value:bluff ratios. |
| 7 | 3.9, 3.10, 4.1 | 5 h | 3 sessions × ~100 min at 3–4 tables (~4,400 hands). | 27,400 | Postflop checkpoint; finish 30 deep hand reviews. |
| 8 | 4.2, 4.3, 5.1 | 5 h | 3 sessions × ~100 min at 3–4 tables (~4,400 hands). | 31,800 | First documented solver spot; write a player-type table. |
| 9 | 4.4, 4.5, 5.2 | 6 h | 3 sessions × ~100 min at 3–4 tables (~4,400 hands). | 36,200 | Build the one-page flop playbook; HUD only if your site allows it. |
| 10 | 4.6, 4.7, 5.3 | 6 h | 3 sessions × ~100 min at 3–4 tables (~4,400 hands). | 40,600 | Run full solver cycles; practise exploitative adjustments. |
| 11 | 4.8, 5.4, 7.1 | 5.5 h | 3 sessions × ~100 min at 3–4 tables (~4,400 hands). | 45,000 | Pool-reads list; compute standard error and downswing expectations. |
| 12 | 5.5, 7.2, 7.5 | 4.5 h | 3–4 sessions (~5,000 hands) + 12-week review. | 50,000 | Tilt protocol, table selection, weekly review; plan months 4–9. |

Starter-path lesson time totals **62 hours** across weeks 0–12. The remaining lessons (the rest of Stage 5, Stage 6, the rest of Stage 7, and the Stage 8 master cycle) cover months 4–9. Stages 9–10 are electives and are deliberately last.

**How to read a week:** each week has 3–4 play sessions and 2–4 short study blocks. The study loop is in Section 4. If a week goes badly, do not add tables or hours to catch up; repeat the week's play target and keep the same one leak focus until it is fixed.

> **Reality check on the pace:** 50,000 hands in 12 weeks is about 4,400 hands per week, which at 3–4 tables is roughly 4–5 hours of play plus review. That is doable for many people, but it is not a casual pace. If you are behind, extend the calendar by weeks 13, 14, 15… rather than cutting review or adding tables.

## 2. The deal: what poker can and cannot give you

### 2.1 Poker is zero-sum before rake and negative-sum after rake

Every chip you win comes from another player. Before rake, the table is zero-sum. After rake, the table is negative-sum: the house takes a fee from pots or tournaments, so the average player loses. Your long-run profit is therefore:

> **Your profit = opponent mistakes − rake − your own mistakes**

That single sentence explains almost everything in this plan:

- **Being 'unexploitable' is not the same as being profitable.** A GTO/Nash equilibrium strategy cannot be exploited by an optimal opponent, but against real opponents who call too much, chase too much and bluff too little, it leaves money on the table. It also does not beat rake on its own; equilibrium players can still lose to the house.
- **Your edge has to be bigger than the rake.** This is why micro-stakes games, which often have high rake relative to the pot, reward tighter preflop standards, fewer marginal out-of-position calls, and more value-driven lines.
- **The money is in the mistakes, and mistakes live in specific opponents and specific spots.** Table selection, game selection and exploitative adjustments are not 'advanced extras'; they are where low-stakes profit comes from.
- **'Variable' strategy means correct mixing, not random play.** In solver terms, a mixed strategy plays the same spot with different actions at specific frequencies so the opponent cannot profitably exploit either action. 'I'll just click random buttons so they can't read me' is not that. At micro-stakes, you should mostly use the highest-EV pure action for that pool and only mix where the EV difference is small.

### 2.2 Realistic income: do the math before you dream

Win rate is measured in **bb/100** (big blinds won per 100 hands). A good micro-stakes learner might eventually reach 5–15 bb/100 after rake; many players never get there, and a 5 bb/100 win rate over 100,000 hands is already a solid result. Here is what win rates mean in money, assuming 1,000 hands per hour (for example 4 tables at 250 hands per table-hour) and that the win rate is real and sustained:

| Stake | BB | Buy-in (100bb) | $/hr at 2.5 bb/100 | $/hr at 5 bb/100 | $/hr at 10 bb/100 | Hours for $1,000/mo at 5 bb/100 | Typical month (100h) at 5 bb/100 |
|---|---:|---:|---:|---:|---:|---:|---:|
| 2NL | $0.02 | $2.00 | $0.50 | $1.00 | $2.00 | 1000 h | $100.00 |
| 5NL | $0.05 | $5.00 | $1.25 | $2.50 | $5.00 | 400 h | $250.00 |
| 10NL | $0.10 | $10.00 | $2.50 | $5.00 | $10.00 | 200 h | $500.00 |
| 25NL | $0.25 | $25.00 | $6.25 | $12.50 | $25.00 | 80 h | $1,250.00 |
| 50NL | $0.50 | $50.00 | $12.50 | $25.00 | $50.00 | 40 h | $2,500.00 |
| 100NL | $1.00 | $100.00 | $25.00 | $50.00 | $100.00 | 20 h | $5,000.00 |
| 200NL | $2.00 | $200.00 | $50.00 | $100.00 | $200.00 | 10 h | $10,000.00 |

Read that table honestly:

- At **5NL**, 5 bb/100 is **$2.50/hour**. That is the realistic scale of your first months. It will not replace income.
- At **5NL and 5 bb/100**, you need **400 hours (≈400,000 hands)** to make $1,000 in a month. At 10 bb/100, 200 hours.
- At **25NL**, 5 bb/100 is $12.50/hour; at **50NL**, $25/hour; at **100NL**, $50/hour. Stakes matter far more than grinding more tables at 5NL.
- Your **first 12 weeks at 5NL** target 50,000 hands. At 5 bb/100 that is 2,500 bb = **$125**; at 10 bb/100, **$250**. If you finish with a positive win rate and a working study routine, that is a successful 12 weeks even if the dollar figure looks small. You are buying skill and proof, not a paycheck.
- Moving up requires both bankroll and a proven win rate. Trying to force $500 into fast income by moving up early is exactly how the $500 disappears.

*Assumptions: post-rake win rate, 1,000 hands/hour for every stake (real speed varies by site, table count and format), no downswings, no taxes, and no time off. Taxes on winnings apply in most places; records matter (Stage 7).*

### 2.3 Variance is part of the job, not a sign you are broken

Your results over a small sample are dominated by luck. For 6-max cash, a standard deviation of roughly **70–100 bb/100** is typical. Using 90 bb/100 as a middle estimate for a player whose true win rate is 5 bb/100:

| Hands | Standard error (bb/100) | 95% CI for a 5 bb/100 true win rate | P(measured result is a loss) |
|---:|---:|---|---:|
| 10,000 | ±9.00 | -12.64 to +22.64 bb/100 | 28.9% |
| 25,000 | ±5.69 | -6.16 to +16.16 bb/100 | 19.0% |
| 50,000 | ±4.02 | -2.89 to +12.89 bb/100 | 10.7% |
| 100,000 | ±2.85 | -0.58 to +10.58 bb/100 | 3.9% |
| 200,000 | ±2.01 | +1.06 to +8.94 bb/100 | 0.65% |
| 500,000 | ±1.27 | +2.51 to +7.49 bb/100 | <0.01% |

- Over **10,000 hands**, your 95% confidence interval runs from roughly **−12 to +22 bb/100**. A 10k-hand graph says almost nothing about your true win rate.
- Even with a true 5 bb/100 edge, there is still roughly a **28% chance** of being behind after 10k hands, a **10–11%** chance after 50k hands, and about **4%** after 100k hands.
- Downswings of **20–40 buy-ins** happen to winning players. This is why the bankroll rules use 30–50+ buy-ins and why the local simulator (`variance_sim.py`) exists. Run it once so the numbers feel real.

Risk of ruin is the probability of losing the entire bankroll before making it back. Under a simple continuous approximation with a true 5 bb/100 win rate and 90 bb/100 standard deviation:

| Buy-ins (100bb each) | Risk of ruin (continuous approximation, 5 bb/100, SD 90) |
|---:|---:|
| 20 | 8.5% |
| 25 | 4.6% |
| 30 | 2.5% |
| 40 | 0.72% |
| 50 | 0.21% |
| 100 | <0.01% |

Those figures are illustrative, not guarantees: they assume your true win rate is really 5 bb/100. If your true win rate is 2 bb/100, the risk at 30 buy-ins rises to roughly 14% and at 50 buy-ins to roughly 8.5% (run `.venv/bin/python poker/variance_sim.py --win-rate 2` to see it). **If you are not sure your win rate is positive, act as if it isn't.** No bankroll rule can protect a losing player; it can only protect a winning player from bad luck.

### 2.4 The things this plan will not do

- It will not guarantee profit, a specific win rate, or any income. Nobody can honestly do that.
- It will not give you a bot, a real-time solver, a table-scraping script, or any automation that plays hands for you. Those violate poker site terms, get accounts closed and funds frozen, and are cheating. **Offline solver study is encouraged; real-time assistance during play is prohibited.**
- It will not decide for you whether online poker is legal in your jurisdiction, or handle your taxes. It tells you to check both.
- It will not encourage you to use rent, emergency, or borrowed money. Ever.

## 3. Your lane, bankroll and move rules

### 3.1 The lane

| Rule | Commitment |
|---|---|
| Format | **6-max No-Limit Hold'em cash games**, **100 big blinds** deep. No tournaments, Spin & Gos or PLO until the cash foundations and electives are reached. |
| Starting stake | **$0.02/$0.05 (5NL)**. |
| Bankroll | **$500 = 100 buy-ins at 5NL** — money that is fully separate from rent, food, debt and emergency savings. |
| Tables | **2 tables in week 1; 3–4 after that, only while focus stays ≥ 4/5**. |
| Session stop | **Stop at −3 buy-ins or 2 hours, whichever comes first; tilt ≥ 4/5 ends the session immediately**. |
| Weekly stop | **Two consecutive −3 buy-in sessions → done for the day and a mandatory review before playing again**. |
| Move up | **30,000–50,000 hands at the current stake with a positive measured win rate + 50 buy-ins for the next stake + the stage gates passed**. |
| Move down | **Drop a stake whenever the bankroll falls below 30 buy-ins for the current stake**. |
| Prohibited | **Bots, real-time assistance (RTA), collusion, account sharing, and any HUD/tracker your site does not allow**. |

**If $500 is not fully discretionary money, do not deposit it.** A smaller bankroll is fine: $100 at 2NL is 50 buy-ins, and the same plan works with the stakes scaled down. The one thing you must not do is play 5NL with money you are afraid to lose — 'scared money' makes every decision worse.

### 3.2 Move-up and move-down thresholds

Bankroll thresholds below are **total bankroll**, not profit. 'Positive measured win rate' means over the stated sample at the current stake, after rake, with your actual results. If the sample is smaller than the range, you have not met the gate.

| Move | Bankroll needed (50 buy-ins at next stake) | Hands and skill gate | Move-down trigger (total bankroll) |
|---|---|---|---|
| 2NL → 5NL | $250 (50 × $5) | 20k–30k hands at 2NL with a positive measured win rate + stages 1–2 gates | Below $60 (30 × $2) → stop, review, replenish only from discretionary money |
| 5NL → 10NL | $500 (50 × $10) | 30k–50k hands at 5NL with a positive measured win rate + stages 2–3 gates | Below $150 (30 × $5) → drop to 2NL |
| 10NL → 25NL | $1,250 (50 × $25) | 50k–100k hands at 10NL with a positive measured win rate + stages 4–6 gates | Below $300 (30 × $10) → drop to 5NL |
| 25NL → 50NL | $2,500 (50 × $50) | 100k+ hands at 25NL with a positive measured win rate + stage 8 gate | Below $750 (30 × $25) → drop to 10NL |
| 50NL → 100NL | $5,000 (50 × $100) | 100k+ hands at 50NL with a positive measured win rate + stage 8 gate | Below $1,500 (30 × $50) → drop to 25NL |

**Move-up procedure (all must be true):**

1. Bankroll is at least 50 buy-ins for the next stake (and at least 30 buy-ins for the current stake).
2. You have 30,000–50,000 hands at the current stake with a positive measured win rate (more for higher stakes).
3. The relevant stage gates in Section 6 are checked off in the tracker.
4. You write the move-up in the tracker *before* playing the first hand at the new stake, and you set the new move-down threshold in advance.

**Shots:** A **shot** is a planned, limited trial at the next stake before you have the full 50 buy-ins. Requirements: at least 30k–50k hands of positive results at your current stake, at least 25 buy-ins for the target stake, and a written plan. Play 5 sessions or 5,000 hands (whichever comes first); if you lose 5 buy-ins at the higher stake, move back down until you have 50 buy-ins. A shot is not a way to chase losses or skip gates.

**Why 50 buy-ins to move up but 30 to move down?** Moving up adds tougher opponents and a new rake structure while your edge is unproven; moving down is damage control and should happen quickly. The gap between the two thresholds prevents bouncing up and down on every short-term swing.

## 4. How to study: the loop that makes this work

### 4.1 The daily loop

Every play session follows the same three-part loop:

| Phase | Time | What you do |
|---|---|---|
| **Drill** | 10–15 min | One focused drill from the catalogue below, or a warm-up from your own playbook: preflop ranges, the week's leak, pot-odds formulas. |
| **Play** | 60–90 min | 2–3 tables in week 1, then 3–4 max. Follow the chart and playbook. Mark hands as you play (a note or timestamp) rather than trying to solve them mid-session. |
| **Review** | 20–30 min | Review **3 hands** only, using the five-step method below. Write one line: what is the root cause and the rule to change? |

**Weekly rule: one leak per week.** At the end of each week you choose exactly one leak (the most expensive one, not the most interesting one), log it, attach a drill, and make it the warm-up focus for the next week's sessions. Everything else waits in the leak journal.

### 4.2 A weekly rhythm that fits a normal life

| Day | Block | Time |
|---|---|---|
| Mon | Rest or optional 15-min review of last week's leak | 0–15 min |
| Tue | Warm-up + play + review (3 hands) | 90–120 min |
| Wed | Lesson read + drill | 45–60 min |
| Thu | Warm-up + play + review (3 hands) | 90–120 min |
| Fri | Rest | 0 |
| Sat | Warm-up + play (one 10-min break halfway) + review (3 hands) | 90–140 min |
| Sun | Weekly review (30–45 min) + next week's lesson or solver spot (30–45 min) | 60–90 min |

Play time is 4–6 hours; study/review is 2–4 hours. Adjust to your real schedule, but **never trade review time for more tables**. Three reviewed sessions beat seven unexamined ones.

### 4.3 The five-step hand review

Use this for every hand you mark. It works for a $2 pot or a $200 pot.

1. **Facts only.** Positions, stacks, pot and SPR, board, each action and sizing, any read or stat. No results yet, no 'he always has it'.
2. **Ranges.** Write both players' approximate ranges on each street. Use hand classes (e.g., 'top pair+, sets, flush draws, AQ/AK floats') rather than trying to name one hand.
3. **Alternatives.** List the reasonable actions and sizes (check, 1/3, 2/3, pot, all-in). What was your plan on the next street for each?
4. **Math.** Compute the pot odds or required equity; estimate your equity against the range; compare the EV of at least one alternative line. Use a calculator for the final check.
5. **Verdict and rule.** Name the root cause (range error, sizing error, math error, tilt/emotion, fatigue/focus, or unknown/variance). Write a one-line rule for the playbook and, if the leak is recurring, a drill. If the decision was fine and you lost, write **'no change'** — that is a valid and important outcome.

Root-cause categories: **Range error** — I misread what hands my opponent could have on this street; **Sizing error** — The action was right but the size was wrong for the range/pot/SPR; **Math error** — Pot odds, equity, EV or ratio was miscalculated or ignored; **Tilt / emotion** — I was reacting to a previous hand, bad beat, or wanting to 'get it back'; **Fatigue / focus** — I auto-piloted, misclicked, or played too many tables; **Unknown / variance** — Decision was reasonable; the result was just variance — write 'no change' and move on.

### 4.4 Drill catalogue

| Drill | What it trains | How to do it | Pass bar |
|---|---|---|---|
| **Preflop range quiz** | Opens, 3-bets, BB defense, SB plan, facing 3-bets | 25–50 random 'seat + hand + situation' prompts; answer before checking the chart | ≥ 90% on a 50-hand quiz; repeat misses the next day |
| **Pot-odds sprint** | Required equity, MDF and alpha | 10 mixed spots on paper, then check with the calculator | 10/10; must be able to explain each formula |
| **Value:bluff ratio drill** | River sizing and indifference | Derive the ratio for 1/3, 1/2, 2/3, 3/4, 1×, 1.5× and 2× pot bets | 6/7 exact, all within one combo |
| **Equity estimation** | Hand vs range, not hand vs hand | Estimate five matchups first, then run a free calculator | Within 5 percentage points on 4/5 |
| **Board-texture classification** | Range vs nut advantage | 10 flops a day: dry/wet, static/dynamic, range advantage, first-pass plan | 8/10 sensible plans before checking a solver |
| **Solver prediction reps** | Reading solver outputs | Predict aggregate bet/check frequency and two hand classes, then reveal | Track hit rate weekly; aim for direction and size, not exact % |
| **Combo-counting** | Hand reading and blockers | Count combos of chosen hand classes on each street as cards are removed | Within 10% of the true count |
| **Blocker selection** | River bluff selection | Choose three bluff combos from a range, then compare with the solver and write why | Blocker logic matches solver's top choices most of the time |
| **Session warm-up** | Chart recall and focus | 10 minutes reviewing your own playbook and preflop ranges before every session | Done before ≥ 80% of sessions |
| **Tilt and energy check-in** | Self-awareness | Rate energy, focus and tilt 1–5 before the session and every 45 minutes | Logged for ≥ 90% of sessions |
| **Weekly review** | Leak prioritisation | 30–45 minutes: read the week's notes, pick one leak, one drill, one process goal | Review saved every week; next week's focus is written down |

### 4.5 What 'internalize simplified heuristics and correct frequencies' actually means

Solvers output dense, spot-specific mixed strategies: for a given board, ranges, stack depth, bet sizes and rake settings, they report what fraction of each hand class bets, checks, calls or raises, and the EV of each action. There are millions of possible spots. Nobody memorizes them all, and trying to is a trap. What strong players actually carry into a session is a small set of **heuristics** plus a feel for **frequencies and prices**. Here is how to extract that from solver output without drowning:

**1. Follow large EV differences; don't sweat the coin flips.** If the solver says a hand should bet 100% of the time and checking loses 0.6 bb, that is a rule. If it bets 55% and checks 45% and the EV difference is 0.01 bb, that is noise for a human playing micro-stakes — pick one action, usually the one that fits your simplified range, and move on. Ask **'how much does the wrong choice cost?'**, not just **'what is the exact frequency?'**

**2. Learn the aggregate, then the exceptions.** For each recurring spot, write down what the whole range does before worrying about individual hands: e.g., 'BTN vs BB, A-high rainbow flop: bet 25–33% pot with most of the range; check some weak Ax and KQ.' Then note the hand classes that deviate and why (blockers, showdown value, draws). Group spots by **position, role (preflop raiser vs caller), board texture and stack depth**, not by exact cards.

**3. Ratios and prices do the heavy lifting.** Much of solver play is just pot odds and indifference, which you can derive from scratch:

- **River value:bluff ratio.** A half-pot river bet gives the caller 3:1, so they need 25% equity. For the bettor to be indifferent to bluffing, about **25% of the betting range should be bluffs**, i.e. **3 value combos per 1 bluff**. A pot-sized bet needs 33% bluffs (2:1); a 2× pot overbet needs 40% bluffs (3:2). (Full table in the appendices.)
- **MDF and alpha.** Against a half-pot bet, the defender must continue with at least **1 / (1 + 0.5) = 67%** of their range (minimum defence frequency) or the attacker can profit with any two cards. A pot-sized bet requires 50% defence. The attacker's automatic-profit threshold (alpha) is the complement: 33% folds for a half-pot bet.
- **Mixing is only needed when the opponent can exploit a pure strategy.** At micro-stakes most opponents do not notice or adjust to your exact frequencies. Use the pure action that exploits *them*, and keep a few balanced spots against the regs. That is what 'correct frequencies' means in practice: knowing the equilibrium ratio so you know which way to deviate.

**4. Use the solver as a practice partner, not an oracle.** Before you reveal the solution, write your prediction. Afterward, write the EV gap between your line and the best line. If the gap is small, keep your simpler rule. If it is large, write a new heuristic. One or two of these cycles per week is enough. Solving every hand you played is a way to feel productive without improving.

**Worked example.** In a BTN-vs-BB single-raised pot at 100bb, the flop comes A♠ 7♦ 2♣ rainbow. The BTN raiser has far more strong aces, so the solver typically c-bets a small size (25–33% pot) with a large fraction of the range. The BB defends pairs, floats with backdoor hands, and raises a small fraction. Now change the flop to 8♥ 7♠ 6♣. The BB's range now has more straights, two pair and sets, so the BTN checks far more often and, when it bets, uses a larger, more polarized size. You did not memorize two flop solutions; you internalized **range advantage + nut advantage + board texture → size and frequency**.

**5. Verify with your own pool.** The solver assumes equilibrium opponents. After a session, ask: did my opponents actually fold to my bluffs as often as the solver assumed? Did they call my thin value bets? If not, the exploit is obvious: bluff less against calling stations, value bet thinner, avoid fancy plays. The baseline gives you the reference point; the pool gives you the money.

## 5. The curriculum

**10 stages · 72 lessons · 108 lesson hours.** Stages 1–8 are the core cash-game path. Stage 9 (tournaments) and Stage 10 (PLO) are electives that come only after the cash foundations are solid. An hour per lesson is self-study time; play and review time are separate.

Each lesson has the same four parts: **Learn** (what to understand), **Drill** (what to do), **Done when** (the evidence), and **Resources** (free reading or tools). Tick lessons off in the tracker's Curriculum tab and write a one-line note per lesson.

---

### Stage 1: Foundations and Setup `S1`

**Window:** Week 0–1 · **Lessons:** 6 · **Lesson time:** 5 h · **Play target:** 3 sessions × 60 min at 2 tables (~900–1,200 hands)

Before playing a single hand for money, understand how the game makes money, choose one format, set up bankroll rules and tools, and install a study loop you will use for the rest of the journey.

**Stage checkpoint:** Rules, lane, bankroll plan, and tools are written down; 3 sessions of 60 minutes at 2–3 tables completed and logged; at most 3 tables used.

#### 1.1 How poker makes money

`Read + Write` · **0.5 h**

**Learn.** Poker is zero-sum before rake and negative-sum after rake. Your edge comes from opponents' mistakes, not from 'beating the market'. Short-term results are dominated by variance; winning requires a real edge, volume and bankroll.

**Drill.** Read the GTO Wizard '10 concepts' and 'variance and bankroll' articles. Write five bullets: why most players lose, where your edge will come from, and how you will judge yourself on process instead of daily dollars.

**Done when:** You can explain zero-sum, rake and variance in your own words and have written your personal definition of success.

**Resources:** [GTO Wizard: The 10 Most Important Concepts for New Poker Players](https://blog.gtowizard.com/the-10-most-important-concepts-for-new-poker-players/) · [GTO Wizard: Variance and Bankroll Management](https://blog.gtowizard.com/variance-and-bankroll-management/) · [PokerNews: Introduction to Bankroll Management](https://www.pokernews.com/strategy/an-introduction-to-bankroll-management-19610.htm)

#### 1.2 Rules fluency and table mechanics

`Read + Drill` · **0.75 h**

**Learn.** Betting rounds, min-raise rules, all-ins and side pots, showdown order, and the online controls you use every hand (bet slider, time bank, auto-rebuy, table layout). Fluency here prevents expensive misclicks and rule arguments.

**Drill.** Read the rules page for your site and the PokerNews Hold'em rules. Play 20 minutes at the lowest stake or play money with 1 table. Write out a side-pot example and a min-raise example from memory.

**Done when:** You can explain side pots, min-raises, and showdown order; you know where the bet-sizing and time-bank controls are.

**Resources:** [PokerNews: Texas Hold'em Rules](https://www.pokernews.com/poker-rules/texas-holdem.htm) · [PokerNews: Poker Hand Rankings](https://www.pokernews.com/poker-hands/) · [PokerStars Learn: Poker Rules](https://www.pokerstars.com/learn/poker-rules/)

#### 1.3 Choose your lane, site and rules

`Read + Write` · **0.75 h**

**Learn.** Pick one lane for at least six months: 6-max No-Limit Hold'em cash games, 100 big blinds deep, micro-stakes. Confirm that your jurisdiction and age allow real-money play, that the site is licensed/legitimate, and read its terms on third-party tools, HUDs, multi-tabling, RTA and bots.

**Drill.** Open your site's terms of service and find the sections on prohibited tools, HUDs, multi-tabling and account security. Write down what is allowed, your max table count, and your KYC/withdrawal plan. Do not deposit until this is clear.

**Done when:** A written lane and site decision, plus a one-page rules checklist (allowed tools, max tables, age/legal check).

**Resources:** [GTO Wizard: Towards a Safer Poker Ecosystem](https://blog.gtowizard.com/towards-a-safer-poker-ecosystem/) · [PokerNews: Poker Terms](https://www.pokernews.com/pokerterms/) · [PokerStars Learn (availability varies by region)](https://www.pokerstars.com/learn/)

#### 1.4 Bankroll, risk of ruin and move-up rules

`Read + Write` · **1 h**

**Learn.** At $500 you have 100 buy-ins at $0.02/$0.05 (a $5 buy-in) or 50 buy-ins at $0.05/$0.10 (a $10 buy-in). Cash-game bankroll guidance is 30–50 buy-ins; tournaments need 100+. Decide in advance when to move up, move down, stop a session, and stop for the week.

**Drill.** Set up the Bankroll tab of the tracker with your starting bankroll. Write your rules: start at $0.02/$0.05; move to $0.05/$0.10 after 30k–50k hands of positive results and 50 buy-ins; move down below 30 buy-ins; session stop-loss 3 buy-ins or 2 hours; never use rent/emergency money.

**Done when:** Bankroll plan is written and stored; you can state the buy-in size for your current and next stake.

**Resources:** [GTO Wizard: Variance and Bankroll Management](https://blog.gtowizard.com/variance-and-bankroll-management/) · [PokerNews: Introduction to Bankroll Management](https://www.pokernews.com/strategy/an-introduction-to-bankroll-management-19610.htm) · [The Poker Bank: Bankroll Calculator](https://www.thepokerbank.com/tools/bankroll-calculator/)

#### 1.5 Tools and tracking setup

`Setup` · **1 h**

**Learn.** Hand histories are your raw data. You need a way to export and replay hands, a free equity calculator, an offline solver (free options are fine), and the study tracker. HUDs/trackers are optional and only if your site allows them.

**Drill.** Find your site's hand-history folder and export one hand. Open it in the site replayer. Run one equity query in a free calculator (e.g., AKs vs a 15% range on a random flop). Open the tracker web app on your computer and phone, sign in, and download a JSON backup from Settings / Data.

**Done when:** You can export and replay a hand, run one equity calculation, and sign in to the tracker on any device.

**Resources:** [PokerNews: Poker Odds Calculator](https://www.pokernews.com/poker-tools/poker-odds-calculator.htm) · [Equilab (free equity calculator, PokerStrategy)](https://www.pokerstrategy.com/poker-software-tools/equilab-holdem/) · [CardsChat Poker Odds Calculator](https://www.cardschat.com/poker-odds-calculator.php) · [TexasSolver (free, open-source postflop solver)](https://github.com/bupticybee/TexasSolver)

#### 1.6 First sessions and the study loop

`Play + Review` · **1 h**

**Learn.** Play 2–3 tables maximum, 60–90 minutes per session. Before playing, warm up with 10 minutes of preflop review. After playing, mark 3 hands and spend 20 minutes reviewing them. At first, play tight and aggressive: fewer hands from early position, raise when you enter, and watch what opponents show down.

**Drill.** Complete 3 sessions of 60 minutes at 2 tables during week 1. Mark one big loss, one big win and one confusing hand per session. Write one lesson per session in the tracker's lesson notes and log the sessions.

**Done when:** 3 play sessions logged, 9 hands reviewed, and a first written lesson. No more than 3 tables open at once.

**Resources:** [GTO Wizard: The Art of Learning Poker](https://blog.gtowizard.com/the-art-of-learning-poker/) · [PokerProfessor: Multi-Tabling Online Poker](https://www.pokerprofessor.com/strategy/multi-tabling-online-poker)

---

### Stage 2: Preflop Foundations `S2`

**Window:** Weeks 1–3 · **Lessons:** 8 · **Lesson time:** 10 h · **Play target:** ~10,000 hands cumulative at 5NL

Preflop is where most beginner money leaks. Build one consistent, position-based preflop strategy: opens, 3-bets, BB defense, and simple responses to aggression. Use one chart set for the entire stage; do not chart-hop.

**Stage checkpoint:** 10,000 hands at micro-stakes, one-page preflop playbook written, 90% on a mixed preflop quiz, and at least 3 review sessions focused on preflop mistakes.

#### 2.1 Position and why it matters

`Read + Drill` · **0.5 h**

**Learn.** Positions determine action order and information. The button acts last postflop; the blinds act first. Acting last means more information, more control of bet sizing, and easier equity realization. Out of position, you need stronger hands and more caution.

**Drill.** Draw a 6-max table and label seats (UTG, HJ, CO, BTN, SB, BB). For each seat, write preflop order and postflop order. Read one beginner article on position and list three concrete advantages of the button.

**Done when:** You can explain why the button is the most profitable seat and why marginal hands lose value out of position.

**Resources:** [PokerNews: Five Common Mistakes from Out of Position](https://www.pokernews.com/strategy/five-common-mistakes-when-playing-from-out-of-position-24765.htm) · [GTO Wizard: The 10 Most Important Concepts for New Poker Players](https://blog.gtowizard.com/the-10-most-important-concepts-for-new-poker-players/) · [Upswing Poker: Beginner Articles](https://upswingpoker.com/blog/?level=1-introductory)

#### 2.2 Open-raising ranges and sizing

`Read + Drill` · **2 h**

**Learn.** Open ranges widen from early position to the button: pairs and strong suited/offsuit broadways early, more suited connectors, suited aces and weaker offsuit hands late. Standard cash opens are around 2–2.5bb at 100bb stacks. Pick ONE 6-max 100bb online-cash chart and use it for at least six weeks.

**Drill.** Copy one chart into your playbook. Drill 50 random hands ('seat + hand -> open or fold') until you score at least 90%. Play two sessions applying the chart strictly, even when bored.

**Done when:** 90% on a 50-hand open-range quiz; you can sketch the shape of each seat's opening range and state your open size.

**Resources:** [PokerNews: Poker Range Charts](https://www.pokernews.com/poker-range-charts) · [Upswing: Online Cash Preflop Ranges (free account)](https://members.upswingpoker.com/chart-viewer/?gameType=online-cash#) · [Upswing: Preflop Charts / Preflop Prodigy](https://upswingpoker.com/preflop/) · [GTO Wizard Pricing (paid tool; free blog/trial content)](https://www.gtowizard.com/pricing/)

#### 2.3 3-betting and facing 3-bets

`Read + Drill` · **2 h**

**Learn.** A 3-bet is the second raise preflop. Value 3-bets want calls from worse; bluff 3-bets use hands with blockers and good playability (suited aces, suited connectors). Linear ranges include medium-strength hands; polarized ranges split strong value and bluffs. Size larger out of position (about 4x the open) than in position (about 3x). Facing a 3-bet, continue with hands that have enough equity/playability: 4-bet a tight value range plus a few blockers, call in position with pairs and suited hands, and fold the rest.

**Drill.** Build a BTN-vs-CO 3-bet range and an SB-vs-BTN 3-bet range. Compare them with a chart or solver. Then answer 20 quiz questions: 'facing a 3-bet, 4-bet / call / fold?' Review 5 three-bet pots from your own play.

**Done when:** You can explain why each hand is in your 3-bet range and score at least 80% on the facing-3-bet quiz.

**Resources:** [Upswing: 3-Bet Strategy](https://upswingpoker.com/3-bet-strategy-aggressive-preflop/) · [GTO Wizard: Should You Ever Cold-Call a 3-Bet?](https://blog.gtowizard.com/should-you-ever-cold-call-a-3-bet/) · [Upswing: 20 Rules to Crush 3-Bet Pots](https://upswingpoker.com/20-rules-to-crush-your-competition-in-3-bet-pots/)

#### 2.4 Big blind defense

`Read + Drill` · **1.5 h**

**Learn.** The big blind already has one blind invested and closes the action preflop, so it gets a price to defend a wide range, especially against small opens. Defend more against late-position opens; fold more against early opens. 3-bet a linear/polar mix rather than calling everything. Suited and connected hands realize equity better than offsuit junk.

**Drill.** Use your chart for BB vs BTN, CO and SB opens. Drill 30 hands: 'facing open, 3-bet / call / fold'. Review three BB hands from your sessions where you folded and check whether the price justified a call.

**Done when:** You can state the approximate defend frequencies vs each position and explain 3-bet vs call selection.

**Resources:** [Upswing: Online Cash Preflop Ranges (free account)](https://members.upswingpoker.com/chart-viewer/?gameType=online-cash#) · [PokerNews: Poker Range Charts](https://www.pokernews.com/poker-range-charts) · [GTO Wizard: Flop Heuristics — Defending the Blinds in MTTs](https://blog.gtowizard.com/flop-heuristics-for-defending-the-blinds-in-mtts/)

#### 2.5 Small blind and blind-vs-blind play

`Read + Drill` · **1 h**

**Learn.** The small blind is the worst postflop position. In many cash games the best default is raise-or-fold, though some rake structures make limping a mix. When SB vs BB, the BB can defend very wide and 3-bet aggressively because the SB's range is capped and wide. Avoid completing the small blind in multiway pots with weak hands.

**Drill.** Choose your SB strategy for your site (raise-or-fold or a mixed limp strategy). Drill 20 SB-vs-BB hands. Review 5 SB hands from your history and note how often you entered marginal hands out of position.

**Done when:** A written SB plan and at least 80% on the SB-vs-BB drill.

**Resources:** [Upswing: Online Cash Preflop Ranges (free account)](https://members.upswingpoker.com/chart-viewer/?gameType=online-cash#) · [Upswing: Limps and Open-Limpers Strategy](https://upswingpoker.com/limps-poker-open-limpers-strategy/) · [GTO Wizard: How to Become a Winning Poker Player (Part 1)](https://blog.gtowizard.com/how-to-become-a-winning-poker-player-in-2025-part-1/)

#### 2.6 Cold-calling, squeezing and limped pots

`Read + Drill` · **1 h**

**Learn.** Cold-calling an early-position open with dominated broadways is a classic leak. Call in position with pairs, suited connectors/aces and hands that play well multiway; 3-bet or fold most other hands. A squeeze is a 3-bet after one or more callers, sized larger. Against limpers, isolate with a strong linear range rather than overlimping.

**Drill.** List 10 hands you would cold-call CO vs an MP open and justify each. Review 3 limped pots and 3 cold-call hands from your own play. Write three rules for when cold-calling is acceptable.

**Done when:** You can explain why 3-bet-or-fold is the default versus early opens and when calling is better.

**Resources:** [Upswing: 3-Bet Strategy](https://upswingpoker.com/3-bet-strategy-aggressive-preflop/) · [Upswing: Limps and Open-Limpers Strategy](https://upswingpoker.com/limps-poker-open-limpers-strategy/) · [PokerNews: Poker Range Charts](https://www.pokernews.com/poker-range-charts)

#### 2.7 Preflop in 3-bet and 4-bet pots

`Read + Drill` · **1 h**

**Learn.** The 3-bettor's range is stronger and more condensed; the caller's range is wider and capped in some lines. A 4-bet should be a tight value range (QQ+/AK) plus a few blocker bluffs rather than random aggression. Stack depth and position determine whether calling the 3-bet is better than 4-betting.

**Drill.** Write a 4-bet range versus a BTN 3-bet. Pick one 3-bet pot from your play and write both players' ranges before the flop. Read one article on 4-bet pots.

**Done when:** You can explain 4-bet value/bluff composition and how a 3-bet pot's stack-to-pot ratio changes the flop plan.

**Resources:** [GTO Wizard: IP 4-Betting in Deep-Stacked Cash Games](https://blog.gtowizard.com/ip-4-betting-in-deep-stacked-cash-games/) · [GTO Wizard: C-Betting IP in 3-Bet Pots](https://blog.gtowizard.com/c-betting-ip-in-3-bet-pots/) · [Upswing: 20 Rules to Crush 3-Bet Pots](https://upswingpoker.com/20-rules-to-crush-your-competition-in-3-bet-pots/)

#### 2.8 Preflop consolidation and checkpoint

`Review + Drill` · **1 h**

**Learn.** Consolidate the chart into a one-page preflop playbook: open ranges by seat, 3-bet ranges, BB defense, SB plan, and responses to 3-bets. Check your first 10k hands for preflop leaks before adding new material.

**Drill.** Take a 100-question mixed preflop quiz (opens, 3-bets, BB defense, SB, vs 3-bets). Review your five biggest preflop mistakes from the last 5k hands. Write the one-page preflop playbook and keep it open while you play and study.

**Done when:** 10,000 hands logged; one-page preflop playbook written; 90%+ on the 100-question quiz; at least 3 preflop-focused review sessions done.

**Resources:** [PokerNews: Poker Range Charts](https://www.pokernews.com/poker-range-charts) · [Upswing: Online Cash Preflop Ranges (free account)](https://members.upswingpoker.com/chart-viewer/?gameType=online-cash#) · [GTO Wizard: How to Study Analyzed Hands](https://blog.gtowizard.com/how-to-study-analyzed-hands/)

---

### Stage 3: Postflop Foundations `S3`

**Window:** Weeks 3–6 · **Lessons:** 10 · **Lesson time:** 18.5 h · **Play target:** ~25,000 hands cumulative; 30 hands deeply reviewed

Learn to think in ranges and streets: equity, pot odds, EV, SPR, board texture, c-betting, turns, rivers and hand reading. This stage creates the vocabulary you will later use with solvers.

**Stage checkpoint:** 20,000–25,000 hands logged, 30 hands deeply reviewed, at least 3 solver or equity spot checks, and a one-page postflop checklist.

#### 3.1 Equity, outs and hand vs range

`Read + Drill` · **2 h**

**Learn.** Equity is your share of the pot if the hand runs out many times. Estimate it from outs on a draw or from hand classes versus a range. The rule of 2 and 4 (outs x 2 for one card, x 4 for two) is a rough shortcut; it overestimates big draws and ignores redraws and multiway effects. Compare equity versus a single hand and versus a range.

**Drill.** Use a free equity calculator for 5 matchups: overcards vs a pair, flush draw vs top pair, open-ended straight draw vs overpair, AKs vs a 15% range on a flop, and a set vs a flush draw. Record estimates before using the tool, then compare.

**Done when:** You can estimate flop/turn equity within about 5 percentage points and explain why hand-vs-hand equity can mislead.

**Resources:** [GTO Wizard: What Is Equity in Poker?](https://blog.gtowizard.com/what-is-equity-in-poker/) · [Equilab (free equity calculator, PokerStrategy)](https://www.pokerstrategy.com/poker-software-tools/equilab-holdem/) · [PokerNews: Poker Odds Calculator](https://www.pokernews.com/poker-tools/poker-odds-calculator.htm)

#### 3.2 Pot odds, implied odds and reverse implied odds

`Read + Drill` · **2 h**

**Learn.** Pot odds tell you the equity needed to call: call / (pot after the bet + call). Implied odds count future bets you can win when you hit; reverse implied odds count future bets you lose when you hit a second-best hand. Drawing hands need playability and position; dominated hands are dangerous even when the immediate price looks good.

**Drill.** Solve 10 pot-odds problems on paper (e.g., pot 10bb, bet 5bb; pot 15bb, bet 10bb). Then list three spots where implied odds justify a call and three where reverse implied odds demand a fold. Check your math with the PokerNews or CardsChat calculator.

**Done when:** 10/10 pot-odds problems correct; you can explain when implied odds matter and when they are wishful thinking.

**Resources:** [Upswing: Pot Odds Step by Step](https://upswingpoker.com/pot-odds-step-by-step/) · [GTO Wizard: What Are Pot Odds in Poker?](https://blog.gtowizard.com/what-are-pot-odds-in-poker/) · [PokerNews Odds Calculator](https://www.pokernews.com/poker-tools/poker-odds-calculator.htm) · [The Poker Bank: Poker Mathematics](https://www.thepokerbank.com/strategy/mathematics/)

#### 3.3 EV, fold equity and comparing lines

`Read + Drill` · **1.5 h**

**Learn.** Expected value is the probability-weighted average of outcomes. Fold equity is the share of the pot you win when your opponent folds. Compare betting versus checking by estimating the EV of each line, not by whether the bet 'feels' strong. Account for rake and for the fact that bluffs must work often enough to profit.

**Drill.** Solve 5 EV problems: a 6bb bluff into a 10bb pot with 45% folds; a 10bb value bet called by worse 50% of the time; checking back a marginal hand. Read the GTO Wizard EV and fold-equity articles and explain the results in your own words.

**Done when:** You can set up and solve a simple EV equation and explain why a high-equity hand can still prefer checking.

**Resources:** [GTO Wizard: What Is Expected Value in Poker?](https://blog.gtowizard.com/what-is-expected-value-in-poker/) · [GTO Wizard: The Value of Fold Equity](https://blog.gtowizard.com/the-value-of-fold-equity-experiment/) · [GTO Wizard: Mathematical Misconceptions in Poker](https://blog.gtowizard.com/mathematical-misconceptions-in-poker/)

#### 3.4 SPR and planning the hand

`Read + Drill` · **1.5 h**

**Learn.** Stack-to-pot ratio (SPR) is the effective stack divided by the pot on the flop. It tells you whether you can get all-in comfortably on two or three streets, and who wants to play a big pot. Plan the hand before the flop: estimate SPR, decide whether you are committed with a strong hand, and pick bet sizes that reach your goal.

**Drill.** For 5 marked hands, compute the flop SPR and write a one-sentence plan for each street before looking at the result. Include one single-raised pot and one 3-bet pot. Read the GTO Wizard SPR article.

**Done when:** You can calculate SPR quickly and explain how it changes your willingness to play for stacks.

**Resources:** [GTO Wizard: Stack-to-Pot Ratio](https://blog.gtowizard.com/stack-to-pot-ratio/) · [GTO Wizard: How Stack Sizes Change Your Range](https://blog.gtowizard.com/how-stack-sizes-change-your-range/) · [GTO Wizard: Equity Realization](https://blog.gtowizard.com/equity-realization/)

#### 3.5 Board texture and range advantage

`Read + Drill` · **2 h**

**Learn.** Classify flops: dry vs wet, static vs dynamic, connected, monotone, paired, and high vs low. Ask who has the range advantage and who has the nut advantage. A preflop aggressor's range usually has more strong top pairs and overpairs; the caller often has more sets and suited connectors on low/connected boards. Texture determines bet size and frequency more than the cards in your hand.

**Drill.** Classify 30 random flops (dry/wet, dynamic/static) and write who has the range advantage in a BTN-vs-BB single-raised pot. Compare five of them with a solver or equity calculator. Write five rules that summarise your findings.

**Done when:** You can look at a flop and give a first-pass plan: small range bet, big polar bet, or check more, with a reason.

**Resources:** [GTO Wizard: Does Your Range Affect Your Strategy?](https://blog.gtowizard.com/does-your-range-affect-your-strategy/) · [GTO Wizard: Flop Heuristics — IP C-Betting in Cash Games](https://blog.gtowizard.com/flop-heuristics-ip-c-betting-in-cash-games/) · [GTO Wizard: Range Morphology](https://blog.gtowizard.com/range-morphology/)

#### 3.6 C-betting as the preflop aggressor

`Read + Drill` · **2 h**

**Learn.** A continuation bet (c-bet) is a flop bet by the preflop raiser. On dry boards where you have a range advantage, a small bet (about 25–33% pot) with most of your range is common. On wet, connected boards, bet less often and use a larger, more polarized size. In position, check back some marginal showdown-value hands. Out of position, check more and protect your checking range with strong hands.

**Drill.** Review 10 c-bet spots from your own hands: write the board, ranges, your action and whether it fits the heuristic. Compare 3 with the solver. Write your one-page flop heuristic: dry board, wet board, IP, OOP.

**Done when:** 10 c-bet hands reviewed; one-page flop heuristic written and used in your next session.

**Resources:** [GTO Wizard: Flop Heuristics — IP C-Betting in Cash Games](https://blog.gtowizard.com/flop-heuristics-ip-c-betting-in-cash-games/) · [GTO Wizard: C-Betting as the OOP Preflop Raiser](https://blog.gtowizard.com/c-betting-as-the-oop-preflop-raiser/) · [GTO Wizard: The Mechanics of C-Bet Sizing](https://blog.gtowizard.com/the-mechanics-of-c-bet-sizing/) · [GTO Wizard: Delayed C-Betting](https://blog.gtowizard.com/delayed-c-betting/)

#### 3.7 Turn play

`Read + Drill` · **2 h**

**Learn.** The turn is where ranges narrow and draws become real. Decide whether the turn card favours your range or your opponent's range. Barrel when you gain equity or deny equity; check marginal made hands for pot control. If the preflop aggressor checked back the flop, probe bets and delayed c-bets enter the picture.

**Drill.** Review 8 turn spots from your play. Pick 3 to compare with the solver. Write a turn checklist: what changed on this card, who has the nut advantage, what are my value hands, bluffs and showdown hands, and what size makes sense.

**Done when:** A turn checklist in your playbook and 8 turn hands reviewed; you can explain when to barrel and when to check.

**Resources:** [GTO Wizard: Principles of Turn Strategy](https://blog.gtowizard.com/principles-of-turn-strategy/) · [GTO Wizard: How to Analyze Turn Textures](https://blog.gtowizard.com/how-to-analyze-turn-textures-in-poker/) · [GTO Wizard: The Turn Probe Bet](https://blog.gtowizard.com/the-turn-probe-bet/) · [GTO Wizard: Probe Betting](https://blog.gtowizard.com/probe-betting/)

#### 3.8 River play

`Read + Drill` · **2 h**

**Learn.** On the river, equity is settled and betting is about value, bluffs and pot odds. Value bet hands that worse hands call; bluff with hands that have little showdown value and good blockers; bluff-catch based on the price and opponent's bluffing frequency. Pot-sized, half-pot and overbet sizes require different value-to-bluff ratios. Check-raises and thin value matter.

**Drill.** Review 10 river spots from your play. Compute the value-to-bluff ratio for a half-pot bet (3:1) and a pot-sized bet (2:1). Pick your three worst river leaks and write a fix for each. Compare 2 river hands with the solver.

**Done when:** You can explain a river decision using value combos, bluff combos, blockers and pot odds; 10 hands reviewed.

**Resources:** [GTO Wizard: Principles of River Play](https://blog.gtowizard.com/principles-of-river-play/) · [GTO Wizard: The Art of Bluff Catching](https://blog.gtowizard.com/the-art-of-bluff-catching-2/) · [GTO Wizard: Reasons for Value Betting in Poker](https://blog.gtowizard.com/reasons-for-value-betting-in-poker/) · [GTO Wizard: When Is Bluffing Profitable?](https://blog.gtowizard.com/when-is-bluffing-profitable-the-key-factors-you-need-to-know/) · [GTO Wizard: The Three Laws of Indifference](https://blog.gtowizard.com/the-three-laws-of-indifference/)

#### 3.9 Multiway and limped pots

`Read + Drill` · **1.5 h**

**Learn.** Multiway pots change everything: your equity share falls, bluffing is less effective, and strong hands and draws go up in value. Against multiple opponents, bet smaller with value and bluff much less. In limped pots, isolate limpers in position with a strong linear range and do not overplay marginal top pairs.

**Drill.** Review 5 multiway hands and 5 limped-pot hands. For each, write whether you should have been more passive/aggressive and why. Read the GTO Wizard multiway article and list five adjustments.

**Done when:** Five multiway adjustments written in your playbook and 10 relevant hands reviewed.

**Resources:** [GTO Wizard: 10 Tips for Multiway Pots](https://blog.gtowizard.com/10-tips-multiway-pots-in-poker/) · [Upswing: Limps and Open-Limpers Strategy](https://upswingpoker.com/limps-poker-open-limpers-strategy/) · [GTO Wizard: The 10 Most Important Concepts for New Poker Players](https://blog.gtowizard.com/the-10-most-important-concepts-for-new-poker-players/)

#### 3.10 Hand reading and combinatorics

`Read + Drill` · **2 h**

**Learn.** Hand reading is updating a range on every street. Combinatorics counts the combinations in a range: 16 combos of an unpaired hand (4 suited + 12 offsuit), 6 combos of a pocket pair, 4 of a specific suited hand. Blockers change those counts. Start with a preflop range, then remove combos that would fold or raise on each street.

**Drill.** Read the combinatorics guide. For 3 hands from your play, write the opponent's range preflop, after the flop action and after the turn action, counting at least one class of combos. Compare one range with the solver.

**Done when:** You can construct a plausible range street by street and count combos for pairs, broadways and suited hands.

**Resources:** [GTO Wizard: A Beginner's Guide to Poker Combinatorics](https://blog.gtowizard.com/a-beginners-guide-to-poker-combinatorics/) · [GTO Wizard: Range Morphology](https://blog.gtowizard.com/range-morphology/) · [GTO Wizard: How to Study Analyzed Hands](https://blog.gtowizard.com/how-to-study-analyzed-hands/)

---

### Stage 4: Range Thinking, GTO and Solver Study `S4`

**Window:** Weeks 6–10 · **Lessons:** 8 · **Lesson time:** 15.5 h · **Play target:** ~35,000–40,000 hands cumulative; one solver spot per week

Learn what GTO is and is not, how solvers generate strategies, and how to turn solver outputs into a small set of heuristics you can actually execute. This is where 'simplified heuristics and correct frequencies' becomes a concrete practice.

**Stage checkpoint:** One-page playbook covering preflop, flop, turn and river; 5 documented solver spot studies; you can explain 5 solver outputs to another player without reading them.

#### 4.1 Game theory: GTO vs exploitative play

`Read + Write` · **1.5 h**

**Learn.** A Nash equilibrium is a strategy that cannot be exploited if your opponent plays optimally; in poker that means mixing actions so the opponent is indifferent. GTO is the equilibrium baseline, not the maximum-EV strategy against bad players. Against weak pools, you make more money by deviating. 'Unexploitable' and 'profitable' are different labels, and rake means equilibrium players lose to the house.

**Drill.** Read 'What Is GTO in Poker?' and 'What Does GTO Aim to Achieve?'. Write one paragraph explaining to a friend why 'playing GTO' is not a money printer. List three situations where you should deviate from GTO at micro-stakes.

**Done when:** A one-page explanation of GTO vs exploitative play and three written deviation examples.

**Resources:** [GTO Wizard: What Is GTO in Poker?](https://blog.gtowizard.com/what-is-gto-in-poker/) · [GTO Wizard: What Does GTO Aim to Achieve?](https://blog.gtowizard.com/what-does-gto-aim-to-achieve/) · [GTO Wizard: Exploitative Dynamics](https://blog.gtowizard.com/exploitative-dynamics/)

#### 4.2 How solvers work and what they assume

`Read + Drill` · **1.5 h**

**Learn.** Solvers build a game tree from the ranges, stack depth, bet sizes and rake you give them, then iterate until the strategy is close to equilibrium. The output is only as good as the inputs. Real opponents do not play the solver's ranges, do not use the same sizings, and make timing tells; a solver has no idea about your table image.

**Drill.** Read 'How Solvers Work'. Open GTO Wizard or TexasSolver and list every input on the setup screen. Then write three reasons a solver solution might be wrong for your actual game (wrong ranges, wrong rake, no pool reads, etc.).

**Done when:** You can describe the solver's inputs and outputs and name three limitations.

**Resources:** [GTO Wizard: How Solvers Work](https://blog.gtowizard.com/how-solvers-work/) · [TexasSolver (free, open-source postflop solver)](https://github.com/bupticybee/TexasSolver) · [GTO Wizard Pricing (paid tool; free blog/trial content)](https://www.gtowizard.com/pricing/)

#### 4.3 Reading solver outputs and EV

`Read + Drill` · **2 h**

**Learn.** A solver report shows frequencies and EV by action and hand class. Aggregate frequencies tell you how the range plays; individual hands show mixing. EV tells you how much an action costs relative to the best action. A 55/45 mix with a tiny EV difference is not worth memorizing; a call that loses 1bb is a real leak.

**Drill.** Pick one flop from your play. In the solver, find the aggregate flop action and 10 individual hands. Find the biggest EV difference between checking and betting in that tree. Write five observations, focusing on hand classes rather than exact percentages.

**Done when:** Five written observations showing you can read aggregate frequencies, EV differences and hand classes.

**Resources:** [GTO Wizard: How to Study GTO Solutions](https://blog.gtowizard.com/how-to-study-gto-solutions/) · [GTO Wizard: How to Study Analyzed Hands](https://blog.gtowizard.com/how-to-study-analyzed-hands/) · [GTO Wizard: The 5 Levels of Trainer Mastery](https://blog.gtowizard.com/the-5-levels-of-trainer-mastery/)

#### 4.4 Correct frequencies and indifference

`Read + Drill` · **2 h**

**Learn.** At equilibrium, a mixed strategy makes the opponent indifferent between their options. On the river, if you bet half pot into a 10bb pot, the opponent gets 3:1 and needs 25% equity to call, so your betting range should be about 3 value combos per 1 bluff (25% bluffs). If you bluff more, they should call more; if you bluff less, their bluff-catchers profit by folding. MDF and alpha are the same idea from the other side. In practice, mix only where the EV difference is meaningful; otherwise simplify.

**Drill.** Compute the value:bluff ratio for a half-pot, pot-sized and 1.5x-pot river bet. Then inspect three mixed solver spots and record the EV difference between actions. Decide which ones you can simplify to a pure action without meaningful loss.

**Done when:** You can derive the 25% bluff frequency for a half-pot river bet from scratch and explain why exact solver percentages are often not worth memorizing.

**Resources:** [GTO Wizard: The Three Laws of Indifference](https://blog.gtowizard.com/the-three-laws-of-indifference/) · [GTO Wizard: Principles of River Play](https://blog.gtowizard.com/principles-of-river-play/) · [GTO Wizard: The Math of Multistreet Bluffs](https://blog.gtowizard.com/the-math-of-multistreet-bluffs/)

#### 4.5 Building simple heuristics and a playbook

`Build` · **2 h**

**Learn.** A heuristic is a one-line rule that reproduces the solver's reasoning for a class of spots. Instead of memorizing 10,000 exact solutions, group spots by position, role, board texture and stack depth, then write rules like 'dry A-high flop, BTN vs BB: small c-bet with most of range; check weak Ax and KQ'. The rule should be explainable in terms of range advantage, equity denial and value/bluff composition.

**Drill.** Create a one-page BTN-vs-BB single-raised-pot flop playbook. Divide boards into dry, wet/connected, paired and high/low. For each, write your bet size, frequency range and example hands. Test it on 10 random flops before checking the solver.

**Done when:** A one-page flop playbook v1 with at least four board classes and the rationale for each rule.

**Resources:** [GTO Wizard: Flop Heuristics — IP C-Betting in Cash Games](https://blog.gtowizard.com/flop-heuristics-ip-c-betting-in-cash-games/) · [GTO Wizard: The Mechanics of C-Bet Sizing](https://blog.gtowizard.com/the-mechanics-of-c-bet-sizing/) · [GTO Wizard: How to Become a Winning Poker Player (Part 2)](https://blog.gtowizard.com/how-to-become-a-winning-poker-player-in-2025-part-2/) · [GTO Wizard: The Art of Learning Poker](https://blog.gtowizard.com/the-art-of-learning-poker/)

#### 4.6 The solver study workflow

`Practice` · **1.5 h**

**Learn.** Use a repeatable 30-minute loop: pick a spot from your own hands, write your prediction, inspect the aggregate and a few hands, note the EV difference, write one heuristic, and schedule a prediction drill. One or two spots per week is enough; solving every hand is a procrastination trap.

**Drill.** Run one full solver study cycle from start to finish. Log the spot, your prediction, the solver's answer, the EV gap and the heuristic you added. Then do 10 prediction reps on similar boards.

**Done when:** One documented solver cycle in your playbook and tracker; you can reproduce the process without a checklist.

**Resources:** [GTO Wizard: How to Study Analyzed Hands](https://blog.gtowizard.com/how-to-study-analyzed-hands/) · [GTO Wizard: How to Study GTO Solutions](https://blog.gtowizard.com/how-to-study-gto-solutions/) · [GTO Wizard: Train Like a Pro](https://blog.gtowizard.com/train-like-a-pro/)

#### 4.7 Common solver heuristics: flop

`Study + Drill` · **2.5 h**

**Learn.** Recurring flop patterns: small range bets on dry boards where the preflop aggressor has a big equity/range advantage; fewer, larger bets on dynamic boards; more checking out of position; check-raises built from strong value and good draws; IP caller floats and raises selectively. You do not need to memorize every board, just the categories that recur most.

**Drill.** Study three solver flops: BTN vs BB on an A-high rainbow dry board, a low connected board, and a two-tone broadway board. For each, write five bullets: aggregate bet frequency, sizes, which hands bet/check and why. Add them to the flop playbook.

**Done when:** Three flop heuristics in the playbook; you can predict the main action on similar boards before checking.

**Resources:** [GTO Wizard: Flop Heuristics — IP C-Betting in Cash Games](https://blog.gtowizard.com/flop-heuristics-ip-c-betting-in-cash-games/) · [GTO Wizard: C-Betting as the OOP Preflop Raiser](https://blog.gtowizard.com/c-betting-as-the-oop-preflop-raiser/) · [GTO Wizard: The Mechanics of C-Bet Sizing](https://blog.gtowizard.com/the-mechanics-of-c-bet-sizing/) · [GTO Wizard: Mathematical Misconceptions in Poker](https://blog.gtowizard.com/mathematical-misconceptions-in-poker/)

#### 4.8 Common solver heuristics: turn and river

`Study + Drill` · **2.5 h**

**Learn.** Turn heuristics centre on who benefits from the card and what equity is left. River heuristics centre on value/bluff composition, blockers and sizing. Common patterns: barrel turns that improve your range, check back marginal showdown value, probe when the aggressor checked back, choose river bluffs with blockers to calling hands, and size up when your range is very polarized.

**Drill.** Study three turn/river spots from your own hands. Add a turn and river section to the playbook. Review five river hands with the solver, focusing on which hands should be bluffs and which should be bluff-catchers.

**Done when:** Turn and river playbook sections written; five river hands reviewed; you can calculate a value:bluff ratio and choose blockers.

**Resources:** [GTO Wizard: Principles of Turn Strategy](https://blog.gtowizard.com/principles-of-turn-strategy/) · [GTO Wizard: Principles of River Play](https://blog.gtowizard.com/principles-of-river-play/) · [GTO Wizard: Understanding Blockers in Poker](https://blog.gtowizard.com/understanding-blockers-in-poker/) · [GTO Wizard: Blockers and Unblockers — Picking Great Bluffs](https://blog.gtowizard.com/blockers-unblockers-the-secret-to-picking-great-bluffs/)

---

### Stage 5: Exploitative Play and Pool Reads `S5`

**Window:** Weeks 10–14 · **Lessons:** 8 · **Lesson time:** 13 h · **Play target:** 30,000+ hands cumulative; table notes every session

Poker money comes from opponents' mistakes. Learn to profile players, read HUD stats without overfitting, exploit the common leaks of micro/low-stakes pools, and choose tables where your edge is largest.

**Stage checkpoint:** 30,000+ hands logged, a one-page player-type adjustment table, a HUD/note system (if allowed), and a weekly table-selection routine.

#### 5.1 Player types and profiling

`Read + Drill` · **1.5 h**

**Learn.** Most opponents fit rough profiles: nit (very tight), TAG (tight-aggressive), LAG (loose-aggressive), calling station (calls too much, raises too little), maniac (over-aggressive), fish/recreational (loose-passive with many leaks), and reg. Profiles guide exploitative adjustments but are provisional until you have enough hands to support them.

**Drill.** Read the GTO Wizard Exploiting Profiles series. Write a one-line adjustment plan against each type. Then label five opponents from your own hand histories and write what you would change versus each.

**Done when:** A one-page player-type table and five labelled opponent examples.

**Resources:** [GTO Wizard: Exploiting Profiles I — The Calling Station](https://blog.gtowizard.com/exploiting-profiles-episode-i-the-calling-station/) · [GTO Wizard: Exploiting Profiles II — The Nit](https://blog.gtowizard.com/exploiting-profiles-episode-ii-the-nit/) · [GTO Wizard: Exploiting Profiles III — The Maniac](https://blog.gtowizard.com/exploiting-profiles-episode-iii-the-maniac/) · [GTO Wizard: Exploiting Profiles IV — The TAG](https://blog.gtowizard.com/exploiting-profiles-episode-iv-the-tag/) · [GTO Wizard: Exploiting Profiles V — The LAG](https://blog.gtowizard.com/exploiting-profiles-episode-v-the-lag/)

#### 5.2 HUD stats, samples and reality

`Read + Drill` · **2 h**

**Learn.** VPIP is voluntary preflop investment, PFR is preflop raise, 3-bet and fold-to-3-bet describe aggression, c-bet and fold-to-c-bet describe postflop tendencies, WTSD/W$SD show showdown behaviour, and AF summarises aggression. Stats require hundreds of hands to mean anything and thousands to stabilise. Use them to ask better questions, not to replace thought.

**Drill.** Read one guide on HUD stats and check your site's rules. If allowed, set up a simple HUD with VPIP, PFR, 3-bet, fold-to-3-bet, c-bet, fold-to-c-bet and sample size. Review your own stats after 10k hands and mark which numbers are too small to trust.

**Done when:** A minimal HUD/note setup (if allowed) and a written list of what each stat does and does not tell you.

**Resources:** [GTO Wizard: Exploitative Dynamics](https://blog.gtowizard.com/exploitative-dynamics/) · [GTO Wizard: How to Study Analyzed Hands](https://blog.gtowizard.com/how-to-study-analyzed-hands/) · [PokerTracker (paid tracker/HUD; free trial)](https://www.pokertracker.com/) · [Hand2Note (tracker/HUD; free and paid tiers)](https://hand2note.com/)

#### 5.3 Exploiting player types in practice

`Read + Drill` · **2 h**

**Learn.** Against calling stations, value bet thinner and bluff less; against nits, steal more and respect their raises; against maniacs, trap with strong hands and call wider; against loose-passive fish, isolate and value bet; against good regs, play closer to balanced and avoid thin edges out of position.

**Drill.** For each of five player types, write three concrete adjustments. Find two hands from your history where you failed to adjust, and write what the exploitative line would have been. Compare one of them with the solver baseline.

**Done when:** Five rows of adjustments with hand examples; you can explain the cost of a GTO line against a non-GTO opponent.

**Resources:** [GTO Wizard: Exploiting Profiles I — The Calling Station](https://blog.gtowizard.com/exploiting-profiles-episode-i-the-calling-station/) · [GTO Wizard: Crush Calling Stations with 3 Solver-Approved Strategies](https://blog.gtowizard.com/crush-calling-stations-with-these-3-solver-approved-strategies/) · [GTO Wizard: Exploiting Profiles II — The Nit](https://blog.gtowizard.com/exploiting-profiles-episode-ii-the-nit/) · [GTO Wizard: Exploiting Profiles III — The Maniac](https://blog.gtowizard.com/exploiting-profiles-episode-iii-the-maniac/) · [GTO Wizard: How to Adjust When Villain Has No Bluffs](https://blog.gtowizard.com/how-to-adjust-when-villain-has-no-bluffs/)

#### 5.4 Micro and low-stakes pool tendencies

`Play + Review` · **1.5 h**

**Learn.** Common pool leaks include calling too much, under-bluffing rivers, over-calling with weak pairs, overvaluing top pair, chasing draws without the price, limping too much, and playing too passively. Rake pushes correct play tighter and more aggressive. Do not over-adjust based on one showdown.

**Drill.** Play two sessions while taking notes on opponent leaks. Write five observed tendencies and the adjustment for each. Add them to the 'pool reads' section of your playbook. Check whether your own game has any of the same leaks.

**Done when:** A pool-reads list with five specific tendencies and adjustments.

**Resources:** [GTO Wizard: Crush Calling Stations with 3 Solver-Approved Strategies](https://blog.gtowizard.com/crush-calling-stations-with-these-3-solver-approved-strategies/) · [GTO Wizard: Calling Down the Over-Bluffed Lines in Lower Limits](https://blog.gtowizard.com/calling-down-the-over-bluffed-lines-in-lower-limits/) · [GTO Wizard: Exploiting Excessive C-Betting by OOP](https://blog.gtowizard.com/exploiting-excessive-c-betting-by-oop/) · [GTO Wizard: Punish Unstudied Capped Ranges](https://blog.gtowizard.com/punish_the_unstudied_capped_ranges_and_bluffing_imbalances/)

#### 5.5 Table and seat selection

`Read + Drill` · **1.5 h**

**Learn.** Table selection is one of the highest-return habits at low stakes. Prefer tables with loose-passive players and at least one weak spot; avoid tables full of tough regs even if the average pot looks big. In fixed-seat games, sit to the left of the fish so you act after them postflop. In fast-fold pools there is no table selection, so the field is usually tougher.

**Drill.** Before each of your next five sessions, spend two minutes scanning tables and write down the number of unknowns, fish and regs. Leave tables with two or more strong regs when a better option exists. Write your table-selection criteria.

**Done when:** Table-selection checklist written; five sessions logged with table notes; at least one deliberate table switch.

**Resources:** [GTO Wizard: Game Selection for MTTs](https://blog.gtowizard.com/the-art-of-game-selection-for-mtts-finding-soft-fields-extra-value/) · [PokerProfessor: Poker Stakes](https://www.pokerprofessor.com/strategy/poker-stakes) · [GTO Wizard: How to Become a Winning Poker Player (Part 1)](https://blog.gtowizard.com/how-to-become-a-winning-poker-player-in-2025-part-1/)

#### 5.6 Note-taking and colour codes

`Practice` · **1.5 h**

**Learn.** Notes should be specific, evidence-based and useful later: the hand, the line, the sizing and the timing. Avoid vague labels like 'fish'. Use colour codes for player types and review notes before the session. Update notes when a new hand contradicts the previous read.

**Drill.** Create a colour-code legend. Take notes on 10 opponents with at least one hand detail each. Review them before your next session and update three notes.

**Done when:** A colour-code legend and 10 specific player notes.

**Resources:** [GTO Wizard: Exploitative Dynamics](https://blog.gtowizard.com/exploitative-dynamics/) · [GTO Wizard: How to Study Analyzed Hands](https://blog.gtowizard.com/how-to-study-analyzed-hands/)

#### 5.7 Adjusting to good players and bots

`Read + Write` · **1.5 h**

**Learn.** Good regs will notice your patterns and adjust. Against them, balance your ranges, avoid thin out-of-position edges, and use blockers. If you suspect bots or collusion, leave the table and report it to the site; do not try to 'beat them' in a game that may be compromised. Using bots, real-time assistance or collusion is cheating and gets accounts closed.

**Drill.** Read 'Exploitative Dynamics' and 'Towards a Safer Poker Ecosystem'. Write a five-point 'leave the table' checklist: two strong regs, suspicion of collusion, etc. Apply it in your next three sessions.

**Done when:** A written when-to-leave checklist and at least one example of using it.

**Resources:** [GTO Wizard: Exploitative Dynamics](https://blog.gtowizard.com/exploitative-dynamics/) · [GTO Wizard: Towards a Safer Poker Ecosystem](https://blog.gtowizard.com/towards-a-safer-poker-ecosystem/) · [GTO Wizard: Exploiting Profiles V — The LAG](https://blog.gtowizard.com/exploiting-profiles-episode-v-the-lag/) · [GTO Wizard: Exploiting Profiles IV — The TAG](https://blog.gtowizard.com/exploiting-profiles-episode-iv-the-tag/)

#### 5.8 Rake, rakeback and stake selection

`Read + Drill` · **1.5 h**

**Learn.** Rake is a real hourly cost that rises at lower stakes as a fraction of the pot and makes marginal out-of-position calls worse. Rakeback and bonuses reduce the effective cost. High-rake games reward tighter preflop play and aggression when you do enter. Choose stakes and games where your edge, after rake, is largest, not where the lobby looks busiest.

**Drill.** Find your site's rake schedule and rakeback terms. Calculate rake on a typical 10bb pot. Write three adjustments to your preflop play for high rake. Compare two stakes you might play and write down the effective win-rate hurdle.

**Done when:** A rake sheet and three written preflop adjustments.

**Resources:** [GTO Wizard: Rake and Rakeback Explained](https://blog.gtowizard.com/rake-rakeback-explained-optimize-your-poker-earnings/) · [GTO Wizard: Variance and Bankroll Management](https://blog.gtowizard.com/variance-and-bankroll-management/) · [PokerProfessor: Poker Stakes](https://www.pokerprofessor.com/strategy/poker-stakes)

---

### Stage 6: Advanced Cash Strategy `S6`

**Window:** Weeks 14–24 · **Lessons:** 8 · **Lesson time:** 13.5 h · **Play target:** 50,000–100,000 hands cumulative; add one advanced topic per week

Go deeper into 3-bet/4-bet pots, deep stacks, uncommon board textures, sizing, blockers and the less obvious lines. Add live-poker and format adjustments when relevant. Filter everything through whether the EV gain is worth the complexity.

**Stage checkpoint:** 50,000–100,000 hands logged, a version-2 playbook with 3-bet-pot and advanced-texture sections, two documented advanced solver studies, and a move-up policy.

#### 6.1 3-bet pots in depth

`Study + Drill` · **2 h**

**Learn.** In a 3-bet pot the SPR is only about 3–4, so hands commit faster and c-bet sizing changes. The 3-bettor has the stronger range; the caller has more playable hands and sometimes the nut advantage on low/connected boards. Check more out of position, bet small on many boards, and do not stack off with one pair without a plan.

**Drill.** Study one 3-bet pot from the 3-bettor's side and one from the caller's side. Review five 3-bet pots from your history. Add a 3-bet-pot section to your playbook with bet sizes and stack-off thresholds.

**Done when:** A written 3-bet-pot section and five hands reviewed; you can explain why 3-bet pots differ from single-raised pots.

**Resources:** [GTO Wizard: C-Betting IP in 3-Bet Pots](https://blog.gtowizard.com/c-betting-ip-in-3-bet-pots/) · [GTO Wizard: C-Betting OOP in 3-Bet Pots](https://blog.gtowizard.com/c-betting-oop-in-3-bet-pots/) · [GTO Wizard: Crush 3-Bet Pots OOP in Cash Games](https://blog.gtowizard.com/crush-3-bet-pots-oop-in-cash-games/) · [Upswing: 20 Rules to Crush 3-Bet Pots](https://upswingpoker.com/20-rules-to-crush-your-competition-in-3-bet-pots/)

#### 6.2 4-bet pots and deep-stack play

`Study + Drill` · **1.5 h**

**Learn.** At 4-bet pots the SPR is often around 1–2, so most strong top pairs and overpairs are committed and bluffs are rare. Deep-stacked (200bb+) play rewards position, suitedness and nut hands; speculative hands have better implied odds, but marginal offsuit hands lose value. 4-betting ranges should be tight value plus selective blockers.

**Drill.** Review three hands: one 4-bet pot and two deep-stack hands. Compute SPR and compare calling versus 4-betting in one spot. Write five deep-stack adjustments in your playbook.

**Done when:** Five deep-stack adjustments written and three hands reviewed; you can explain how 4-bet pots differ from 3-bet pots.

**Resources:** [GTO Wizard: IP 4-Betting in Deep-Stacked Cash Games](https://blog.gtowizard.com/ip-4-betting-in-deep-stacked-cash-games/) · [GTO Wizard: OOP 4-Betting in Deep-Stacked Cash Games](https://blog.gtowizard.com/oop-4-betting-in-deep-stacked-cash-games/) · [GTO Wizard: 4-Bet Pots OOP as the Preflop Caller](https://blog.gtowizard.com/4-bet-pots-oop-as-the-preflop-caller/) · [Upswing: Deep-Stack Strategy Tips](https://upswingpoker.com/deep-stack-strategy-tips/)

#### 6.3 Advanced board textures

`Study + Drill` · **2 h**

**Learn.** Monotone flops favour the player with the nut flush combinations; paired boards reduce combos of sets/quads and change range advantage; double-broadway boards create more straight draws; low connected boards often favour the caller's range. Learn the questions: who has the nut advantage, who has more equity, and how likely is a raise?

**Drill.** Study three textures in the solver: a monotone flop, a paired flop, and a low connected flop. Compare the c-bet frequencies and sizes. Add a texture section to your playbook with one paragraph per class.

**Done when:** A texture section covering at least five board classes with bet-size and frequency guidance.

**Resources:** [GTO Wizard: Maximizing Value on Monotone Flops](https://blog.gtowizard.com/maximizing-value-on-monotone-flops/) · [GTO Wizard: Range Morphology](https://blog.gtowizard.com/range-morphology/) · [GTO Wizard: How Stack Sizes Change Your Range](https://blog.gtowizard.com/how-stack-sizes-change-your-range/) · [GTO Wizard: How Stack Sizes Change Your Range](https://blog.gtowizard.com/how-stack-sizes-change-your-range/)

#### 6.4 Bet sizing and overbets

`Study + Drill` · **2 h**

**Learn.** Small bets risk little, deny equity cheaply and keep ranges wide; large bets and overbets polarize to strong value and bluffs. Geometric sizing splits the pot across streets to get stacks in; overbets exploit capped ranges and nut advantage. Pick a small menu of sizes and use the same size for different purposes so you are not readable.

**Drill.** Solve two river spots, one with a small size and one with an overbet. Compare EV and calling frequencies. Write a sizing table (board type, range advantage, preferred size, purpose) and review five hands where your size was chosen by habit.

**Done when:** A sizing cheat sheet with rationale and two solver comparisons; you can explain why an overbet is correct in one spot and terrible in another.

**Resources:** [GTO Wizard: Why So Much? Larger Than Geometric Bet Sizing](https://blog.gtowizard.com/why-so-much-an-exploration-of-larger-than-geometric-bet-sizing/) · [GTO Wizard: The Mechanics of C-Bet Sizing](https://blog.gtowizard.com/the-mechanics-of-c-bet-sizing/) · [GTO Wizard: Reasons for Value Betting in Poker](https://blog.gtowizard.com/reasons-for-value-betting-in-poker/) · [GTO Wizard: When Is Bluffing Profitable?](https://blog.gtowizard.com/when-is-bluffing-profitable-the-key-factors-you-need-to-know/)

#### 6.5 Blockers and unblockers in depth

`Study + Drill` · **1.5 h**

**Learn.** Blockers are cards you hold that may be in your opponent's range. Holding the ace of a flush draw blocks their nut flushes and makes your bluffs more credible in some lines; unblocking their folding range makes a hand a better bluff candidate. Blockers are a tie-breaker, not a substitute for value/bluff logic.

**Drill.** Read both blocker articles. Select five river hands from your history and decide which combos were the best bluffs using blockers. Compare with the solver and write a one-paragraph rule.

**Done when:** A one-paragraph blocker rule and five reviewed river hands with chosen bluff combos.

**Resources:** [GTO Wizard: Understanding Blockers in Poker](https://blog.gtowizard.com/understanding-blockers-in-poker/) · [GTO Wizard: Blockers and Unblockers — Picking Great Bluffs](https://blog.gtowizard.com/blockers-unblockers-the-secret-to-picking-great-bluffs/) · [GTO Wizard: Principles of River Play](https://blog.gtowizard.com/principles-of-river-play/)

#### 6.6 Delayed c-bets, probes, donk bets and check-raises

`Study + Drill` · **1.5 h**

**Learn.** A delayed c-bet is a bet on the turn after checking back the flop; a probe bet is a lead after the preflop aggressor checked back; a donk bet is a lead into the previous street's aggressor; a check-raise is a check followed by a raise. Each has a range-construction purpose: protecting checks, capitalising on capped ranges, charging draws, or building the pot with nutted hands.

**Drill.** Read the articles on delayed c-bets, probing and donk betting, and check-raise heuristics. Pick one spot for each, compare with the solver if possible, and add a bullet to your playbook.

**Done when:** Four playbook bullets with a concrete spot for each of these lines.

**Resources:** [GTO Wizard: Delayed C-Betting](https://blog.gtowizard.com/delayed-c-betting/) · [GTO Wizard: The Turn Probe Bet](https://blog.gtowizard.com/the-turn-probe-bet/) · [GTO Wizard: Probe Betting](https://blog.gtowizard.com/probe-betting/) · [GTO Wizard: Turn Check-Raise Heuristics](https://blog.gtowizard.com/turn-check-raise-heuristics/) · [GTO Wizard: Is Donk Betting for Donkeys?](https://blog.gtowizard.com/is-donk-betting-for-donkeys/)

#### 6.7 Format adjustments: fast-fold, antes, 6-max vs 9-max, short-handed

`Read + Write` · **1.5 h**

**Learn.** Fast-fold pools have no table selection and are often reg-heavy; adjust by playing tighter and avoiding marginal out-of-position spots. Antes and straddles widen profitable stealing ranges and increase aggression. 9-max has more players per round and requires tighter early ranges; short-handed and heads-up reward aggression and wider ranges. Choose the format where your edge is largest.

**Drill.** Identify the formats your site offers. Write five adjustments for the one you play most. If fast-fold is available, compare your results and table-selection opportunities in regular games.

**Done when:** A one-page format-adjustment sheet and a decision about whether to avoid fast-fold while learning.

**Resources:** [GTO Wizard: The Mechanics of C-Bet Sizing](https://blog.gtowizard.com/the-mechanics-of-c-bet-sizing/) · [GTO Wizard: Rake and Rakeback Explained](https://blog.gtowizard.com/rake-rakeback-explained-optimize-your-poker-earnings/) · [PokerNews: Cash Game Strategy](https://www.pokernews.com/strategy/cash-games/)

#### 6.8 Live poker transition

`Read + Write` · **1.5 h**

**Learn.** Live poker has fewer hands per hour, no HUDs, larger physical tells but less reliable ones, more recreational players, and different rake structures (time/session fees). Reads come from bet sizing, line and speech rather than stats. Variance per hour is larger because volume is lower; tracking notes and sessions is essential.

**Drill.** If live play is a goal, read one live-cash guide and watch a live-stream hand review. Write a five-point transition plan: no-HUD reads, session tracking, bankroll, etiquette, and hand-count expectations. Estimate hands per hour in live vs online.

**Done when:** A written live transition plan; you can explain why online sample sizes do not translate directly to live.

**Resources:** [PokerNews: How to Crush Live Cash Games](https://www.pokernews.com/strategy/888-how-to-crush-live-cash-games-47184.htm) · [GTO Wizard: How to Become a Winning Poker Player (Part 1)](https://blog.gtowizard.com/how-to-become-a-winning-poker-player-in-2025-part-1/) · [GTO Wizard: The 10 Most Important Concepts for New Poker Players](https://blog.gtowizard.com/the-10-most-important-concepts-for-new-poker-players/)

---

### Stage 7: Mental Game, Variance and Sustainability `S7`

**Window:** Ongoing, Weeks 10–24 · **Lessons:** 7 · **Lesson time:** 8.5 h · **Play target:** Ongoing alongside play; daily/weekly routines

Poker is a repeated decision game under uncertainty. The players who last are not the ones who never lose, but the ones who keep their A-game, follow bankroll rules and treat variance as part of the job.

**Stage checkpoint:** A 30-day routine in your calendar, a written tilt protocol, 2 weeks of session energy/tilt ratings, and a complete monthly review.

#### 7.1 Variance math and sample size

`Read + Drill` · **1.5 h**

**Learn.** Win rate is measured in bb/100; standard deviation for 6-max cash is often around 70–100 bb/100. Over 100k hands, a 90 bb/100 standard deviation implies a standard error of about 2.85 bb/100, so a 5 bb/100 measured win rate has a 95% confidence interval of roughly -0.6 to +10.6 bb/100. Downswings of 20–40 buy-ins are normal even for winners. One hundred thousand hands is a minimum for a serious estimate.

**Drill.** Read the variance article and compute the standard error for your own sample size. Run the local variance simulator with plausible inputs. Write down the downswing you should expect and the sample size you need before moving up.

**Done when:** You can explain standard error and why a 10k-hand graph says almost nothing about your true win rate.

**Resources:** [GTO Wizard: Variance and Bankroll Management](https://blog.gtowizard.com/variance-and-bankroll-management/) · [Variance / bankroll simulator](variance_sim.py) · [PokerNews: Introduction to Bankroll Management](https://www.pokernews.com/strategy/an-introduction-to-bankroll-management-19610.htm)

#### 7.2 Tilt and emotional regulation

`Read + Write` · **1.5 h**

**Learn.** Tilt has many forms: running-bad tilt, bad-beat tilt, entitlement, revenge, boredom, fatigue and FOMO. The physical signs show up before the bad decisions. Build a pre-session ritual, an in-session reset and a stop rule. A short break is cheaper than a stack.

**Drill.** Read the cognitive-bias articles. Write your personal tilt triggers and a protocol: at a tilt rating of 4/5 or higher, stand up, take 10 minutes, or end the session. Use the tilt field in the session log for two weeks.

**Done when:** A written tilt protocol and two weeks of energy/tilt ratings in the tracker.

**Resources:** [GTO Wizard: Conquering Cognitive Biases (Part 1)](https://blog.gtowizard.com/a-poker-players-guide-to-conquering-cognitive-biases-part-1/) · [GTO Wizard: Conquering Cognitive Biases (Part 2)](https://blog.gtowizard.com/a-poker-players-guide-to-conquering-cognitive-biases-part-2/) · [GTO Wizard: Fixing a Poker Leak — The Mental Game](https://blog.gtowizard.com/fixing-a-poker-leak-part-2-the-mental-game/) · [The Poker Bank: Poker Psychology](https://www.thepokerbank.com/strategy/psychology/)

#### 7.3 Routine and focus for multi-tabling

`Build` · **1 h**

**Learn.** Fewer tables with better decisions usually earn more than max tables with autopilot. Session length, breaks, sleep, food, posture and screen setup all affect win rate. A 10-minute warm-up and a 5-minute shutdown review make study compound.

**Drill.** Design a weekly schedule: play blocks, study blocks, off days, and a maximum table count. Try it for two weeks and log focus (1–5) in sessions. Adjust one variable at a time.

**Done when:** A weekly schedule in your calendar and two weeks of focus ratings.

**Resources:** [PokerProfessor: Multi-Tabling Online Poker](https://www.pokerprofessor.com/strategy/multi-tabling-online-poker) · [GTO Wizard: The Art of Learning Poker](https://blog.gtowizard.com/the-art-of-learning-poker/) · [GTO Wizard: Train Like a Pro](https://blog.gtowizard.com/train-like-a-pro/)

#### 7.4 Process goals and results detachment

`Read + Write` · **1 h**

**Learn.** You control your preparation, table count, study hours, hand selection and review. You do not control whether the river pairs the board. Set process goals for the week and judge yourself on adherence, not on profit. This is not denial; it is how you keep making good decisions when results are noisy.

**Drill.** Set three process goals for the next month (e.g., 4 study hours/week, 5 play sessions, 10 reviewed hands/week). Track them in the Goals tab. At the end of the week, score adherence, not P&L.

**Done when:** Three process goals logged and one weekly review that scores adherence.

**Resources:** [GTO Wizard: The Art of Learning Poker](https://blog.gtowizard.com/the-art-of-learning-poker/) · [GTO Wizard: Conquering Cognitive Biases (Part 1)](https://blog.gtowizard.com/a-poker-players-guide-to-conquering-cognitive-biases-part-1/) · [GTO Wizard: How to Become a Winning Poker Player (Part 2)](https://blog.gtowizard.com/how-to-become-a-winning-poker-player-in-2025-part-2/)

#### 7.5 Journaling, leak tracking and weekly review

`Practice` · **1.5 h**

**Learn.** A journal turns experience into data. After each session write energy, tilt, hands, tables, result and one thing you did well and one thing to fix. Once a week, read the entries, pick one leak, design a drill, and schedule it for the next week.

**Drill.** Complete a daily session note and a 30-minute weekly review for two weeks. Log one leak in the Leaks tab with evidence and a specific drill. Review whether the drill worked.

**Done when:** Two weeks of logs and two weekly reviews completed; one leak tracked to a drill.

**Resources:** [GTO Wizard: Fixing a Poker Leak — The Mental Game](https://blog.gtowizard.com/fixing-a-poker-leak-part-2-the-mental-game/) · [GTO Wizard: How to Study Analyzed Hands](https://blog.gtowizard.com/how-to-study-analyzed-hands/)

#### 7.6 Bankroll, life money and quitting rules

`Read + Write` · **1 h**

**Learn.** Poker bankroll must be separate from rent, food and emergency savings. Decide in advance how much you can lose, when you move down, when you take a break, and when you stop for the day. If you are considering 'making it back', you have already stopped playing your A-game.

**Drill.** Write a personal 'no-play if' list (tired, angry, using essential money, after 2 losing buy-ins, etc.) and a monthly budget. Compare it to your tracker bankroll and adjust the stakes so you are never scared money.

**Done when:** A written money/life rules sheet and a gap-free emergency fund separate from the poker bankroll.

**Resources:** [GTO Wizard: Variance and Bankroll Management](https://blog.gtowizard.com/variance-and-bankroll-management/) · [PokerNews: Introduction to Bankroll Management](https://www.pokernews.com/strategy/an-introduction-to-bankroll-management-19610.htm) · [The Poker Bank: Bankroll Calculator](https://www.thepokerbank.com/tools/bankroll-calculator/)

#### 7.7 Taxes, legal rules and records

`Read + Write` · **1 h**

**Learn.** Poker winnings are generally taxable; record-keeping matters for both wins and losses. Rules vary by country and state. Online site terms on tools, collusion and bots are part of your risk management, not fine print. This lesson is not legal or tax advice; consult a qualified professional.

**Drill.** Set up a records folder for session logs, withdrawals and deposits. Read your site's terms and the IRS topic (or local equivalent). Write three questions for a tax professional. Confirm your account uses strong unique credentials and two-factor authentication.

**Done when:** A records folder, a list of tax questions, and confirmed account security settings.

**Resources:** [IRS Topic No. 419: Gambling Income and Losses](https://www.irs.gov/taxtopics/tc419) · [GTO Wizard: Towards a Safer Poker Ecosystem](https://blog.gtowizard.com/towards-a-safer-poker-ecosystem/) · [PokerNews: Poker Terms](https://www.pokernews.com/pokerterms/)

---

### Stage 8: Leak Finding, Moving Up and Mastery `S8`

**Window:** Months 4–9+ · **Lessons:** 7 · **Lesson time:** 9.5 h · **Play target:** 100,000 hands at the current stake before treating a win rate as real

Advanced players are self-correcting. Learn to find the most expensive leaks rather than the most interesting ones, build a personal playbook, take shots with rules, and keep improving when the easy wins are gone.

**Stage checkpoint:** 100,000 hands at a stake, a positive win rate over a meaningful sample, a version-2 playbook, a written move-up/shot policy, and a 6-month plan.

#### 8.1 Database analysis and leak prioritisation

`Drill` · **1.5 h**

**Learn.** Leaks should be ranked by frequency × cost. Filter your database for position, pot size, street, 3-bet pots and facing bets. Look for patterns in the biggest losing spots, not just the biggest single pots. Compare your frequencies with a solid baseline, but remember that low stakes may call for exploitative deviations.

**Drill.** Run five filters in your tracker/replayer: EP/MP/CO/BTN/SB/BB win rate, big pots, river calls, 3-bet pots, blind defense. List five leaks and rank them by estimated cost. Choose the number-one leak and write a drill for the week.

**Done when:** A ranked leak report with five items and a written drill for the top leak.

**Resources:** [GTO Wizard: How to Study Analyzed Hands](https://blog.gtowizard.com/how-to-study-analyzed-hands/) · [GTO Wizard: How to Become a Winning Poker Player (Part 2)](https://blog.gtowizard.com/how-to-become-a-winning-poker-player-in-2025-part-2/)

#### 8.2 Advanced hand review

`Practice` · **1.5 h**

**Learn.** Good review looks for the root cause: wrong range assumption, bad sizing, ignoring SPR, or tilt. Compare your alternative lines with a solver for three hands, not thirty. Share a hand with a study partner and ask what range they put you on; if they can read you, your line may be unbalanced.

**Drill.** Review your 10 biggest pots from the last 20k hands. Pick three for solver review. Write one lesson per hand in root-cause form ('I called because I mis-estimated his river bluff frequency', not 'he had it').

**Done when:** A 10-hand review document with root causes and three solver comparisons.

**Resources:** [GTO Wizard: How to Study Analyzed Hands](https://blog.gtowizard.com/how-to-study-analyzed-hands/) · [GTO Wizard: How to Study GTO Solutions](https://blog.gtowizard.com/how-to-study-gto-solutions/) · [r/poker (hand reviews and discussion)](https://www.reddit.com/r/poker/) · [Thinking Poker Podcast](https://thinkingpoker.net/podcast/)

#### 8.3 Build your own playbook and range library

`Build` · **1.5 h**

**Learn.** Your playbook is a living document: preflop ranges, flop/turn/river heuristics by spot, pool reads, sizing rules and bankroll rules. Keep it short enough to review weekly. Version it so you can see what changed and why. Do not let it grow into a 200-page document you never open.

**Drill.** Clean up your playbook: one page per section, with version date. Add five new spots from your solver studies. Delete advice that no longer applies. Read the whole thing once before your next session.

**Done when:** Playbook v2: short, organised, versioned, and usable in a pre-session review.

**Resources:** [GTO Wizard: Train Like a Pro](https://blog.gtowizard.com/train-like-a-pro/) · [GTO Wizard: The 5 Levels of Trainer Mastery](https://blog.gtowizard.com/the-5-levels-of-trainer-mastery/) · [GTO Wizard: How to Become a Winning Poker Player (Part 2)](https://blog.gtowizard.com/how-to-become-a-winning-poker-player-in-2025-part-2/)

#### 8.4 Study planning and plateaus

`Write` · **1.5 h**

**Learn.** Plateaus are normal. Deliberate practice targets one specific weakness with immediate feedback. A balanced weekly mix is roughly 50% play, 30% review/hand analysis, and 20% new material; adjust to your stage. When progress stalls, check the basics, change one variable, or take a break.

**Drill.** Build a monthly study plan with hours for play, review, solver study and new material. Schedule it. At the end of four weeks, compare planned vs actual and write one adjustment.

**Done when:** A one-month study plan and a four-week adherence review.

**Resources:** [GTO Wizard: The Art of Learning Poker](https://blog.gtowizard.com/the-art-of-learning-poker/) · [GTO Wizard: How to Study GTO Solutions](https://blog.gtowizard.com/how-to-study-gto-solutions/) · [GTO Wizard: Train Like a Pro](https://blog.gtowizard.com/train-like-a-pro/)

#### 8.5 Moving up and shot-taking

`Read + Write` · **1.5 h**

**Learn.** A sane move-up rule: 30k–50k hands with a positive win rate and 40–50 buy-ins for the next stake. A shot: 20–25 buy-ins, play 5–10 sessions or 10k hands, and drop back down if you lose a set number of buy-ins or feel under-rolled. Rake and player pool change at each stake; expect to re-learn.

**Drill.** Write your next-stake shot policy with entry criteria, budget, duration and stop-loss. Check the bankroll tab. Do not take the shot until the criteria are met and recorded.

**Done when:** A written move-up/shot policy with explicit entry and exit rules.

**Resources:** [GTO Wizard: Variance and Bankroll Management](https://blog.gtowizard.com/variance-and-bankroll-management/) · [GTO Wizard: Rake and Rakeback Explained](https://blog.gtowizard.com/rake-rakeback-explained-optimize-your-poker-earnings/) · [PokerNews: Introduction to Bankroll Management](https://www.pokernews.com/strategy/an-introduction-to-bankroll-management-19610.htm) · [Variance / bankroll simulator](variance_sim.py)

#### 8.6 Coaching, study groups and evaluating advice

`Read + Write` · **1 h**

**Learn.** Free study groups and hand-review partners can accelerate learning. Paid coaching is useful when you know your leak, have a specific goal, and can afford it. Avoid anyone who guarantees profits, sells 'secret' strategies, or asks for a stake of your winnings without transparent coaching. Evaluate advice by the reasoning and data behind it, not by confidence.

**Drill.** Join or start a study group and post two hands. Evaluate three free resources for credibility: who wrote it, what evidence, what assumptions. Write a personal coaching budget and red-flag list.

**Done when:** A study group/partner contact and a written red-flag checklist for coaching and advice.

**Resources:** [r/poker (hand reviews and discussion)](https://www.reddit.com/r/poker/) · [Two Plus Two Forums](https://forumserver.twoplustwo.com/) · [Thinking Poker Podcast](https://thinkingpoker.net/podcast/) · [GTO Wizard: Towards a Safer Poker Ecosystem](https://blog.gtowizard.com/towards-a-safer-poker-ecosystem/)

#### 8.7 Long-term specialisation and next milestones

`Write` · **1 h**

**Learn.** Choose a direction after the core path: cash games, MTTs, live, PLO, or a mix. Income equals win rate × volume × stakes minus rake and taxes; higher stakes mean tougher fields and bigger swings. 'Advanced' is a process of continuous review, not a certificate. Set a six-month goal with process metrics and one skill focus.

**Drill.** Write a six-month plan: target stake, hands per week, study hours, bankroll target, one skill to improve, and a review date. Choose whether MTT or PLO electives are worth your time. Put the review date in your calendar.

**Done when:** A six-month plan and a chosen specialisation path; a calendar review date.

**Resources:** [GTO Wizard: How to Become a Winning Poker Player (Part 2)](https://blog.gtowizard.com/how-to-become-a-winning-poker-player-in-2025-part-2/) · [GTO Wizard: The Art of Learning Poker](https://blog.gtowizard.com/the-art-of-learning-poker/) · [GTO Wizard: Game Selection for MTTs](https://blog.gtowizard.com/the-art-of-game-selection-for-mtts-finding-soft-fields-extra-value/)

---

### Stage 9: Elective: Tournaments (MTT / SNG / Spin) `S9`

**Window:** Elective, after cash foundations · **Lessons:** 6 · **Lesson time:** 9 h · **Play target:** Separate tournament bankroll and records; not part of the 12-week starter

Tournaments are a different game: same cards, different payoffs. Learn ICM, short-stack push/fold, and tournament bankroll before spending serious money. Keep tournament funds and records separate from cash. DO NOT start here if you are new: variance is much higher and the study surface is larger.

**Stage checkpoint:** A separate tournament bankroll, a cash-to-MTT adjustment sheet, and at least 100 MTTs (or 300 SNGs/Spins) tracked before drawing conclusions. Use play money or micro buy-ins first.

#### 9.1 MTT format, payouts and variance

`Read + Drill` · **1.5 h**

**Learn.** MTTs pay a small percentage of the field and have huge variance. ROI is the key metric, not number of cashes. A 100–200+ buy-in bankroll is a common guideline for tournament players; downswings can be brutal. Field sizes and prize structures determine how much of the prize pool is concentrated at the top.

**Drill.** Read the tournament and ICM basics articles. Choose a micro buy-in level and compute a 150-buy-in bankroll. Open your site's lobby and note field sizes and payout structures for three tournaments. Write a separate MTT bankroll plan.

**Done when:** A separate MTT bankroll amount and a written expectation note about variance and sample sizes.

**Resources:** [PokerNews: Tournament Strategy](https://www.pokernews.com/strategy/poker-tournament/) · [GTO Wizard: ICM Basics](https://blog.gtowizard.com/icm-basics/) · [GTO Wizard: How to Become a Winning Poker Player (Part 2)](https://blog.gtowizard.com/how-to-become-a-winning-poker-player-in-2025-part-2/)

#### 9.2 ICM fundamentals

`Read + Drill` · **1.5 h**

**Learn.** Chip EV and dollar EV diverge near pay jumps. ICM values survival more when a small stack is at risk of elimination, which makes calling ranges tighter and chip-leading aggression more valuable. Bubble factors quantify the extra cost of losing chips near the bubble. Chip counts are not dollars.

**Drill.** Read 'ICM Basics' and 'When Does ICM Become Significant?'. Explain in a paragraph why a chip-EV call can be dollar-EV negative on the bubble. Review three tournament hands with a bubble consideration.

**Done when:** You can explain why chipEV and $EV diverge and identify when ICM is significant.

**Resources:** [GTO Wizard: ICM Basics](https://blog.gtowizard.com/icm-basics/) · [GTO Wizard: When Does ICM Become Significant in MTTs?](https://blog.gtowizard.com/when-does-icm-become-significant-in-mtts/) · [GTO Wizard: What Is the Bubble Factor in Poker Tournaments?](https://blog.gtowizard.com/what-is-the-bubble-factor-in-poker-tournaments/) · [GTO Wizard: How ICM Impacts Postflop Strategy](https://blog.gtowizard.com/how-icm-impacts-postflop-strategy/)

#### 9.3 Short-stack push/fold and re-shoving

`Drill` · **1.5 h**

**Learn.** At roughly 10–15bb, most hands are push/fold. At 15–25bb, re-shove and call-off ranges depend on the opener's position, ante, stack and ICM. Nash charts are the baseline; exploit passive or tight opponents by pushing wider and calling tighter against tight raisers.

**Drill.** Study a push/fold chart for 10bb and 15bb on the button, small blind and big blind. Take a 20-question quiz: 'stack 12bb, hand X, position Y: push/fold.' Review five of your own short-stack hands if you have played tournaments.

**Done when:** 90% on a 10bb push/fold quiz and a one-page shove notes sheet.

**Resources:** [Upswing: Push/Fold Tournament Charts](https://upswingpoker.com/push-fold-tournament-strategy-charts/) · [GTO Wizard: ICM Basics](https://blog.gtowizard.com/icm-basics/) · [PokerNews: Tournament Strategy](https://www.pokernews.com/strategy/poker-tournament/)

#### 9.4 MTT preflop and postflop adjustments

`Study + Drill` · **2 h**

**Learn.** Antes widen stealing and defending ranges. Short stacks and ICM make postflop play more committal. In early stages with deep stacks and weak fields, play more hands in position for value; near the bubble, fold more marginal hands and apply pressure to mid-stacks. Multiway pots are common; avoid marginal bluffing.

**Drill.** Read the GTO Wizard MTT flop heuristics (IP c-betting, OOP c-betting, blind defense). Write five differences from your cash playbook. Review three tournament hands if available, focusing on stack depth and ICM.

**Done when:** A one-page cash-to-MTT adjustment sheet.

**Resources:** [GTO Wizard: Flop Heuristics — IP C-Betting in MTTs](https://blog.gtowizard.com/flop-heuristics-ip-c-betting-in-mtts/) · [GTO Wizard: Flop Heuristics — OOP C-Betting in MTTs](https://blog.gtowizard.com/flop-heuristics-oop-c-betting-in-mtts/) · [GTO Wizard: Flop Heuristics — Defending the Blinds in MTTs](https://blog.gtowizard.com/flop-heuristics-for-defending-the-blinds-in-mtts/) · [GTO Wizard: How ICM Impacts Postflop Strategy](https://blog.gtowizard.com/how-icm-impacts-postflop-strategy/)

#### 9.5 Final tables, pay jumps and deals

`Read` · **1 h**

**Learn.** Final tables are ICM-heavy. Short stacks should avoid marginal calls; big stacks can pressure mid-stacks. Pay jumps increase risk premiums. Deals split remaining prize money based on chip counts and equities; they are optional and complex. Read before ever sitting at a final table.

**Drill.** Read the final table deal and chip leader articles. Write three reasons a chip leader can play wider and a short stack should fold more. Watch 10 minutes of a final table replay and note the stack situations.

**Done when:** A one-page final-table checklist and the ability to explain pay-jump risk premiums.

**Resources:** [GTO Wizard: How to Negotiate Final Table Deals](https://blog.gtowizard.com/how-to-negotiate-final-table-deals/) · [GTO Wizard: Mastering the Chiplead](https://blog.gtowizard.com/mastering-the-chiplead-the-scalpel-and-the-sledgehammer/) · [GTO Wizard: When Does ICM Become Significant in MTTs?](https://blog.gtowizard.com/when-does-icm-become-significant-in-mtts/)

#### 9.6 SNG, Spin & Go and an MTT study plan

`Read + Write` · **1.5 h**

**Learn.** Sit-and-Go and Spin & Go are short-stack, high-variance, high-rake games with push/fold-heavy play. They reward chart mastery and discipline, not deep postflop play. MTT study should include hand histories, ICM reviews, ROI tracking and large samples. Do not judge an MTT strategy on 20 tournaments.

**Drill.** Read the Spin & Go and SNG resources. Write an MTT/SNG study plan: buy-in, bankroll, number of tables, study hours, sample target and review cadence. Decide whether this elective is worth taking before mastering cash.

**Done when:** A separate tournament study plan with bankroll and sample-size targets.

**Resources:** [PokerNews: Spin & Go Poker](https://www.pokernews.com/strategy/spin-and-go-poker-36231.htm) · [PokerProfessor: Sit-and-Go Strategy](https://www.pokerprofessor.com/university/sit-and-go-strategy) · [GTO Wizard: Spin & Go Solutions and Study Plans](https://blog.gtowizard.com/new-spins-solutions-study-plans-and-ev-comparison/) · [Upswing: Push/Fold Tournament Charts](https://upswingpoker.com/push-fold-tournament-strategy-charts/)

---

### Stage 10: Elective: Pot-Limit Omaha Starter `S10`

**Window:** Elective, only after NLHE cash foundations · **Lessons:** 4 · **Lesson time:** 5.5 h · **Play target:** Separate PLO bankroll and records; not part of the 12-week starter

PLO is a different game with four hole cards, huge draws and much higher variance. It is fun and can be profitable when pools are soft, but it is not a shortcut. Treat this elective as an introduction; do not mix PLO learning with your NLHE progression unless you have extra study time.

**Stage checkpoint:** A separate PLO bankroll, completion of the four lessons, and at least 5,000 micro PLO hands before deciding whether to continue. Do not play PLO with your NLHE bankroll.

#### 10.1 PLO rules and hand reading

`Read + Drill` · **1.5 h**

**Learn.** In PLO you get four hole cards and must use exactly two of them with exactly three board cards. This creates wrap draws, redraws and much closer equities. Hand rankings are the same as Hold'em (with the standard five-card hand), but the frequency of strong hands is higher and top pair is much weaker.

**Drill.** Read the PokerNews PLO beginner guide. Read five PLO hands and state which two hole cards are used. Explain why a four-card straight draw can be a wrap. List five differences from NLHE.

**Done when:** You can read a PLO hand, explain the exactly-two rule, and define a wrap and a redraw.

**Resources:** [PokerNews: PLO Beginner Guide](https://www.pokernews.com/strategy/plo-poker-beginner-guide-pot-limit-omaha-23724.htm) · [Upswing: PLO Starting Hands and Preflop Strategy](https://upswingpoker.com/pot-limit-omaha-starting-hands-plo-preflop-strategy/)

#### 10.2 PLO preflop and position

`Read + Drill` · **1.5 h**

**Learn.** Good PLO starting hands are coordinated: double-suited, connected, suited to the ace, pairs with suited side cards. Danglers (unconnected offsuit cards) reduce equity realisation. Position is even more valuable than in Hold'em; pot-limit betting and high SPRs mean postflop skill matters. 3-bet ranges are wider than in NLHE, but dominated hands are expensive.

**Drill.** Read the Upswing PLO preflop guide. Rank 10 PLO starting hands from strongest to weakest and justify each. Write your button-open criteria and one hand you will stop playing from early position.

**Done when:** A ranked list of 10 starting hands and a written preflop adjustment list.

**Resources:** [Upswing: PLO Starting Hands and Preflop Strategy](https://upswingpoker.com/pot-limit-omaha-starting-hands-plo-preflop-strategy/) · [PokerNews: PLO Beginner Guide](https://www.pokernews.com/strategy/plo-poker-beginner-guide-pot-limit-omaha-23724.htm)

#### 10.3 PLO postflop and nut advantage

`Read + Drill` · **1.5 h**

**Learn.** In PLO, nut hands and redraws dominate. Top pair is often a bluff-catcher at best; two pair and low sets are not stack-off hands on coordinated boards. Blockers are different because each player has four cards. Equity runs closer, so small edges and position matter; SPR and pot control are critical.

**Drill.** Review five PLO hands or hand examples. For each, identify the nuts, the redraws and the worst-hand-value. Use an equity calculator to compare a set vs a wrap-plus-flush-draw. List five differences from NLHE postflop.

**Done when:** A five-point PLO postflop adjustment list and one equity comparison.

**Resources:** [PokerNews: PLO Beginner Guide](https://www.pokernews.com/strategy/plo-poker-beginner-guide-pot-limit-omaha-23724.htm) · [Upswing: PLO Starting Hands and Preflop Strategy](https://upswingpoker.com/pot-limit-omaha-starting-hands-plo-preflop-strategy/)

#### 10.4 PLO bankroll, rake and next steps

`Write` · **1 h**

**Learn.** PLO variance is higher and edges can be smaller at high rake. Use a separate bankroll (common guidance starts at 50–100 buy-ins, more if you play higher), start at micro limits, and track results in a separate currency/stake table. PLO is a long-term elective, not a way to recover NLHE losses.

**Drill.** Write a separate PLO bankroll plan. Set a micro-stakes starting point, session limits and a minimum sample size (5,000 hands) before evaluating. Decide whether to focus on NLHE for the next six months and keep PLO as a study hobby.

**Done when:** A written PLO bankroll and decision plan; a clear statement that PLO funds are separate from NLHE.

**Resources:** [Upswing: PLO Starting Hands and Preflop Strategy](https://upswingpoker.com/pot-limit-omaha-starting-hands-plo-preflop-strategy/) · [PokerNews: PLO Beginner Guide](https://www.pokernews.com/strategy/plo-poker-beginner-guide-pot-limit-omaha-23724.htm) · [GTO Wizard: Rake and Rakeback Explained](https://blog.gtowizard.com/rake-rakeback-explained-optimize-your-poker-earnings/) · [GTO Wizard: Variance and Bankroll Management](https://blog.gtowizard.com/variance-and-bankroll-management/)

---

## 6. Progression gates and checklists

A gate is a checklist, not a feeling. If you cannot honestly tick every box, you stay at the current stage. The same checklists appear in the tracker's Curriculum tab, where you tick each gate once the evidence exists.

| Stage | Gate |
|---|---|
| S1 — Foundations and Setup | Rules, lane, bankroll plan, and tools are written down; 3 sessions of 60 minutes at 2–3 tables completed and logged; at most 3 tables used. |
| S2 — Preflop Foundations | 10,000 hands at micro-stakes, one-page preflop playbook written, 90% on a mixed preflop quiz, and at least 3 review sessions focused on preflop mistakes. |
| S3 — Postflop Foundations | 20,000–25,000 hands logged, 30 hands deeply reviewed, at least 3 solver or equity spot checks, and a one-page postflop checklist. |
| S4 — Range Thinking, GTO and Solver Study | One-page playbook covering preflop, flop, turn and river; 5 documented solver spot studies; you can explain 5 solver outputs to another player without reading them. |
| S5 — Exploitative Play and Pool Reads | 30,000+ hands logged, a one-page player-type adjustment table, a HUD/note system (if allowed), and a weekly table-selection routine. |
| S6 — Advanced Cash Strategy | 50,000–100,000 hands logged, a version-2 playbook with 3-bet-pot and advanced-texture sections, two documented advanced solver studies, and a move-up policy. |
| S7 — Mental Game, Variance and Sustainability | A 30-day routine in your calendar, a written tilt protocol, 2 weeks of session energy/tilt ratings, and a complete monthly review. |
| S8 — Leak Finding, Moving Up and Mastery | 100,000 hands at a stake, a positive win rate over a meaningful sample, a version-2 playbook, a written move-up/shot policy, and a 6-month plan. |
| S9 — Elective: Tournaments (MTT / SNG / Spin) | A separate tournament bankroll, a cash-to-MTT adjustment sheet, and at least 100 MTTs (or 300 SNGs/Spins) tracked before drawing conclusions. Use play money or micro buy-ins first. |
| S10 — Elective: Pot-Limit Omaha Starter | A separate PLO bankroll, completion of the four lessons, and at least 5,000 micro PLO hands before deciding whether to continue. Do not play PLO with your NLHE bankroll. |

### Gate S1: Foundations and Setup

- [ ] Lane, site ToS, legal/age check and bankroll rules written down
- [ ] Tools tested: hand export, replayer, equity calculator, tracker opened
- [ ] 3 sessions × 60 min at 2 tables logged; never more than 2–3 tables
- [ ] 9 hands reviewed and the first written lesson saved
- [ ] Energy/tilt/focus ratings recorded for every session

### Gate S2: Preflop Foundations

- [ ] 10,000 hands logged at 5NL (or the current micro stake)
- [ ] 90%+ on a 100-question mixed preflop quiz
- [ ] One-page preflop playbook: opens, 3-bets, BB defense, SB plan, vs 3-bets
- [ ] At least 3 preflop-focused review sessions completed
- [ ] VPIP/PFR/3-bet by position reviewed and obvious preflop leaks listed

### Gate S3: Postflop Foundations

- [ ] 25,000 hands cumulative (or 20,000+ with 30 deep hand reviews)
- [ ] 30 hands deeply reviewed with ranges and at least one alternative line
- [ ] One-page postflop checklist covering flop, turn and river
- [ ] At least 3 equity-calculator or solver spot checks completed
- [ ] Can estimate pot odds, value:bluff ratios and equity within the stated tolerances

### Gate S4: Range Thinking, GTO and Solver Study

- [ ] Playbook v1 covering preflop, flop, turn and river
- [ ] 5 documented solver spot studies (prediction → solver → EV gap → heuristic)
- [ ] Can explain 5 solver outputs to another player without reading them
- [ ] A weekly solver spot is scheduled and has been done 3+ weeks in a row

### Gate S5: Exploitative Play and Pool Reads

- [ ] 30,000+ hands logged
- [ ] One-page player-type adjustment table (nit, TAG, LAG, station, maniac, recreational)
- [ ] Pool-reads list with 5 specific observed tendencies and adjustments
- [ ] Table-selection checklist used for at least 5 sessions, with one deliberate table switch
- [ ] HUD/notes set up only if site rules allow; 10 specific, evidence-based player notes

### Gate S6: Advanced Cash Strategy

- [ ] 50,000–100,000 hands logged
- [ ] Playbook v2 with 3-bet-pot, 4-bet/deep-stack, texture, sizing and blocker sections
- [ ] 2 documented advanced solver studies (e.g., 3-bet pot and monotone/paired flop)
- [ ] 10 biggest pots of the last 20k hands reviewed with root causes

### Gate S7: Mental Game, Variance and Sustainability

- [ ] Written tilt protocol with a hard stop rule
- [ ] 2 weeks of energy/tilt/focus ratings logged
- [ ] Weekly schedule in the calendar and followed for 4 weeks
- [ ] 2 weekly reviews completed and one leak tracked to a drill
- [ ] Records folder, tax questions and account security (unique password + 2FA) checked

### Gate S8: Leak Finding, Moving Up and Mastery

- [ ] 100,000 hands at the current stake with a positive measured win rate
- [ ] Ranked leak report (top 5 by frequency × cost) and a repeatable drill for the #1 leak
- [ ] Written move-up/shot policy with entry criteria, budget, duration and stop-loss
- [ ] Playbook v2 in weekly use and a 6-month plan with a calendar review date

### Gate S9: Elective: Tournaments (MTT / SNG / Spin)

- [ ] Separate tournament bankroll funded (never shared with cash bankroll)
- [ ] 100 MTTs or 300 SNG/Spins tracked before drawing conclusions
- [ ] Cash-to-MTT adjustment sheet written
- [ ] 90% on a 10bb push/fold quiz

### Gate S10: Elective: Pot-Limit Omaha Starter

- [ ] Separate PLO bankroll funded (not NLHE money)
- [ ] 5,000 micro PLO hands tracked before evaluating
- [ ] Can explain the exactly-two rule, wraps, redraws and nut advantage
- [ ] Written PLO plan and decision on whether to continue

**Do not move up if any of these are true:**

- Your bankroll is below 50 buy-ins for the next stake.
- Your sample at the current stake is under 30,000 hands, or your measured win rate is negative or unclear.
- The stage gates for the current stage are incomplete.
- You are playing to recover losses, using money you cannot afford to lose, or breaking a bankroll rule.
- You have not written down the new stake's move-down threshold and session stop.

## 7. Integrity, safety and the rules

### 7.1 Tools: what is allowed and what ends your account

| Tool | During play | Notes |
|---|---|---|
| Offline solver (GTO Wizard study mode, TexasSolver, etc.) | **Never** | Study between sessions only. Using it while playing is real-time assistance (RTA). |
| Poker bot / automation / table-scraping scripts | **Never** | Prohibited by every major site. Leads to account closure, confiscated funds and a ban. Also unfair to other players. |
| HUD / tracker | Only if your site's terms allow it | Check the rules; some sites ban HUDs, some restrict stats, some allow them. Default to off if unsure. |
| Equity calculator / odds calculator | Only as your site allows | Many sites allow simple calculators; some treat them as prohibited during play. If unsure, use them only in review. |
| Notes on opponents | Usually allowed | Check the site's note-taking rules; keep notes factual. |

- **Collusion, multi-accounting, account sharing or chip-dumping** are cheating and fraud. Do not do them, and report suspected collusion or bots to the site and leave the table.
- **Read the terms of service** of your site before you deposit. You are responsible for knowing the rules on tools, multi-tabling, HUDs, rakeback and account security.
- **Legality and age:** online poker rules vary by country, state and province. Confirm that you are of legal age and that the site is licensed and legal where you live. This document is not legal advice.

### 7.2 Money and wellbeing

- Use only discretionary money. Keep the poker bankroll separate from rent, food, debt and emergency savings.
- Never borrow to play, never play with money you need, and never chase losses. If you are thinking 'one more session to get it back', stop; that is the tilt talking.
- Sleep, food, breaks and screen setup affect your win rate more than any advanced play. Treat them as part of the job.
- If gambling stops being fun, if you are lying about it, or if you cannot stop when you planned to, get help. US National Problem Gambling Helpline: **1-800-522-4700**. UK GamCare: **0808 8020 133**. Many countries have equivalent free, confidential services — search for your local gambling-support helpline.
- **Taxes:** poker winnings are generally taxable income in the US, and record-keeping rules for wins and losses are specific (see IRS Topic No. 419 and Publication 529, or your local equivalent). Keep deposit, withdrawal, session and expense records from day one and consult a qualified tax professional. This is general information, not tax advice.
- **Account security:** unique password, two-factor authentication, verified email and withdrawal method. Never share your account or let anyone else play on it.

## 8. FAQ: honest answers

**Q: Can I turn $500 into a real income in a few months?**

A: No, and anyone who tells you otherwise is selling something. At 5NL, a strong 5 bb/100 win rate is about $2.50/hour at 1,000 hands/hour. $500 → $1,000 in a month would require a 100% monthly return on your bankroll, i.e. 200 buy-ins at 5NL, which no sustainable win rate supports. Treat the first months as paying tuition in time rather than expecting a paycheck.

**Q: If I play 'GTO', will I win?**

A: No. GTO is the equilibrium baseline: it makes you hard to exploit, but it does not maximize profit against bad players and it does not overcome rake by itself. At low stakes, money comes from deviating from GTO to punish opponents' specific mistakes. Learn the baseline so you know which way to deviate.

**Q: Should I multi-table?**

A: Yes, but fewer tables than you want. More tables = more hands per hour, but each table gets less attention and your win rate per 100 hands usually falls. If going from 2 to 4 tables drops your win rate by more than half, 4 tables earns less per hour, not more. Start with 2, add one at a time, and check your bb/100 and focus ratings.

**Q: Should I use a solver while I play?**

A: Never. That is real-time assistance (RTA), it is prohibited by poker sites, and it is cheating. Use solvers offline to study spots from your own hands. Offline study is one of the best ways to improve; using one at the table can get your account closed and your funds frozen.

**Q: Should I get a HUD or tracker?**

A: Optional. Hand histories are essential, and most sites let you review them. A HUD is only allowed if your site's terms permit it, and stats need hundreds to thousands of hands to mean anything. If you are on a site that bans HUDs, or if you would rather focus on your own play, you can progress without one. The study tracker web app is for your own sessions, not opponents.

**Q: Should I play MTTs, Spin & Gos or PLO instead?**

A: Not while building fundamentals. Tournaments have much higher variance and a larger study surface (ICM, push/fold, payout structures); Spin & Gos are short-stack, high-rake and push/fold heavy; PLO has four hole cards and even more variance. Stages 9–10 are electives for after the cash foundations. If you later choose a different lane, do it deliberately with a separate bankroll.

**Q: Is online poker legal where I am?**

A: It varies by country, state and province, and by site. Check your local gambling authority and use only licensed, legal sites that you are old enough to play on. This document is not legal advice.

**Q: How many hands do I need before I know I'm a winner?**

A: At least 100,000 hands for a serious estimate, and even then the confidence interval is wide (about ±5.6 bb/100 at SD 90). A 50k-hand positive sample is encouraging, not proof. This is why moving up requires both a sample and bankroll, and why you should treat your win rate as unknown until then.

**Q: What if I run bad and lose 20 buy-ins?**

A: That is inside the range of normal for a winning player with a modest edge. Check your play against the stop rules, talk through the biggest pots with someone you trust, run the variance simulator, and follow the move-down rule if the bankroll threshold is hit. Do not move up to 'win it back'.

**Q: How should I pick which hands to review?**

A: Big pots, confusing spots and repeated situations beat random hands. Each session mark three: one big loss, one big win, one spot you were unsure about. Review those three only. One recurring leak fixed is worth more than fifty solver solutions you never apply.

**Q: What does 'mixed strategy' or 'variable play' mean?**

A: It means playing the same situation with different actions at specific frequencies so an opponent cannot profit from always assuming one action. The frequencies come from equilibrium or an exploitative plan, not from random button-clicking. At micro-stakes, prefer the pure highest-EV action and mix mainly in common spots against observant opponents.

**Q: How much should I study vs play?**

A: In the first month, roughly 40% study/review and 60% play. After the foundations, 25–30% study/review and 70–75% play. One leak focus per week, one solver spot per week. More study content is not better; applying a small amount to your next session is.

**Q: Do I need to buy books or coaching?**

A: No. Everything required is free in the resource directory. One book — The Grinder's Manual — is the best single purchase for this exact lane if you want a book; the others are optional or library loans. Paid solver subscriptions and coaching are accelerators, not prerequisites, and they should only be considered after you have a specific leak and a real budget.

**Q: What about live poker?**

A: Live poker is a fine long-term goal, but it plays fewer hands per hour (≈25–35 vs 300+ online), has different rake and reads, and amplifies variance per hour. Stage 6.8 covers the transition. Build the online fundamentals first.

## 9. Using the study tracker

The study tracker is the web app in `poker-web/`. Open its URL in any modern browser on your computer or phone and sign in with your email and password (new accounts need the signup code set by whoever runs the server). Your sessions, bankroll, leaks, drills, curriculum progress and weekly reviews are stored in your account on the server and synced across your devices, so there is nothing to install and no browser storage to lose. Deployment steps for free hosting (Render + MongoDB Atlas) are in `poker-web/README.md`.

**Still export a JSON backup regularly** (Settings / Data tab) in case you lose access to the account or the hosting. Importing a backup replaces everything in the account; the importer also accepts backups from the old single-file tracker.

| Tab | What it does |
|---|---|
| **Dashboard** | Current bankroll, total hands, win rate, hours, current stake, move-up/move-down progress, weekly process goals, bankroll curve, recent sessions. |
| **Sessions** | Log every session: date, stake, tables, hands, minutes, result, energy/tilt/focus (1–5), hands reviewed, leak focus, notes. Computes bb/100 and $/hr for you. Filter by stake, edit or delete entries. |
| **Bankroll** | Starting bankroll, deposits, withdrawals and adjustments, separate from session results. Shows buy-ins for the current stake and the move-up/move-down/shot rules. |
| **Leaks** | Leak journal: evidence, estimated cost, drill, status (open / watching / fixed), review date. Pick one active weekly focus. |
| **Drills** | Drill log: type, minutes, score, notes, plus the drill catalogue. Tracks study volume and drill scores over time. |
| **Curriculum** | All stages and lessons with done checkboxes and auto-saving notes, plus stage gates and the 12-week roadmap. Shows progress bars overall and per stage. |
| **Library** | The full written guide is built in: the complete curriculum, the appendices and the resource directory, readable inside the app. |
| **Weekly Review** | Guided weekly review: auto-computed hands/sessions/study hours for the week, process score, biggest win, biggest leak, next week's one focus. |
| **Resources** | The resource directory grouped by topic, with the books list and glossary. |
| **Settings / Data** | Starting bankroll, current stake, weekly goals, change password, export/import JSON, export CSV files, reset all data. |

**Key definitions used by the tracker:**

- `bb/100` for a session = result in $ ÷ big blind ÷ hands × 100. Overall bb/100 weights every hand at its stake's big blind.
- `$/hr` = result ÷ (minutes ÷ 60).
- `Bankroll` = starting bankroll + net deposits/withdrawals/adjustments + sum of session results.
- Weekly stats run Monday–Sunday. The dashboard's week starts on the most recent Monday.

CSV exports (sessions, leaks, drills, weekly reviews) on the Settings / Data tab are read-only snapshots for spreadsheets; the JSON backup is the full restore file.

## 10. After the first 12 weeks

If you finish the 12-week starter path with ~50,000 hands and the gates ticked, you are a competent micro-stakes player with a repeatable process — not a finished product. Months 4–9 are about consolidation and proof:

- **Months 4–5:** finish Stage 5 (exploitative play, HUD notes if allowed, table selection, rake) and the rest of Stage 7 (routine, process goals, life/bankroll rules, taxes/records).
- **Months 5–7:** Stage 6 (3-bet/4-bet pots, deep stacks, advanced textures, sizing, blockers, uncommon lines, live transition). Build playbook v2.
- **Months 6–9:** Stage 8 (database analysis, advanced hand review, your own playbook and range library, study planning, move-up/shot policy). Reach 100,000 hands at your current stake before treating your win rate as real.
- **Only then consider** the Stage 9–10 electives (tournaments, PLO) or a different lane, with a separate bankroll.

**Realistic timeline (if things go well):** 3 months to be a competent, likely-winning 5NL player; 6–12 months to reach and hold 10NL–25NL; 25NL+ usually takes a year or more of consistent volume, study and bankroll growth. Many players never get there, and that is fine — the plan is designed so you lose little while you find out. 'Making a living' from poker generally requires playing 100NL or higher (or 50NL with very high volume and a large edge), which means a five-figure bankroll and years of proven results. Do not quit your job over a 50k-hand graph.

## 11. Files, regeneration and verification

Everything in this folder except the source files is generated. Edit `content.py` (lessons and links) or `plan_data.py` (rules, roadmap, gates, heuristics), then rebuild:

```bash
# from the project root
.venv/bin/python poker/build.py            # regenerate docs, JSON, web seed data and Library docs
.venv/bin/python poker/check_links.py     # optional: re-check every URL and save link_status.json
.venv/bin/python poker/variance_sim.py    # optional: run the default variance simulation
.venv/bin/pytest                          # run the test suite
```

Sources: `poker/content.py` (lessons, link registry, resource groups, books), `poker/plan_data.py` (rules, roadmap, gates, drills, heuristics), `poker/model.py` (derived numbers and validation), `poker/md_docs.py` (Markdown renderers), `poker/build.py` (writes the docs, `curriculum.json`, `poker-web/server/src/seed.json` and the Library copies of the guides), `poker/check_links.py` (URL checker), `poker/variance_sim.py` (Monte Carlo simulator), and `poker-web/` (the tracker web app: Express API, MongoDB models and React client).

*Generated 2026-12-29. Resource links checked on the same date where possible; sites that block automated checkers are marked in `resources.md`. Nothing here is financial, legal or tax advice.*
