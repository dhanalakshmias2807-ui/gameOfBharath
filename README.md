# Game of Bharath 🏰

> **Chronicles of Ancient Realms**: a web game that brings India's traditional board games to life.

Built for the **Smart India Hackathon (SIH)** under the **Toys & Games** theme.

### ▶️ [Play it online: dhanalakshmias2807-ui.github.io/gameOfBharath](https://dhanalakshmias2807-ui.github.io/gameOfBharath/)

Game of Bharath turns India's indigenous board games into an interactive digital experience. Players explore a map of India, unlock states, and play the traditional games of each region. Along the way they learn about the culture and the real materials these games were played with.

---

## 🎮 Features

- **Interactive map of India**: hover over states and click to enter a region. Each active state opens with an intro video.
- **Traditional games from each state**:

  | State | Games |
  |---|---|
  | **Karnataka** (Vijayanagara & Hoysala realm) | **Aliguli Mane**: a mancala-style pit-and-seed strategy game<br>**Chowkabara**: a cowrie-shell race game on a 5×5 board |
  | **Punjab** (Vedic rivers & warrior heritage) | **Chaupar / Pasha**: a cross-board race game played with 7 cowries<br>**Khaddi Khadda**: a 5×5 grid race game with a mandatory capture |

- **Play vs AI** with **Easy / Medium / Hard** difficulty, or **play with a friend** using custom player names.
- **Interactive tutorials**, which you can skip, for every game.
- **Educational pop-ups** about the real-world materials and cultural heritage of each game.
- **Persistent warrior score** saved across all regions.
- **Sound effects** made with the Web Audio API, with a sound on/off toggle.
- **Coming soon:** Rajasthan, Maharashtra and Tamil Nadu.

## 🛠️ Tech Stack

- **HTML5**: pages for the login portal, map and regions
- **CSS3**: custom themed styling and animations
- **JavaScript (vanilla)**: game engines, AI opponents, map interaction, score system and audio

## 📁 Project Structure

```
gameOfBharath/
├── index.html          # Login / portal entry
├── map.html            # Interactive political map of India
├── karnataka.html      # Karnataka region: Aliguli Mane & Chowkabara
├── punjab.html         # Punjab region: Chaupar & Khaddi Khadda
├── css/                # Stylesheets (login, map, region, game)
├── js/
│   ├── login.js        # Portal login logic
│   ├── map.js          # Map hover, routing & intro videos
│   ├── karnataka.js    # Karnataka game engines & AI
│   ├── punjab.js       # Punjab game engines & AI
│   ├── audio.js        # Web Audio sound effects
│   └── background.js   # Animated background
├── kar.mp4, pun.mp4    # State intro videos
└── *_path.txt, *.js    # Map path data helpers
```

## 🚀 How to Run

1. Download or clone this repository:
   ```bash
   git clone https://github.com/dhanalakshmias2807-ui/gameOfBharath.git
   ```
2. Open `index.html` in a web browser such as Chrome, Edge or Firefox.
3. Log in with the prototype credentials **`admin` / `admin`**.
4. Choose a state on the map and start playing.

No installation or server is needed. The game runs completely in the browser.

## 💡 Why this project?

Many traditional Indian board games are fading from everyday life. Game of Bharath aims to **preserve and popularise** them by making them fun, accessible and educational for a new generation, in line with the SIH Toys & Games theme of promoting Indian games and culture.

---

👩‍💻 **Dhanalakshmi A S**, BTech AI & ML, S-VYASA, Bengaluru
[GitHub](https://github.com/dhanalakshmias2807-ui) · [LinkedIn](https://www.linkedin.com/in/dhanalakshmi-as-410143378/)
