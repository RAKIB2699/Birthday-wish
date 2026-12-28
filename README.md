# 🎂 Interactive Birthday Wishing Website

<p align="center">
  A beautiful, romantic, and interactive birthday experience created to make someone's special day unforgettable. ❤️
</p>

<p align="center">
  <img src="./public/banner.png" alt="Birthday Website Preview" width="100%" />
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-19.2.0-61DAFB?logo=react&logoColor=black" />
  <img src="https://img.shields.io/badge/Vite-7.2.2-646CFF?logo=vite&logoColor=white" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-4.1.17-06B6D4?logo=tailwindcss&logoColor=white" />
  <img src="https://img.shields.io/badge/License-MIT-green.svg" />
</p>

---

## 🌸 About The Project

**Interactive Birthday Wishing Website** is a creative and personalized birthday surprise website designed to express love, happiness, and heartfelt emotions through interactive animations and beautiful visual experiences.

Instead of sending an ordinary birthday message, this website transforms birthday wishes into a memorable digital experience with animated cakes, floating hearts, interactive letters, 3D flip-book memories, and romantic visual effects.

The project combines modern web technologies with creative animations to deliver a delightful experience across desktop, tablet, and mobile devices.

## ✨ Key Features

- 🎂 **Animated Birthday Cake:** Beautiful cake and candle opening animation with glowing effects, birthday text reveal, and confetti.
- 💗 **Romantic Pink Theme:** Attractive rose-pink color palette with glassmorphism effects and floating heart animations.
- 📖 **Interactive 3D Flip Book:** A creative digital memory book featuring animated page transitions, photo frames, and personalized messages.
- 🖼️ **Memory Lane:** Interactive photo flipbook designed to showcase memorable moments and birthday wishes.
- 💌 **Interactive Love Letters:** An animated envelope with draggable love letter cards for a surprise experience.
- 📔 **Mini Diary:** A small diary-style popup containing additional heartfelt birthday messages.
- 🎉 **Confetti Effects:** Celebration animations that make the birthday experience more exciting.
- 📱 **Responsive Design:** Optimized layouts for desktop, tablet, and mobile devices.
- ✨ **Smooth Animations:** Beautiful transitions and interactive visual elements throughout the experience.

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| React.js | Frontend development |
| Vite | Development server and build tool |
| Tailwind CSS 4 | Styling and responsive layouts |
| JavaScript | Application functionality |
| React Icons | Icon integration |
| CSS3 | Custom animations and visual effects |
| React Router | Client-side routing |
| jQuery | DOM utilities |

## 🚀 Getting Started

Follow these instructions to run the project on your local machine.

### Prerequisites

Make sure you have installed:

- [Node.js](https://nodejs.org/)
- npm (comes with Node.js)
- [Git](https://git-scm.com/)

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Navigate to the Project Directory

```bash
cd birthday-wish
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start the Development Server

```bash
npm run dev
```

Open the local development URL in your browser:

```text
http://localhost:5173
```

## 📜 Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Starts the development server |
| `npm run build` | Creates an optimized production build |
| `npm run preview` | Previews the production build locally |
| `npm run lint` | Runs ESLint to check code quality |

## 🎨 Customization Guide

You can personalize the website by modifying the following files:

### 1. Personal Information

Update the birthday person's name and related information in:

- `src/pages/Home.jsx`
- `src/pages/Letter.jsx`
- `src/components/OpeningAnimation.jsx`
- `src/components/BookCanvas.jsx`

### 2. Birthday Messages

Customize the birthday wishes, romantic messages, and personal notes inside:

- `lettersData` in `src/pages/Letter.jsx`
- `src/components/BookCanvas.jsx`

### 3. Photos and Memories

Replace the existing photo with your preferred image:

```text
src/assets/photo_2026-12-29_00-00-22.jpg
```

Make sure the image reference in the source code matches the updated filename.

### 4. Design and Animations

You can modify the colors, animations, transitions, and other visual styles using the project's CSS and Tailwind CSS classes.

## 📦 Production Build

To generate the production-ready files, run:

```bash
npm run build
```

The optimized production files will be generated inside the `dist` directory.

To preview the production build:

```bash
npm run preview
```

## ☁️ Deployment

This project is configured for deployment on **Vercel**.

### Deploy Using Vercel

1. Push your project to GitHub.
2. Visit [Vercel](https://vercel.com/).
3. Import your GitHub repository.
4. Select Vite as the framework preset.
5. Set the build command to `npm run build`.
6. Set the output directory to `dist`.
7. Click **Deploy**.

The included `vercel.json` configuration handles client-side route rewrites.

## 📸 Project Preview

<p align="center">
  <img src="./public/banner.png" alt="Birthday Website Desktop Preview" width="100%" />
</p>

*Replace or add screenshots here to showcase the different sections of the website.*

## 💖 Credits & Acknowledgments

- **Designed & Edited by:** HXNI
- **Project Type:** Personal Birthday Surprise Website
- **Frontend:** React.js
- **Build Tool:** Vite
- **Styling:** Tailwind CSS and CSS3

Special thanks to the open-source community for providing amazing tools and libraries that make creative web development possible.

---

<p align="center">
  Made with ❤️, creativity, and lots of love.
</p>

<p align="center">
  <b>Every birthday deserves a little extra magic! 🎂✨</b>
</p>