# Poker Appendices: Math, Playbook Heuristics and Glossary

*Companion reference to `curriculum.md`. Generated 2026-12-29.*

## Contents

1. [Math you must be able to do in your head](#a-math-you-must-be-able-to-do-in-your-head)
2. [Income reality table (full)](#b-income-reality-table)
3. [Preflop orientation: 6-max 100bb](#c-preflop-orientation-6-max-100bb)
4. [Flop heuristics: BTN vs BB single-raised pot](#d-flop-heuristics-btn-vs-bb-single-raised-pot)
5. [Turn and river checklists](#e-turn-and-river-checklists)
6. [Player-type adjustment table](#f-player-type-adjustment-table)
7. [Sizing table](#g-sizing-table)
8. [Starting playbook template (one page per section)](#h-starting-playbook-template)
9. [Weekly review questions](#i-weekly-review-questions)
10. [Glossary](#j-glossary)

## A. Math you must be able to do in your head

### A.1 Pot odds and required equity

If the pot before your opponent's bet is `P`, and they bet `B` (so you must call `B`):

> **Required equity = B ÷ (P + B + B) = B ÷ (P + 2B)**

- Half-pot bet (`B = 0.5P`): call 0.5 to win a pot of 2.0 → **0.5 ÷ 2.0 = 25%**.
- Pot-sized bet (`B = P`): call 1.0 to win 3.0 → **1 ÷ 3 = 33.3%**.
- Small bet (`B = 1/3 P`): call 0.333 to win 1.667 → **20%**.

Rule of thumb: convert the bet to a fraction of the pot and divide by `1 + 2 × fraction`. If you have more equity than the required number (including implied odds when relevant), calling is profitable in a vacuum.

### A.2 Required equity, MDF, alpha and value:bluff ratios by bet size

These four numbers describe the same bet from different angles:

- **Required equity** = what the caller needs to break even on a call.
- **MDF (minimum defence frequency)** = `pot ÷ (pot + bet) = 1 ÷ (1 + b)` — how much of their range the defender must continue with so the attacker cannot profit with any two cards.
- **Alpha** = `bet ÷ (pot + bet) = b ÷ (1 + b)` — how often the attacker needs the defender to fold (ignoring equity when called). `Alpha = 1 − MDF`.
- **Value:bluff ratio** = `(1 + b) : b` — value combos per bluff combo that make the defender indifferent on the river (bluff share = `b ÷ (1 + 2b)`).

| Bet size (b = fraction of pot) | Caller's required equity | MDF (defender continues) | Alpha (attacker's fold target) | Value:bluff ratio | Bluff share of betting range |
|---|---:|---:|---:|---:|---:|
| 1/3 pot | 20.0% | 75.0% | 25.0% | 4:1 | 20.0% |
| 1/2 pot | 25.0% | 66.7% | 33.3% | 3:1 | 25.0% |
| 2/3 pot | 28.6% | 60.0% | 40.0% | 5:2 | 28.6% |
| 3/4 pot | 30.0% | 57.1% | 42.9% | 7:3 | 30.0% |
| 1× pot | 33.3% | 50.0% | 50.0% | 2:1 | 33.3% |
| 1.5× pot | 37.5% | 40.0% | 60.0% | 5:3 | 37.5% |
| 2× pot | 40.0% | 33.3% | 66.7% | 3:2 | 40.0% |

**Examples to be able to derive on the spot:**

- Half-pot river bet → caller needs 25% → **3 value : 1 bluff** → 25% of the betting range is bluffs.
- Pot-sized river bet → caller needs 33.3% → **2 value : 1 bluff** → 33.3% bluffs.
- 2× pot overbet → caller needs 40% → **3 value : 2 bluffs** → 40% bluffs.

**How to use this in real hands:**

- **As the bettor:** count (roughly) your value combos and bluff combos. If you have far more bluffs than the ratio allows, bluff less or size down. If you have far fewer, bluff more or size up.
- **As the caller:** if your opponent is bluffing more than the ratio, call more (even with a marginal bluff-catcher); if they are under-bluffing (common at micro-stakes), fold your bluff-catchers more and don't pay off value.
- **MDF is a baseline, not a command.** If your opponent never bluffs, MDF says defend 67% to a half-pot bet, but the exploitative adjustment is to fold more because their betting range is value-heavy. MDF matters most against observant regs who will punish over-folding.

### A.3 EV of a bluff and fold equity

If you bet `B` into a pot `P` and your opponent folds with probability `f` (and you always lose when called, ignoring your equity):

> **EV(bluff) = f × P − (1 − f) × B**

Break-even fold frequency: `f = B ÷ (P + B)` = alpha. Example: bet 6 into 10; alpha = 6/16 = **37.5%**. If they fold more than 37.5%, the bluff is profitable with any two cards (ignoring rake and future-street effects).

A more complete version includes your equity `E` when called: `EV = f × P + (1 − f) × [E × (P + 2B) − B]`. Use this when you have a draw (semi-bluff).

### A.4 Equity and the rule of 2 and 4

A quick estimate for a draw with `outs` cards left in the deck:

- On the flop (two cards to come): **equity ≈ outs × 4%**
- On the turn (one card to come): **equity ≈ outs × 2%**

| Draw | Outs | Actual equity, flop → river | Actual equity, turn → river | Rule of 4 (flop) | Rule of 2 (turn) |
|---|---:|---:|---:|---:|---:|
| Flush draw | 9 | 35% | 20% | 36% | 18% |
| Open-ended straight draw | 8 | 32% | 17% | 32% | 16% |
| Gutshot straight draw | 4 | 17% | 9% | 16% | 8% |
| Two overcards | 6 | 24% | 13% | 24% | 12% |
| Set to full house/quads (flop only) | 7 | ≈29% | — | 28% | — |

The rule overestimates big draws and ignores redraws, backdoor draws, multiway pots, and whether your 'outs' might still lose to a bigger flush or full house. Use it for speed, then check close spots with a calculator. **Equity against a range** is what matters, not equity against one hand: AK has about 45% against a random hand but far less against a tight 3-betting range.

### A.5 SPR and commitment

> **SPR = effective remaining stack ÷ pot at the start of the street** (usually the flop).

- Example: 5NL, BTN opens to 2.5bb, BB calls. Pot = 5.5bb (including the blinds), effective stacks = 97.5bb → flop SPR ≈ **17.7**. This is a deep, single-raised pot: position and hand playability matter, top pair is not a stack-off hand.
- 3-bet pot: BTN opens 2.5bb, SB 3-bets to 10bb, BB folds, BTN calls. Pot ≈ 23.5bb, stacks ≈ 90bb → SPR ≈ **3.8**. One pair can commit more easily; sizing and range advantage decide who plays for stacks.
- 4-bet pot: CO opens 2.5bb, BTN 3-bets to 9bb, CO 4-bets to 22bb, BTN calls; blinds fold. Pot ≈ 45.5bb, stacks ≈ 78bb → SPR ≈ **1.7**. Most top pair+ hands are committed; draws have little room to manoeuvre.
- **Plan with SPR:** high SPR (10+) → play hands with implied odds and position, respect big bets; low SPR (≤ 3) → commit with strong pairs/overpairs and draws to the nuts; medium SPR (4–8) → the most awkward spots; know your plan before betting.

### A.6 Standard error, confidence intervals and risk of ruin

- **Standard error (bb/100) = SD ÷ √(hands ÷ 100)**, where SD is the standard deviation in bb/100 (roughly 70–100 for 6-max cash).
- **95% confidence interval ≈ measured win rate ± 1.96 × SE.** Using SD = 90 bb/100, a 5 bb/100 true win rate:

| Hands | Standard error (bb/100) | 95% CI for a 5 bb/100 true win rate | P(measured result is a loss) |
|---:|---:|---|---:|
| 10,000 | ±9.00 | -12.64 to +22.64 bb/100 | 28.9% |
| 25,000 | ±5.69 | -6.16 to +16.16 bb/100 | 19.0% |
| 50,000 | ±4.02 | -2.89 to +12.89 bb/100 | 10.7% |
| 100,000 | ±2.85 | -0.58 to +10.58 bb/100 | 3.9% |
| 200,000 | ±2.01 | +1.06 to +8.94 bb/100 | 0.65% |
| 500,000 | ±1.27 | +2.51 to +7.49 bb/100 | <0.01% |

- **Risk of ruin (continuous approximation):** `ROR ≈ exp(−2 × WR × Bankroll_bb ÷ SD²)` where WR is in bb/100, SD in bb/100 and Bankroll_bb = buy-ins × 100. Illustrative values for a true 5 bb/100 win rate, SD 90:

| Buy-ins (100bb each) | Risk of ruin (continuous approximation, 5 bb/100, SD 90) |
|---:|---:|
| 20 | 8.5% |
| 25 | 4.6% |
| 30 | 2.5% |
| 40 | 0.72% |
| 50 | 0.21% |
| 100 | <0.01% |

- **Caveat:** these formulas assume a constant true win rate, no tilt, no stake changes and independent hands. Real risk is higher when your true win rate is uncertain or negative. The simulator in `variance_sim.py` relaxes the independence over time by simulating whole paths and measuring actual drawdowns; use both.

## B. Income reality table

At 1,000 hands per hour (4 tables × 250 hands/table-hour), post-rake, before taxes, assuming the win rate holds:

| Stake | BB | Buy-in (100bb) | $/hr at 2.5 bb/100 | $/hr at 5 bb/100 | $/hr at 10 bb/100 | Hours for $1,000/mo at 5 bb/100 | Typical month (100h) at 5 bb/100 |
|---|---:|---:|---:|---:|---:|---:|---:|
| 2NL | $0.02 | $2.00 | $0.50 | $1.00 | $2.00 | 1000 h | $100.00 |
| 5NL | $0.05 | $5.00 | $1.25 | $2.50 | $5.00 | 400 h | $250.00 |
| 10NL | $0.10 | $10.00 | $2.50 | $5.00 | $10.00 | 200 h | $500.00 |
| 25NL | $0.25 | $25.00 | $6.25 | $12.50 | $25.00 | 80 h | $1,250.00 |
| 50NL | $0.50 | $50.00 | $12.50 | $25.00 | $50.00 | 40 h | $2,500.00 |
| 100NL | $1.00 | $100.00 | $25.00 | $50.00 | $100.00 | 20 h | $5,000.00 |
| 200NL | $2.00 | $200.00 | $50.00 | $100.00 | $200.00 | 10 h | $10,000.00 |

- Hours needed for $1,000 per month at 5 bb/100 = 1,000 ÷ hourly. At 5NL, that is 400 hours (≈400,000 hands).
- A 10 bb/100 win rate halves those hours; a 2.5 bb/100 win rate doubles them. If you play fewer tables or fewer hands per hour, scale accordingly.
- Higher stakes are harder: win rates fall as opponents improve, but the dollar value of each bb rises faster. Most players who stick with it earn modest part-time income at low stakes or nothing. Plan for the skill, not the salary.

## C. Preflop orientation (6-max, 100bb)

> **Training wheels only.** Pick ONE chart set from the resource directory (e.g., PokerNews range charts or Upswing's online-cash chart viewer) and use it as your source of truth for at least six weeks. The table below tells you what shape each seat's range has so you can sanity-check the chart; it is not a substitute for one.

| Seat | Approx. open (RFI) | Typical hand classes |
|---|---|---|
| **UTG** | ~15–18% | Pairs 66+/77+, suited broadways (AJs+, KQs, some KJs/QJs), AQo+, some suited aces (A5s–A2s) and suited connectors as a mix |
| **HJ** | ~19–22% | Pairs 55+/66+, ATs+, KTs+, QJs, JTs, AQo+, KQo, more suited aces and suited connectors |
| **CO** | ~26–30% | All pairs, A2s+, K9s+, Q9s+, J9s+, T8s+, 98s, 87s, ATo+, KJo+, QJo |
| **BTN** | ~40–50% | All pairs, most suited aces, most suited broadways, suited connectors and gappers, offsuit broadways and some weaker offsuit aces/kings |
| **SB** | ~35–45% vs BB | Raise-or-fold is the standard 100bb baseline; some charts mix limps. Avoid cold-calling opens from the SB |
| **BB** | Wide vs late opens | Defend ~45–60% vs a BTN min-raise and much less vs UTG; mix calls with 3-bets built from strong value and blocker/playable hands |

**Rules that survive any chart:**

- Open sizes at 100bb cash: **2–2.5bb** from every seat, usually a little larger out of position (SB vs BB: 2.5–3bb).
- 3-bet sizes: about **3× the open in position**, **4× the open out of position** (a bit more with callers).
- 4-bet sizes: about **2.2–2.5× the 3-bet** in position, slightly more out of position; value-heavy (QQ+/AK, plus some blocker bluffs like A5s–A2s depending on position).
- **Facing a 3-bet:** continue with pairs, suited broadways and suited connectors that realize equity in position; 4-bet a tight value range plus a few blockers; fold dominated offsuit hands (KQo, AJo, ATo) unless the price and position are excellent.
- **Cold-calling opens:** fine in position with pairs, suited connectors, suited aces and some broadways that play well multiway; avoid cold-calling dominated offsuit broadways, especially out of position. From the SB, prefer 3-bet-or-fold.
- **Versus limpers:** isolate in position with a strong linear range (pairs, strong broadways, suited aces) and a larger size (3bb + 1bb per limper). Don't overlimp marginal hands in early position.
- **Against a loose-passive pool:** value-heavy is the theme. Bluff less, open tighter from early position, and value bet thinner postflop.
- **Rake:** high rake makes marginal opens and flat calls worse; when in doubt at micro-stakes, fold the marginal out-of-position hand and keep the pot small.

## D. Flop heuristics: BTN vs BB single-raised pot

A simplified baseline for **BTN (preflop raiser, in position) vs BB (caller, out of position)** at 100bb. These are common solver patterns, not exact solutions; your ranges, sizing and rake inputs will shift the numbers. Use them to make a first-pass prediction, then check the spots that surprise you.

| Flop class (examples) | Who has the advantage | Default c-bet / check | Notes |
|---|---|---|---|
| A-high or K-high rainbow, dry (A♠7♦2♣, K♣8♦3♥) | Preflop raiser: big range and nut advantage | Small c-bet (25–33% pot) at high frequency; 75–90%+ is typical in position | Check more out of position; caller defends pairs, floats, backdoors; do not slow-play everything |
| Q/J-high rainbow, disconnected (Q♠7♦2♣, J♥8♦4♣) | Preflop raiser, but less nut advantage than A-high | Small bet often, but check more than on A-high boards | Caller has more two-pair/set combinations than on A-high |
| Low connected (8♥7♠6♣, 7♦6♦5♠, 6♣5♠4♥) | Caller often has more straights, sets and nut hands | Check more; when betting use a larger, polar size | Caller can raise aggressively; overpairs are not automatic stack-offs |
| Two-tone broadway (K♥Q♥J♠, A♠J♠T♦) | Both ranges connect; draws are everywhere | Bet less often, use larger sizes with strong hands and strong draws | Checking back marginal top pair is fine; do not bloat the pot with one pair |
| Paired boards (A♠A♦7♣, K♣5♣5♦, 8♥8♠3♦) | Preflop raiser on high paired boards; smaller edge on low paired boards | High paired: small bet very often. Low paired: small bet less often | Fewer set/quads combos exist for either player; watch for trips |
| Monotone (K♠J♠7♠, 8♦6♦3♦) | Player with more suited Ax has the nut advantage | Smaller and less frequent bets; check more | Nut flushes are rare; do not automatically bet into a range that has them |

**Out of position as the preflop raiser (e.g., SB vs BB, BB vs BTN when you 3-bet):** the same texture logic mostly holds, but you check more often because you act first on every street; protect your checking range with some strong hands and check-raises. On dry high boards, small bets can still be frequent.

**As the caller (BB) facing a c-bet:**

- Against small bets (25–33%), defend wide: pairs, gutshots, backdoor draws, ace-high on dry boards. MDF says continue often; many micro-stakes opponents under-bluff, so fold your weakest air if they bet larger sizes.
- Against large bets (67–100%+), continue with top pair+, good draws and strong floats in position; fold marginal one-pair hands without a plan.
- Raise (check-raise) a small, balanced fraction: strong hands, strong draws, and a few blockers; don't check-raise only sets, or observant regs will fold.

## E. Turn and river checklists

### Turn checklist (ask in order)

1. **What changed?** Did the turn card favour my range or my opponent's? (Higher cards and flush-completing cards often favour the preflop raiser; low connected cards often favour the caller.)
2. **Who has the nut advantage now?** Name the strongest hands each player can have.
3. **What is my hand's role?** Value (get money in), showdown value (check and call some), draw (semi-bluff or call with odds), or air (give up or bluff with a reason).
4. **What does my bet accomplish?** Value from worse, fold out better, deny equity, or set up a river shove. If none, check.
5. **What size?** Choose from your small menu (e.g., 50%, 67%, 75%, overbet) based on polarity and SPR; check what size sets up a comfortable river shove.

### River checklist (ask in order)

1. **Is my hand a value bet, a bluff, a bluff-catcher, or a give-up?** On the river there are no more draws; every hand is one of these.
2. **If value betting: what worse hands call?** Count hand classes, not just 'I have top pair'. Against a calling station, bet thinner and bigger; against a nit, go smaller and tighter.
3. **If bluffing: what better hands fold, and do I have blockers?** Choose hands with little showdown value and blockers to their calling range; avoid blocking their folding range.
4. **What ratio does my size require?** Half pot = 3 value : 1 bluff; pot = 2:1; 2× pot = 3:2. Count roughly.
5. **If calling: what price am I getting and how often does this opponent actually bluff?** Compare required equity (half pot = 25%, pot = 33%) with your estimate. At micro-stakes, most river raises and big bets are under-bluffed; fold bluff-catchers unless you have a specific read or a strong blocker.

## F. Player-type adjustment table

| Type | Defining traits | How to adjust | Rough stat profile (needs 100+ hands) |
|---|---|---|---|
| Nit | Very tight, under-bluffs, folds too much | Steal and open wider; respect raises; fold marginal hands to their aggression; bluff them more in position | Open 15/12, low 3-bet, high fold-to-c-bet |
| TAG | Tight-aggressive regular | Play closer to baseline; avoid thin out-of-position edges; attack their capped check-call range in position | Open 20–25/17–20, balanced 3-bet |
| LAG | Loose-aggressive regular | Call down wider in position; trap with strong hands; use their aggression against them; avoid bluffing wars out of position | Open 30%+, high 3-bet, high c-bet |
| Calling station | Calls too much, raises too little | Value bet thinner and bigger; bluff almost never; stop trying to fold them out; isolate them in position | High VPIP, low PFR, high WTSD |
| Maniac | Over-aggressive, over-bluffs | Call down wider with bluff-catchers; let them hang themselves; rarely bluff back; value-bet strong hands for stacks | High VPIP/PFR, high AF, high 3-bet |
| Loose-passive recreational | Limps and calls with too wide a range | Isolate limpers in position with a strong linear range; value bet relentlessly; do not over-adjust to one showdown | High VPIP, low PFR, limps often |
| Unknown / small sample | Fewer than ~100 hands | Play baseline, watch showdowns, take notes; do not label from one hand | Stats unreliable; use event-based notes |

**Sample-size warning:** VPIP/PFR means little over 30 hands, c-bet% over 100 hands, and 3-bet% over 500+. Use event-based notes ('called a 3-bet OOP with J8o and stacked off on J-high') alongside stats. Label players provisionally and update when evidence contradicts.

## G. Sizing table

| Spot | Typical size | Why |
|---|---|---|
| Dry flop, big range advantage (A-high, K-high) | 25–33% pot | Cheap equity denial with the whole range; keeps opponent's calling range wide |
| Wet / connected flop, both ranges connected | 50–75% pot, less frequent | Charge draws and build the pot with strong hands; polarize value and strong draws |
| Paired or monotone flop | Small (25–33%) more often, or check | Nut advantage is narrower; do not bloat pots with one pair |
| Turn barrel | 50–75% pot (sometimes overbet when nut advantage is huge) | Value + draws; deny equity; geometric sizing if you want stacks in by the river |
| River value bet / bluff | 50–100% pot typical; overbet 125–200% when range is polarized and opponent is capped | Value:bluff ratio follows sizing; overbets need more value than bluffs |
| Thin value / blocking bet | 25–40% pot | Cheaper price with medium-strong hands; rarely a bluff |

**Keep a small menu.** At micro-stakes, a simple three-size menu covers almost everything: small (25–33%) on dry flops and as a cheap bet; medium (50–75%) for value on wet boards and turn barrels; large/overbet (100–150%+) for polarized river ranges and big nut-advantage spots. Using the same size for value and bluffs keeps you unreadable.

## H. Starting playbook template

Copy this into the tracker notes or a separate document. Keep it to **one page per section** and version it (v1 = end of Stage 4, v2 = end of Stage 6). Read the relevant section before each session.

```markdown
# My Poker Playbook — version 1.0 (date)

## 0. Lane and rules
- Lane: 6-max NLHE cash, 100bb, 5NL → 10NL only when bankroll + hands + gates say so
- Tables: 2 for week 1, then 3–4 max; stop at −3 buy-ins or 2 hours; tilt ≥ 4/5 ends the session

## 1. Preflop (source: <chart name + version>)
- RFI by seat: UTG ___% | HJ ___% | CO ___% | BTN ___% | SB ___% (size ___bb)
- 3-bet: IP ___× open, OOP ___× open; value hands: ___; bluff hands: ___
- BB defense vs UTG / MP / CO / BTN / SB: notes and approximate continue frequencies
- Facing 3-bet: 4-bet value: ___; 4-bet bluffs: ___; call: ___; fold: ___
- Vs limpers: isolate range and size; no overlimping with ___

## 2. Flop (BTN vs BB SRP baseline; adapt for other spots)
- Dry high (A/K-high rainbow): small 25–33% with range; notes: ___
- Dry low / disconnected: ___
- Connected low: check more, larger polar bet; notes: ___
- Two-tone broadway: ___
- Paired: ___
- Monotone: ___
- OOP as PFR: check more; protect checking range with ___

## 3. Turn
- Card that favours me: barrel 50–75% with value + draws; notes: ___
- Card that favours opponent: check more, call with ___
- Delayed c-bet after checking flop: ___
- Turn probe / check-raise: ___

## 4. River
- Value betting: thin value vs stations; sizing: ___
- Bluffing: choose blockers to calling range; typical ratio for 1/2 pot = 3:1, pot = 2:1
- Bluff-catching: price = ___%; pool bluff frequency estimate = ___%; call/fold rule: ___
- Overbet spots: when my range is polarized and their range is capped: ___

## 5. Player-type adjustments
- Nit: ___ | TAG: ___ | LAG: ___ | Station: ___ | Maniac: ___ | Recreational: ___

## 6. Pool reads (update weekly)
- Observed tendency → adjustment → confidence (1–5)

## 7. Current leak focus (one per week)
- Week of ___: leak = ___; evidence = ___; drill = ___; pass bar = ___
```

## I. Weekly review questions

- [ ] Did I hit the process goals (sessions, hands, study, drill), regardless of profit?
- [ ] What was my biggest leak this week, with at least one hand as evidence?
- [ ] What did I do well that I should repeat?
- [ ] How were my energy, focus and tilt ratings across sessions?
- [ ] Which drill did I complete, and what score did I get?
- [ ] What is the ONE leak focus and ONE drill for next week?
- [ ] Do my bankroll and table-count rules still fit my life this week?

## J. Glossary

| Term | Meaning |
|---|---|
| **3-bet** | The third bet preflop: the open raise is the first bet, a raise of the open is the second, a re-raise is the third. |
| **3-bet pot** | A pot where the preflop action included an open raise and a 3-bet, and the 3-bet was called. |
| **4-bet** | The fourth bet preflop, usually a re-raise of a 3-bet. |
| **Alpha** | The fold frequency a bluffer needs to break even: bet / (pot + bet). Also called the minimum defence frequency complement. |
| **BB** | Big blind; also shorthand for big blinds as a unit (e.g., '5 bb/100'). |
| **bb/100** | Big blinds won per 100 hands. The standard win-rate metric. |
| **Blocker** | A card you hold that removes combinations from your opponent's range (e.g., holding the A♠ on a three-spade board blocks nut flushes). |
| **C-bet (continuation bet)** | A bet on the flop by the player who raised preflop. |
| **Capped range** | A range that contains few or no very strong hands because earlier actions would have been different with them. |
| **Check-raise** | Checking, then raising after an opponent bets. |
| **Cold-call** | Calling a bet without having already invested money in the pot; usually refers to calling an open raise preflop. |
| **Combinatorics** | Counting hand combinations: 16 unpaired offsuit+suited combos, 6 pocket-pair combos, 4 combos of a specific suited hand, 12 of a specific offsuit hand (before cards are removed). |
| **Condensed range** | A range concentrated in medium-strength hands with few very strong or very weak hands. |
| **Delayed c-bet** | Betting the turn after checking back the flop as the preflop raiser. |
| **Donk bet** | A bet into the previous street's aggressor, usually on the flop or turn by the out-of-position caller. |
| **Dry board** | A board with few draws and little connectivity (e.g., A♠7♦2♣ rainbow). |
| **Equity** | Your share of the pot if all remaining cards were dealt many times; e.g., 35% equity means you win the pot 35% of the time on average. |
| **Equity realisation** | How much of your raw equity you actually convert into pot share, depending on position, playability and skill. |
| **EV (expected value)** | The probability-weighted average result of an action. A positive-EV action makes money in the long run. |
| **Exploitative play** | Deviating from a balanced/GTO baseline to punish specific opponent mistakes. |
| **Fold equity** | The extra EV you gain because your opponent may fold. |
| **GTO (game-theory optimal)** | A strategy that cannot be exploited by an optimal opponent; the equilibrium baseline. Not automatically the highest-EV strategy against weak players. |
| **HUD** | Heads-up display: software that overlays opponent statistics on the table. Allowed only where the site's terms permit it. |
| **ICM (Independent Chip Model)** | A model for converting tournament chips into prize-pool equity. ICM makes survival more valuable near pay jumps and bubbles. |
| **Implied odds** | Future bets you expect to win when you hit your draw; they can justify a call that immediate pot odds do not. |
| **In position (IP)** | Acting after your opponent(s) postflop. |
| **Isolation / isolate** | Raising limpers to play a pot heads-up or in position against weak ranges. |
| **Limp** | Calling the big blind preflop instead of raising. |
| **Linear range** | A range built mostly from the strongest hands downward, without many weak bluffs. |
| **MDF (minimum defence frequency)** | The share of your range you must continue with (call or raise) so an opponent's zero-equity bluff is not automatically profitable: pot / (pot + bet). |
| **Mixed strategy** | Playing the same spot with more than one action at specific frequencies (e.g., 60% bet, 40% check). Not random clicking; the frequencies come from equilibrium or an exploitative plan. |
| **Monotone board** | A board where all three flop cards are the same suit. |
| **Node locking** | Fixing a solver's assumed action at one point in the tree to model an opponent who deviates from equilibrium. |
| **Nut advantage** | One player's range contains more of the very strongest hands (the 'nuts' or near-nuts) than the other's. |
| **OOP (out of position)** | Acting before your opponent(s) postflop. |
| **Open (RFI)** | Raise first in: raising preflop when everyone before you has folded. |
| **Overbet** | A bet larger than the size of the pot. |
| **PFR** | Preflop raise percentage: how often a player raises preflop out of all hands dealt. |
| **Polarized range** | A range made of strong value hands and bluffs, with few medium-strength hands. |
| **Pot odds** | The price being offered on a call: call amount divided by the pot after your call (including the call). |
| **Probe bet** | A bet by the out-of-position player on the turn after the preflop aggressor checked back the flop. |
| **Push/fold** | A short-stack tournament strategy of either going all-in or folding. |
| **Rake** | The fee the house takes from pots (or from buy-ins/tournament entries). Rake is why the player pool as a whole loses money. |
| **Rakeback** | A rebate of part of the rake paid, usually through a VIP or affiliate program. |
| **Range** | The set of hands a player could hold given the actions so far. |
| **Range advantage** | One player's range has more equity than the other's across the board. |
| **Reverse implied odds** | Future bets you lose when you make a second-best hand; the hidden cost of dominated hands. |
| **RTA (real-time assistance)** | Using a solver, bot or other tool to help make decisions during play. Prohibited by poker sites and treated as cheating. |
| **SPR (stack-to-pot ratio)** | Effective remaining stack divided by the pot at the start of a street (usually the flop). Low SPR (≤ 3) means commitment comes quickly. |
| **Squeeze** | A 3-bet after one or more players have cold-called an open raise. |
| **Standard error** | The typical distance between your measured win rate and your true win rate: standard deviation / √(number of 100-hand blocks). |
| **Static vs dynamic board** | A static board is unlikely to change who has the best hand; a dynamic board has many draws and can shift the advantage on the next card. |
| **Steal** | Opening from late position (CO/BTN/SB) when action folds to you, aiming to win the blinds. |
| **TAG / LAG** | Tight-aggressive / loose-aggressive player types. |
| **Tilt** | Emotional or mental escalation after a bad result that leads to worse decisions. |
| **VPIP** | Voluntarily put money in pot percentage: how often a player invests preflop before the blinds. |
| **Wet board** | A board with many possible draws (connected, suited or both). |
| **WTSD / W$SD** | Went to showdown / won money at showdown percentages. Small samples distort both. |
