# Rock Paper Scissors

**[▶ Play the live game](https://gasparfernandesaut.github.io/rock-paper-scissors/06-rock-paper-scissors.html)**
![Screenshot of the Rock Paper Scissors game](main-screen.png)
A browser-based Rock Paper Scissors game built with HTML, CSS, and vanilla JavaScript. Play against the computer, track your score and recent rounds, or let the game play automatically.

## Features

- Play Rock, Paper, or Scissors against a randomly selected computer move.
- Track wins, ties, losses, your current win streak, and your best win streak.
- Review the 10 most recent rounds, including their outcomes and timestamps.
- Use Auto Play and choose a move interval from 0.1 to 3 seconds.
- Switch between light and dark themes.
- Use keyboard shortcuts to play and control Auto Play.
- Reset the score or clear all game data.
- Responsive layout with visible keyboard focus and reduced-motion support.

## Getting Started

No installation, build tools, or dependencies are required. Open `06-rock-paper-scissors.html` in a modern web browser to play. Select **Recent Games** to view the history.

## Controls

| Key | Action |
| --- | --- |
| Left Arrow | Play Rock |
| Down Arrow | Play Paper |
| Right Arrow | Play Scissors |
| Up Arrow | Start or stop Auto Play |
| Enter | Stop Auto Play, or reset the score when Auto Play is off |

You can also use the on-screen buttons. The speed slider changes the interval between automatic moves.

## Data and Reset Options

The game stores its score, latest result, recent-game history, Auto Play speed, and theme in the browser's `localStorage`. This data is local to the current browser and device; it is not synced to a server.

- **Reset Score** clears wins, ties, losses, and streaks, and stops Auto Play.
- **Reset All Data** asks for confirmation, then clears the score, history, latest result, and saved Auto Play speed. Your selected theme is kept.

## Project Files

| File | Purpose |
| --- | --- |
| `06-rock-paper-scissors.html` | Main game page |
| `06-rock-paper-scissors.js` | Game logic, score, keyboard controls, Auto Play, theme, and saved data |
| `06-rock-paper-scissors-reset.js` | Reset All Data behavior shared by both pages |
| `06-rock-paper-scissors-history.html` | Recent Games page |
| `06-rock-paper-scissors-history.js` | Loads and displays recent rounds |
| `06-rock-paper-scissors.css` | Shared layout, themes, and styling |
