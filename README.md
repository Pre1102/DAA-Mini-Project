# Smart Flight Route Finder (DAA Mini Project)

This project is a full-stack application that finds the cheapest flight route between two cities given a maximum number of stops constraint, using the **Bellman-Ford Algorithm**.

## Features
- **Algorithm**: Bellman-Ford with $K$-stops constraint and path reconstruction.
- **Backend**: Node.js & Express API.
- **Frontend**: React (Vite) with a premium blue glassmorphism theme.
- **Map Integration**: Leaflet.js with animated airplane markers and dynamic polyline routes.
- **Data**: Static dataset of major global cities and flight routes.

## Folder Structure
```
/daa-mini-project
  /backend
    /data
      dataset.json      # Cities and flights data
    /utils
      bellmanFord.js    # Algorithm logic
    server.js           # Express server
    EXPLANATION.md      # Algorithm details
  /frontend
    /src
      /components       # React components
      App.jsx           # Main application logic
      index.css         # Styling
    package.json
```

## Steps to Run Locally

### 1. Prerequisites
- Node.js (v16 or higher)
- npm

### 2. Start the Backend
1. Open a terminal in the `backend` folder.
2. Run `npm install` (if not already done).
3. Run `node server.js`.
4. The server will start on `http://localhost:5000`.

### 3. Start the Frontend
1. Open a new terminal in the `frontend` folder.
2. Run `npm install`.
3. Run `npm run dev`.
4. Open the provided local URL (usually `http://localhost:5173`) in your browser.

## Using the App
1. Select a **Source City** and a **Destination City** from the dropdowns.
2. Specify the maximum number of **Stops (K)**.
3. Click "Calculate Cheapest Route".
4. View the minimum cost, the full path sequence, and see the animated flight on the map.
