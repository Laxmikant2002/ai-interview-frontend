# AI Interview Assistant - Client

Frontend for the AI Interview Assistant built with React, Vite, and Tailwind CSS.

## Features

- Topic selection (MERN, DSA, Frontend)
- Generate interview question from backend API (DB-first, AI fallback)
- Submit answer and get AI evaluation
- Structured feedback UI:
	- Score out of 10
	- Strengths list
	- Weaknesses list
	- Improvement suggestion
	- Collapsible ideal answer
- Retry flow with score delta tracking
- Progress history panel with recent attempts and average score
- Loading and error toasts
- Responsive layout tuned for mobile, tablet, and laptop

## Verified UI Flows

- Topic selection -> Generate question
- Write answer -> Evaluate answer
- Retry answer -> Re-evaluate with score delta
- Topic change -> Load progress history for selected topic
- Toast notifications for loading, success, and errors

## Tech Stack

- React 19
- Vite
- Axios
- Tailwind CSS

## Prerequisites

- Node.js 18+
- Running backend server on http://localhost:5000

## Install

```bash
npm install
```

## Run in Development

```bash
npm run dev
```

App runs on http://localhost:5173.

The Vite proxy forwards `/api/*` requests to `http://localhost:5000`.

## Build

```bash
npm run build
```

## Preview Production Build

```bash
npm run preview
```

## Project Structure

- `src/App.jsx` - Main interview flow UI and API calls
- `src/App.css` - Tailwind layers and custom animation styles
- `vite.config.js` - Dev server config and API proxy
