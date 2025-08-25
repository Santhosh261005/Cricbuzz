# Cricket Scoreboard Web Application 🏏
This is developed by Amja Maithili,IT-3,141

## 📌 Overview
This project is a **Cricket Scoreboard Web Application** built using **HTML, CSS, and JavaScript**.  
It simulates a real-time cricket match scoring system, allowing users to update runs, wickets, extras, and overs while tracking the scores of two players (Rahul and Rohit).

## 🎯 Features
- Displays team score in the format: `Runs/Wickets` (e.g., `50/2`)
- Shows individual player scores (Rahul and Rohit), with current striker highlighted
- Tracks overs in `overs.balls` format (e.g., `5.3 Overs`)
- Buttons for cricket events:
  - Runs: `1, 2, 3, 4, 6`
  - Wicket, LBW
  - Extras: Wide, No Ball, Free Hit, Bye, Leg Bye
- Automatic striker switching for odd runs
- “Switch Striker” button to toggle manually
- “Reset” button to reset the match

## 🛠️ Tech Stack
- **HTML5** – Structure  
- **CSS3** – Styling and responsiveness  
- **JavaScript (ES6)** – Functionality and DOM manipulation  

## 🚀 How to Run
1. Download/clone the project files.  
2. Open `index.html` in any modern browser (Chrome, Edge, Firefox).  
   - Or use **VS Code Live Server** / **XAMPP** to host locally.  
3. Start scoring by clicking buttons to simulate the match.  

## ✅ Assumptions
- Only two batsmen are considered (Rahul & Rohit). After a wicket, Rahul resets as the striker, and the same batsman comes at crease.  
- Maximum wickets = 10.  
- Free hit prevents wicket on the immediate next ball.  

## ✨ Learning Outcomes
- Built an interactive web app using vanilla **HTML, CSS, JS**  
- Learned DOM manipulation & event handling  
- Implemented cricket scoring rules programmatically  
