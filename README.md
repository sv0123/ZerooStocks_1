# Zeerostock Inventory Search - My Project!

Hey! This is my Inventory Search project for Zeerostock. It lets buyers search for surplus inventory from different suppliers. I built it with a backend API and a cool frontend UI.

## Tech Stack I Used 💻

**Frontend:**
- **React (Vite)** - for building the UI quickly
- **Lucide React** - for those nice looking icons
- **Vanilla CSS** - styled it myself! went for a cool glassmorphism look

**Backend:**
- **Node.js**
- **Express.js** - to make the API endpoints
- **CORS** - so the frontend can talk to the backend without issues

**Data:**
- Just using an in-memory array (`data.js`) for now to keep things simple.

---

## How to run this locally

### 1. Start the Backend API
First, you need to get the backend running:
1. Open up a terminal and go into the `api` folder: 
   ```bash
   cd api
   ```
2. Install the stuff it needs: 
   ```bash
   npm install
   ```
3. Run the server: 
   ```bash
   node server.js
   ```
   (It should start on `http://localhost:3001`! let me know if it doesn't)

### 2. Start the Frontend UI
Then, open another terminal window for the frontend:
1. Go into the `ui` folder: 
   ```bash
   cd ui
   ```
2. Install the packages: 
   ```bash
   npm install
   ```
3. Start the dev server: 
   ```bash
   npm run dev
   ```
   (It'll usually open on `http://localhost:5173`)

---

## How the Search Works 🔍
I made a `GET /search` API endpoint that takes a few query parameters and filters my inventory array:
- `q`: Does a text search on the item names (I made sure to use `.toLowerCase()` so case doesn't matter!).
- `category`: Exact match for the category, also case-insensitive.
- `minPrice` & `maxPrice`: Checks if the price is within this range. If someone types something that isn't a number, it just ignores that filter.

If you hit the endpoint without any queries, it just returns all the inventory.

## Future Improvements (if I have more time!)
Right now, it's pretty basic to try and get it working. If this was a real production app, here's what I'd want to add later:
- **Real Database:** Move from hardcoded arrays to something like PostgreSQL or MongoDB.
- **Pagination:** Instead of sending all results at once, send them in chunks (like 20 items per page) so it doesn't crash the browser with too much data.
- **Better Search:** Use something to do actual full-text search instead of just checking `.includes()`.

Hope you like it!
