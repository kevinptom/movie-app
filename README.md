# 🎬 CineSearch - Premium Movie Search & Watchlist Platform

CineSearch is a modern, responsive, and high-fidelity movie exploration application built using **React**, **React Router v7**, and **Vanilla CSS**. Designed with rich cinematic aesthetics, it features an obsidian dark theme, linear gradient borders, premium glassmorphism accents, hover-to-zoom cards, and shimmer loader skeletons.

The application includes a dual-mode integration: it runs out-of-the-box in **Offline Sandbox Mode** utilizing a preloaded high-fidelity mock database, and can be configured dynamically to **Live OMDb Mode** by pasting your custom OMDb API Key directly in the developer settings.

---

## ✨ Features

- **Dynamic Cinematic Hero Banner**: Shows a featured film (*Interstellar*) with a backdrop image overlay, custom star rating pills, and details action controls.
- **Dynamic Category Swapping**: Browse preloaded lists for *Avengers*, *Batman*, *Star Wars*, and *The Matrix* with smooth category pills.
- **Advanced Query Filters**: Collapsible filters panel to refine movie lists by Content Type (Movies, Series, or Episodes) and specific Release Years.
- **Live OMDb API Integration**: Connect to live movie servers. Search for any title and retrieve real-time metadata.
- **Dynamic In-App Settings**: Paste and manage your OMDb API Key in developer settings with automatic `localStorage` persistence.
- **Theatrical Details Page**: Cine-details split-screen layout with IMDb, Rotten Tomatoes, and Metacritic rating cards, plot synopsis, starring lists, crew info, country, box office revenue, and award badges.
- **Image Fallback System**: Stateful `onError` recovery handlers that automatically replace missing or CORS-blocked CDN poster images with beautiful Unsplash movie placeholders.
- **Persistent Watchlist**: Bookmark movies from the home grid, search results, or detail pages. Custom watchlist items are saved persistently in `localStorage`.
- **Responsive Layout**: Designed from the ground up for desktop, tablet, and mobile screens.

---

## 🛠️ Technology Stack

- **Framework**: [Vite](https://vite.dev/) + [React 19](https://react.dev/)
- **Routing**: [React Router DOM v7](https://reactrouter.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Styling**: Vanilla CSS (CSS Variables, Flexbox, CSS Grid, Keyframe Animations)
- **Database**: Local Storage (Watchlist & Config Persistence)

---

## 📂 Project Directory Structure

```text
movie-app/
├── index.html            # Main HTML entry & Google Fonts loader (Outfit & Inter)
├── package.json          # Node packages & script execution commands
├── src/
│   ├── main.jsx          # App mount entry point (injects Browser Router)
│   ├── App.jsx           # Routing definition, layout, and global storage state
│   ├── App.css           # Layout wrappers & fade animations
│   ├── index.css         # Global design system (CSS variables, reset, grids, scrollbars, shimmers)
│   ├── components/       # Custom React layout blocks
│   │   ├── Navbar.jsx        # Glassmorphic header with search bar, status badges, & settings trigger
│   │   ├── Navbar.css        # Navbar styles & status animations
│   │   ├── HomeFeed.jsx      # Homepage containing featured hero, category pills, & filters
│   │   ├── HomeFeed.css      # Hero background banner, filters pane, & explore grids
│   │   ├── SearchFeed.jsx    # Handles navbar searches & displays results
│   │   ├── SearchFeed.css    # Query text highlight & search styles
│   │   ├── MovieGrid.jsx     # Controls loading shimmer grid mapping & empty states
│   │   ├── MovieGrid.css     # Shimmer skeleton loaders & no-results layouts
│   │   ├── MovieCard.jsx     # Individual card tiles with hover effects & quick watchlist actions
│   │   ├── MovieCard.css     # Scale transitions & watchlist overlay buttons
│   │   ├── MovieDetails.jsx  # Cinematic detail matrices & ratings cards
│   │   ├── MovieDetails.css  # Background blur layouts & theatrical details structures
│   │   ├── Watchlist.jsx     # Lists user-bookmarked items
│   │   ├── Watchlist.css     # Watchlist header & empty bookmark styling
│   │   ├── SettingsModal.jsx # Overlay settings panel for custom API keys
│   │   └── SettingsModal.css # Slider switches & alert banner layouts
│   └── utils/            # Helper services
│       ├── apiService.js     # Unified fetch router switching between mock and OMDb API
│       └── mockData.js       # Offline sandbox metadata records (Plot, Ratings, Cast, Box Office)
```

---

## 🚀 Getting Started

### Prerequisites

Make sure you have [Node.js](https://nodejs.org/) installed (v18+ recommended) along with `npm`.

### Installation

1. Navigate to the project directory:
   ```bash
   cd C:\Users\lenovo\.gemini\antigravity-ide\scratch\movie-app
   ```
2. Install package dependencies:
   ```bash
   npm install
   ```

### Running Locally

To boot up the development server:
```bash
npm run dev
```
The application will start on an available port (typically `http://localhost:5173/` or `http://localhost:5174/`).

### Configuration (Optional OMDb API Key)

* CineSearch runs in **Sandbox Mode** automatically.
* To search beyond the preloaded mock database, click the **Settings** gear icon in the navbar.
* Uncheck **Offline Sandbox Mode**, paste your OMDb API Key, and click **Save Configuration**.
* Alternatively, you can create a `.env` file in the project root:
  ```env
  VITE_OMDB_API_KEY=your_omdb_key_here
  ```

---

## 🧪 Quality Standards

### Linting Check
The codebase enforces strict, warning-free formatting:
```bash
npm run lint
```
**Result**: `Found 0 warnings and 0 errors.`
