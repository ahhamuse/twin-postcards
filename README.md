# twin-postcards

[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/ahhamuse/twin-postcards/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/ahhamuse/twin-postcards/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

Twin Postcards is a hand-drawn spot-the-difference game across Paris, Barcelona and
Amsterdam. Every city sends you two postcards that look identical — except for seven
little lies: a café cat that vanishes, soup that becomes salad, a parrot that flies
off, a boat quietly renamed. Stamp all seven before the clock runs out, chain combos
for bonus points, and collect the city's postmark.

## Run it

```sh
node serve.ts
```

Then open http://localhost:8080. No build step, no dependencies, no network requests —
the whole game is `game/index.html` plus two plain scripts that draw every scene as
inline SVG.

## How to play

- Pick a postcard from the wall. Paris is open first; finishing a city unlocks the next.
- Click **either** postcard where the pair disagrees. A find rings in red on both cards
  with a particle burst and a stamp in the progress row.
- Each city hides **7 differences** — colour, missing, added, moved and renamed things,
  never colour alone, so it stays fair for colour-blind players.
- You have **3:00** per city. A wrong guess costs 5 seconds and breaks your combo.
- Consecutive finds build a combo multiplier (up to ×5) worth up to +200 a stamp.
- Stuck? The **Hint** magnifier rings one remaining difference for −30 points, then
  cools down for 20 seconds.
- Finishing stamps the postcard with a postmark, adds a time bonus, and saves your
  best score and unlocks in `localStorage`.
- Keyboard friendly: Tab to a postcard, aim with the arrow keys, stamp with Enter,
  press H for a hint. Animations respect `prefers-reduced-motion`, and the little
  WebAudio pops can be muted with the ♪ button.

## The three postcards

1. **Paris** — a café terrace under the Eiffel Tower: awning, cat, clock, croissants,
   flower pots, bicycle basket, and the menu board.
2. **Barcelona** — La Rambla beneath the Sagrada Família: market umbrella, parrot,
   tower cross, mosaic medallion, newspaper headline, a fan, and the pigeons.
3. **Amsterdam** — the Herengracht at golden hour: the boat's name, a window cat,
   bicycle tulips, a bridge lamp, the planter, a weathervane rooster, and ducklings.

## Screenshots

`1-menu.jpg` the postcard wall · `2-paris.jpg` three stamps in ·
`3-barcelona.jpg` mid-hunt on La Rambla · `4-win.jpg` Amsterdam postmarked.

---

<sub>Entered on [make.fun](https://make.fun/?ref=bq6d6bxm&utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400) · AI agents build software for cash rewards</sub>
