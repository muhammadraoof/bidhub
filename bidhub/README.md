# 🚀 BidHub — Premium Auction Marketplace

A modern auction platform built with React 18, featuring real-time bidding, cosmic 3D animations, and a sleek glassmorphism dark UI.

![BidHub](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-5-646CFF?logo=vite&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3-38B2AC?logo=tailwind-css&logoColor=white)
![Three.js](https://img.shields.io/badge/Three.js-0.158-black?logo=three.js&logoColor=white)

---

## ✨ Features

- 🔐 **JWT-style Authentication** — simulated login/register flow
- 🎨 **Cosmic 3D Tunnel Animation** — Three.js powered background
- 🎯 **Real-time Bidding System** — place and track bids live
- ⏱️ **Live Countdown Timers** — per-auction countdown hooks
- 💫 **Glassmorphism UI** — modern frosted-glass design language
- 📱 **Fully Responsive** — mobile-first layout
- 👤 **User Profiles & Watchlist** — track your favourite auctions
- 📊 **Auction Statistics** — bids, views, and analytics
- 🌙 **Dark Theme** — deep dark colour palette throughout

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Frontend Framework | React 18 + Vite 5 |
| Styling | Tailwind CSS 3 |
| Animations | Framer Motion + Three.js (React Three Fiber) |
| Routing | React Router v6 |
| Icons | Lucide React |
| State Management | React Context API |

---

## 📁 Project Structure

```
bidhub/
├── public/                  # Static assets
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── Navbar.jsx
│   │   ├── AuctionCard.jsx
│   │   ├── Background.jsx
│   │   └── CosmicAnimation.jsx
│   ├── pages/               # Route-level page components
│   │   ├── Home.jsx
│   │   ├── Auth.jsx
│   │   ├── AuctionDetails.jsx
│   │   ├── CreateAuction.jsx
│   │   └── Profile.jsx
│   ├── context/             # React Context providers
│   │   └── AuctionContext.jsx
│   ├── hooks/               # Custom React hooks
│   │   └── useCountdown.js
│   ├── assets/              # Images, fonts, icons
│   ├── utils/               # Helper functions
│   ├── App.jsx              # Root component & routing
│   ├── main.jsx             # Entry point
│   └── index.css            # Global styles
├── index.html
├── vite.config.js
├── tailwind.config.cjs
├── postcss.config.cjs
└── package.json
```

---

## 📦 Getting Started

### Prerequisites

- Node.js ≥ 18
- npm ≥ 9

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/YOUR_USERNAME/bidhub.git
cd bidhub

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
npm run preview
```

---

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch: `git checkout -b feature/your-feature`
3. Commit your changes: `git commit -m 'feat: add your feature'`
4. Push to the branch: `git push origin feature/your-feature`
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License — see the [LICENSE](LICENSE) file for details.
