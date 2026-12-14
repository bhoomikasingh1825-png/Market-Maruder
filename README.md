# 🎮 Market Marauder

> A strategy-based multiplayer board game built with React and JavaScript.

## 🎯 What is Market Marauder?

Market Marauder is a strategy-based board game that I am building from scratch using React and JavaScript.

Players move around the game board, collect resources, manage their player state, and interact with different game actions.

The project is being developed incrementally to understand how React components, state management, and JavaScript game logic work together in a real application.

---

## 🛠️ Tech Stack

- React
- JavaScript
- Vite
- CSS
- Git & GitHub

---

## 🎮 Current Features

- 🎲 Dice-based player movement
- 👥 Multiplayer turn structure
- 🧍 Player position tracking
- ⛏️ Ore collection
- 🏭 Refinery system
- 💰 Resource management
- 🔄 Ore conversion system
- 🔁 End-turn functionality
- 🧩 Component-based React architecture
- 📦 Separated game logic from UI components

---

## 🌱 Game Resources

Players currently interact with four resources:

- 🪙 Gold
- 💳 Credits
- 🌱 Seeds
- ⛏️ Ore

Players can collect Ore and use the refinery system to convert it into other resources according to predefined game rules.

### Refinery Rates

| Resource | Ore Cost | Reward |
|----------|----------|--------|
| Gold | 2 Ore | 1 Gold |
| Credits | 2 Ore | 3 Credits |
| Seeds | 2 Ore | 2 Seeds |

---

## 📂 Project Structure

src/
│
├── Components/
│   ├── ActionPanel.jsx
│   ├── Board.jsx
│   ├── PlayerInfo.jsx
│   └── Dice.jsx
│
├── game/
│   └── refinery.js
│
├── App.jsx
└── main.jsx

---

## 📚 What I Learned

Through this project, I have been developing practical experience with:

- React component architecture
- Props and component communication
- React state management
- JavaScript array methods such as `map()` and `filter()`
- Event handling
- Immutable state updates
- Managing game state
- Separating UI from game/business logic
- Debugging with browser DevTools
- Organizing reusable JavaScript modules
- Git and GitHub workflow

---
## 📈 Development Progress

### ✅ Completed

- [x] Initial game board UI
- [x] React component structure
- [x] Player state management
- [x] Dice-based movement
- [x] Player position tracking
- [x] Multiplayer turn logic
- [x] Action Panel
- [x] Ore collection
- [x] Refinery conversion logic
- [x] End Turn functionality

### 🚧 In Progress

- [ ] Buying and selling system
- [ ] Additional game mechanics
- [ ] UI/UX improvements

### 🔮 Planned

- [ ] Backend/API integration
- [ ] Persistent game data
- [ ] Database integration
- [ ] Authentication
- [ ] Deployment

---
## 🚀 Future Plans

The long-term goal is to evolve Market Marauder from a frontend game prototype into a more complete application.

Planned improvements include:

- Backend/API integration
- Persistent game data
- Database integration
- Additional game mechanics
- Improved multiplayer functionality
- Authentication
- Deployment

--- 

## ▶️ How to Run

### 1. Clone the repository

```bash
git clone https://github.com/bhoomikasingh1825-png/Market-Maruder.git

### 2. Navigate to project
cd Market-Maruder

### 3. Install dependencies
npm install

### 4. Start the development server
npm run dev 
```

## 👩‍💻 Developer

**Bhoomika Singh**

Market Marauder is a hands-on learning and portfolio project that I am building from scratch.

The project is being developed incrementally, with each feature implemented to understand the underlying concepts rather than simply following a tutorial.