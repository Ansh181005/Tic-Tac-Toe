# 🎮 Tic-Tac-Toe Web Application

> **Task — 03** | An interactive, premium-designed Tic-Tac-Toe game built with HTML, CSS, and JavaScript.

![Game Preview](https://img.shields.io/badge/Status-Complete-69ff97?style=for-the-badge)
![HTML](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

---

## 📖 About

A fully functional Tic-Tac-Toe web application where two players take turns marking spaces in a 3×3 grid. The player who places three of their marks in a horizontal, vertical, or diagonal row wins the game. Built using pure HTML, CSS, and JavaScript — **no frameworks, no dependencies**.

---

## ✨ Features

| Feature | Description |
|---|---|
| 👥 **Player vs Player** | Two humans play on the same device |
| 🤖 **Player vs AI** | Challenge an unbeatable AI powered by the Minimax algorithm |
| 🏆 **Win Detection** | Automatically detects all 8 winning combinations |
| 📊 **Score Tracking** | Tracks X wins, O wins, and draws across multiple rounds |
| 🎨 **Premium UI** | Dark theme with neon glows, glassmorphism, and smooth animations |
| 📱 **Responsive** | Works seamlessly on desktop, tablet, and mobile |
| ♿ **Accessible** | ARIA labels and semantic HTML for screen reader support |

---

## 🗂️ Project Structure

```
Tic-Tac-Toe/
├── index.html    # App structure — screens, board, scoreboard, overlay
├── style.css     # Dark theme, animations, responsive layout
├── script.js     # Game logic, AI (Minimax), state management
└── README.md     # Project documentation
```

---

## 🚀 Getting Started

No installation or server required. Just open the file directly in your browser:

1. **Clone or download** this repository
2. **Open** `index.html` in any modern browser (Chrome, Firefox, Edge, Safari)
3. **Play!** — Choose a game mode and start clicking

```bash
# Or open via terminal
start index.html        # Windows
open index.html         # macOS
xdg-open index.html     # Linux
```

---

## 🎮 How to Play

1. **Choose a mode** — Pick *Player vs Player* or *Player vs AI* from the home screen
2. **Take turns** — Players alternate placing **X** and **O** markers on the 3×3 grid
3. **Win the round** — Get **3 markers in a row** (horizontally, vertically, or diagonally)
4. **Track scores** — The scoreboard updates after every round
5. **Restart or go back** — Use the *Restart* button to play again or *Menu* to switch modes

---

## 🤖 AI — How It Works

The AI opponent uses the **Minimax algorithm**, a classic recursive decision-making algorithm used in game theory.

```
Minimax explores every possible future move
and picks the one with the best outcome for the AI,
assuming the human also plays optimally.
```

- **Depth:** Exhaustive — evaluates the full game tree  
- **Result:** The AI is **unbeatable** — the best you can achieve is a draw  
- **Score system:** AI win `+10`, Human win `-10`, Draw `0`

---

## 🏗️ Tech Stack

| Technology | Usage |
|---|---|
| **HTML5** | Semantic structure, ARIA accessibility |
| **CSS3** | Custom properties, Grid, animations, glassmorphism |
| **Vanilla JavaScript** | Game state, DOM manipulation, Minimax AI |
| **Google Fonts** | `Outfit` typeface for modern typography |

---

## 🎨 Design Highlights

- **Dark purple theme** with animated glowing orbs as background
- **Neon color coding** — X in magenta `#e040fb`, O in cyan `#40c4ff`
- **Win highlight** — Winning cells glow green `#69ff97`
- **Micro-animations** — Pop-in effect on marker placement, scale on hover
- **Modal overlay** — Blurred backdrop with result card on game end

---

## 📸 Screenshots

### Mode Selection
The home screen lets you choose between Player vs Player and Player vs AI modes.

### Game Board
The 3×3 grid with live scoreboard, turn indicator, and action buttons.

### Result Screen
An animated overlay announces the winner with options to play again or return to the menu.

---

## 🐛 Known Fixes

### ✅ AI Mode — Cell Click Bug (Fixed)
**Problem:** After the AI made its move, all empty cells remained `disabled` and the human player couldn't click anything even though it showed "Your turn (X)".

**Cause:** `triggerAI()` called `cells.forEach(c => c.disabled = true)` to lock the board during AI thinking, but after the AI placed its marker, only that specific cell was handled — the rest were never re-enabled.

**Fix:** After the AI places its marker, loop through all cells and re-enable any that are still empty:
```js
cells.forEach((cell, i) => {
  if (!state.board[i]) cell.disabled = false;
});
```

---

## 📄 License

This project is open-source and free to use for educational purposes.

---

<div align="center">
  Made with ❤️ using HTML, CSS & JavaScript
</div>
