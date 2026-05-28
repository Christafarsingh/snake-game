# Snake Neon - Retro Evolution Mobile App

A modern, high-performance, dark glassmorphic 2D Snake game designed for mobile viewports and built using pure HTML5, CSS3, and JavaScript modules. The game is optimized for Android device deployment, compiling to less than **100 KB** (far below the 10 MB budget).

## Features

- 🌟 **Modern Dark Cyberpunk UI**: Built with HTML/CSS glassmorphic cards, glowing neon animations, smooth panel transitions, and responsive viewport sizing.
- 🎮 **Mobile & Desktop Controls**: Tactile visual D-pad for mobile screen, responsive touch swiping gestures on canvas, and keyboard inputs (Arrow keys + WASD) for PC.
- 🔊 **Procedural Web Audio Engine**: Zero-asset audio footprints! SFX (chirps, crashes, level ups) and background chiptune loops are synthesized programmatically using Web Audio API oscillators.
- 📈 **Difficulty & Progression Modes**:
  - **Easy**: Slower pace, wall wrap-around enabled (death only on self-collisions).
  - **Medium**: Classic gameplay speeds, solid walls.
  - **Hard**: Rapid pace, solid walls, and randomized static obstacle blockades to avoid.
- 🏆 **Local Leaderboard**: Top 5 scores are stored dynamically using local storage.
- 💫 **Buttery Smooth VFX**: A particle spark system that generates food bites and death explosions rendering at a smooth 60fps.

---

## Local Development

### Prerequisite
Make sure you have [Node.js](https://nodejs.org) installed.

### Setup and Running
1. Open terminal inside the project directory:
   ```bash
   cd c:/Users/chris/game
   ```
2. Run the Vite development server:
   ```bash
   npm run dev
   ```
3. Open `http://localhost:3000` in your web browser.
   - Vite is configured to host on your local network. You can also view it on your mobile device by scanning the QR code or visiting `http://<your-pc-ip>:3000`.

---

## Android Packaging for Google Play Store (Capacitor)

We will use **Capacitor** (by Ionic), which wraps standard web applications into production-ready Android Studio projects.

### Step 1: Install Capacitor in Your Project
1. Compile the minified web bundle using Vite:
   ```bash
   npm run build
   ```
   This will create a `dist/` directory containing minified code.

2. Install Capacitor Core and CLI tools:
   ```bash
   npm install @capacitor/core
   npm install -D @capacitor/cli
   ```

3. Initialize Capacitor with your app name and package ID:
   ```bash
   npx cap init "Snake Neon" "com.retro.snakeneon" --web-dir=dist
   ```

### Step 2: Add Android Platform Integration
1. Install Android SDK libraries:
   ```bash
   npm install @capacitor/android
   ```
2. Add the Android folder to the project:
   ```bash
   npx cap add android
   ```

### Step 3: Synchronize Code and Build APK
1. Every time you modify your code in the future, run:
   ```bash
   npm run build
   npx cap sync
   ```
   This syncs the minified files into the Android project wrapper.

2. Open the project inside Android Studio:
   ```bash
   npx cap open android
   ```

### Step 4: Build Release in Android Studio
1. Inside Android Studio, wait for Gradle sync to complete.
2. Go to **Build** -> **Generate Signed Bundle / APK**.
3. Choose **Android App Bundle (AAB)** (required for Google Play uploads) or **APK** (for manual installation).
4. Create or load a keystore certificate key and click **Build**.
5. Your optimized under-10MB package will be built in `android/app/release/app-release.aab`!

---

## Technical Details (For Beginners)

- **`src/audio.js`**: Demonstrates scheduling oscillators (`osc.start` / `osc.stop`) and using envelope gain nodes (`gain.gain.exponentialRampToValueAtTime`) to generate chiptunes, retro lasers, and explosion rumbles without assets.
- **`src/game.js`**: Separates drawing and physics. Physics frames update at grid intervals (`this.speed` = 60ms-135ms) to tick coordinates, while canvas clearings and particle trajectory math render at 60fps on `requestAnimationFrame` for maximum smoothness.
- **`src/style.css`**: Uses custom CSS custom properties (variables) for neon theme palettes. Mobile layout fitting is ensured via `aspect-ratio` canvas boxes, ensuring screen-fit on tall or short aspect phone displays.
