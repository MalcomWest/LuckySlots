# 🎰 Lucky Slots
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-yellow?logo=javascript)
![JSX](https://img.shields.io/badge/JSX-React-blue)
![CSS](https://img.shields.io/badge/CSS3-Styling-1572B6?logo=css3)
![Parcel](https://img.shields.io/badge/Parcel-Bundler-orange).


**A fun, interactive slot machine game built with React.**

Test your luck, spin the reels, collect virtual credits, and keep track of your previous spins!

## ✨ Features

- 🎰 **Interactive Slot Machine** – Three animated reels with randomly generated symbols.
- 💰 **Virtual Balance** – Start with 500 virtual credits.
- 🏆 **Winning System** – Match symbols to earn virtual credits.
- 📜 **Spin History** – View your previous spins, wagers, and results.
- 💾 **Local Storage** – Balance and spin history persist after refreshing the page.
- 🎨 **Custom UI** – A dark green, cream, and terracotta color scheme.

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| React 19 | UI and component management |
| JavaScript | Game logic and functionality |
| CSS | Styling and layouts |
| HTML | Application structure |
| Parcel | Development server and bundler |
| Local Storage | Data persistence |

## 🎮 How to Play

1. Open Lucky Slots.
2. Enter the amount of virtual credits you want to wager.
3. Press the **SPIN** button.
4. Wait for all three reels to stop.
5. Check your result and updated balance.
6. View your previous spins in the history section.

### Winning Rules

| Result | Balance change |
|---|---|
| Three matching symbols | Adds 2× the wager |
| Two matching symbols | Adds 1.2× the wager |
| No matching symbols | Deducts the wager |

*Lucky Slots uses virtual credits only. No real money or real-money wagering is involved.*

## 🚀 Installation & Setup

### Prerequisites

- Node.js
- npm

### 1. Clone the repository

```bash
git clone https://github.com/MalcomWest/LuckySlots.git
```

### 2. Navigate to the project directory

```bash
cd LuckySlots
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm start
```

### 5. Build for production

```bash
npm run build
```

## 📁 Project Structure

```text
LuckySlots/
│
├── assets/
│   └── slots.png
│
├── src/
│   ├── App.jsx
│   │
│   ├── components/
│   │   ├── header.jsx
│   │   ├── body.jsx
│   │   ├── footer.jsx
│   │   ├── slots.jsx
│   │   └── history.jsx
│   │
│   └── style/
│       ├── style.css
│       ├── header.css
│       ├── body.css
│       └── slots.css
│
├── index.html
├── package.json
├── package-lock.json
└── README.md
```

## 🧠 What I Learned

Building this project helped me practice:

- React components and props.
- State management with `useState`.
- Side effects with `useEffect`.
- Prop drilling and sharing state between components.
- Rendering dynamic lists with `.map()`.
- Saving data with `localStorage`.
- JavaScript promises and asynchronous functions.
- CSS Flexbox and Grid.

## 👨‍💻 Author

**MalcomWest**

Built with ❤️ using React.

---

⭐ If you like this project, consider giving the repository a star!
