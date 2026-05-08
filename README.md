# 🎬 ChillFlix

A modern cinematic streaming and movie discovery platform built with Next.js, inspired by premium OTT experiences like Netflix.

---

## ✨ Features

- 🔍 Real-time movie & TV show search
- 🎥 Beautiful cinematic UI with glassmorphism effects
- ⭐ IMDb ratings and movie metadata
- 🎬 Full movie details page
- 📺 Integrated streaming player
- ⚡ Fast and responsive performance
- 🎨 Smooth animations using Framer Motion
- 📱 Fully responsive on desktop, tablet, and mobile
- 🌙 Dark immersive Netflix-inspired design

---

## 🖼️ Preview

### Search Experience

- Instant search with debounce
- Beautiful movie grid
- Responsive layouts
- Live results

### Movie Details

- Full movie information
- Cast, director, genre, ratings
- IMDb integration
- Watch now experience

### Streaming

- Full-screen immersive player
- Clean minimal interface
- Easy navigation controls

---

## 🚀 Tech Stack

| Technology      | Usage           |
| --------------- | --------------- |
| Next.js 16      | React Framework |
| React 19        | UI Library      |
| TypeScript      | Type Safety     |
| Tailwind CSS v4 | Styling         |
| Framer Motion   | Animations      |
| Lucide React    | Icons           |
| OMDb API        | Movie Data      |

---

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### 📦 Installation

1. Clone the repository:

```bash
git clone <your-repo-url>
cd cinevault
```

2. Install dependencies:

```bash
npm install
```

3. Create a `.env.local` file in the root directory and add your OMDb API key:

```env
OMDB_API_KEY=your_api_key_here
```

4. Run the development server:

```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

## 🛠️ Tech Stack

- **Framework:** Next.js 15.2.6 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Animations:** Framer Motion
- **Icons:** Lucide React
- **API:** OMDb API

## 📁 Project Structure

```
chillflix/
├── app/                   # Next.js App Router
│   ├── api/               # API routes
│   │   └── movies/        # Movie search and details endpoints
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Home page
├── src/
│   ├── components/        # React components
│   │   ├── HomeSection.tsx
│   │   ├── MovieCard.tsx
│   │   ├── MovieDetails.tsx
│   │   ├── MoviePlayer.tsx
│   │   ├── MoviesGrid.tsx
│   │   ├── Navbar.tsx
│   │   └── SearchBar.tsx
│   └── lib/              # Utility functions
│       ├── movies.ts     # Movie API functions
│       └── types.ts      # TypeScript types
├── public/               # Static assets
└── tailwind.config.ts    # Tailwind configuration
```

## 📝 Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is open source and available under the MIT License.

## 🙏 Acknowledgments

- Movie data provided by [OMDb API](http://www.omdbapi.com/)
- Design inspired by Netflix

---
