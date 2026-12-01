# SKY PULSE · Cloud9 Event Arena

> **Cloud9 × JetBrains: Sky's The Limit Hackathon 2026 — Category 3: Cloud9 Event Mini Game**

A blazing-fast, 45-second, zero-install HTML5 Canvas + Web Audio API arcade game engineered specifically for **Cloud9 live event booths** and mobile QR scan play.

## Why It Fits Cloud9 Live Events
- **Instant 45-Second Match Loop:** Three escalating phases (*Sky Warmup*, *Overdrive*, *Sky's The Limit Clutch*) keep booth lines moving while maximizing hype and replayability.
- **Mobile Touch + Desktop Ready:** Smooth 60fps pointer/touch-drag controls plus WASD/Arrow + Spacebar Sky Dash.
- **Built-in Booth Kiosk Tools:** Live local Booth Leaderboard, downloadable PNG Fan Score Card (`Challenger` to `Gold` tiers), and a 1-click **Booth QR Kiosk** screen.
- **100% Original IP & Zero Server Cost:** Custom vector drone, orbs, procedural particles, and Web Audio API sound effects—deploys statically on GitHub Pages.

## JetBrains Workflow
Developed and refined using JetBrains WebStorm / PyCharm tooling with modular ES modules (`game.js`, `audio.js`), zero external npm bloat, and strict separation of game simulation, rendering, and audio synthesis.

## Run Locally
```bash
python3 -m http.server 3892
```
Open `http://localhost:3892/`.
