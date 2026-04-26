🚀 TypeScript Task Analyzer (Day 1)

A beginner-friendly backend project built with TypeScript + Node.js that analyzes tasks, identifies stale ones, groups them by users, and generates a structured report.

📌 Project Overview

This project simulates a simplified version of a task tracking system (like Jira).
It helps identify tasks that have been pending for too long and organizes them for better visibility.

🎯 Features
✅ Filter tasks pending for more than 7 days
👤 Group tasks by assigned user
📊 Generate a readable report
⚙️ Modular TypeScript architecture
🧠 Strong use of TypeScript types & interfaces
🛠️ Tech Stack
TypeScript
Node.js
ts-node
📂 Project Structure
src/
│── index.ts                 # Entry point
│
├── types/
│   └── index.ts             # Type definitions
│
├── services/
│   ├── taskAnalyzer.ts      # Core logic
│   └── reportGenerator.ts   # Report generation
│
├── utils/
│   └── dateHelper.ts        # Date calculations
│
└── mockData/
    └── tasks.ts             # Mock task data
⚙️ Setup & Installation
1️⃣ Clone the repository
git clone https://github.com/KARTHIKEYAN124/ts-day1-task-analyzer.git
cd ts-day1-task-analyzer
2️⃣ Install dependencies
npm install
3️⃣ Run the project
npx ts-node src/index.ts
📊 Example Output
🚀 Starting Task Analyzer...

📊 TASK REPORT

👤 Karthik
Tasks: 2
 - T1: Fix login bug
 - T3: Write API

✅ Done
🧠 Learning Outcomes

This project helped me understand:

TypeScript project setup
Interfaces & type safety
Data filtering & grouping
Modular code structure
Basic backend logic design
Git & GitHub workflow
🚀 Future Improvements
Add sorting & aggregation
Calculate average task age
Add logging system
Integrate with real APIs
Convert into REST API (Express.js)
