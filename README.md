# Angela Song Portfolio - Game3DPixal

An immersive, game-inspired portfolio website featuring 3D pixelated scenes, scroll-driven animations, and an interactive System Console menu. Built with React, Three.js, and GSAP.

**Live Repository:** https://github.com/angelaxsong/Angela-Song-Portfolio-Game3DPixal

## 🎮 Features

### Core Features
- **3D Pixelated Scene** - Interactive Three.js background with floating pixelated cubes
- **Scroll-Driven Animations** - GSAP ScrollTrigger animations that respond to user scroll
- **System Console Menu** - Bruno-Simon-inspired pause/settings menu with functional controls
- **Experience Mode Section** - AI Builder Mode with ability cards and system aesthetics
- **Red Banner Section** - Bold typography section with system markings
- **Responsive Design** - Mobile-first design that works across all devices

### System Console Features
- **EXPERIENCE Controls** - Pause/resume animations, reset camera, restart experience
- **AI MODE Selection** - Switch between AI Builder, Design, and System View modes
- **MOTION Controls** - Adjust motion intensity, enable/disable 3D rotation and scroll effects
- **DEBUG Mode** - Advanced debugging tools (hidden by default)
- **ACCESSIBILITY Options** - Reduce motion, increase contrast, large UI mode
- **SYSTEM Info** - Build version, engine info, and system controls

## 🏗️ Architecture

### Tech Stack
- **React 19.2.4** - UI framework
- **TypeScript 5.8.2** - Type safety
- **Vite 6.2.0** - Build tool and dev server
- **Three.js 0.182.0** - 3D graphics
- **@react-three/fiber** - React renderer for Three.js
- **@react-three/drei** - Useful helpers for React Three Fiber
- **GSAP 3.14.2** - Animation library with ScrollTrigger
- **Tailwind CSS** - Utility-first CSS framework

### Project Structure
```
angela2026Port/
├── components/           # React components
│   ├── SystemConsole/   # System Console menu sections
│   ├── ThreeScene.tsx   # 3D pixelated scene
│   ├── Navigation.tsx   # Top navigation bar
│   ├── Hero.tsx         # Hero section
│   ├── ProjectList.tsx  # Project showcase
│   └── ...
├── contexts/            # React Context providers
│   └── SettingsContext.tsx  # Global settings state
├── hooks/               # Custom React hooks
│   ├── useAnimationControl.ts
│   ├── useScrollControl.ts
│   └── useThreeSceneControl.ts
├── services/            # External service integrations
│   └── gemini.ts        # Google Gemini AI integration
├── App.tsx              # Main application component
├── index.tsx            # Application entry point
└── index.html           # HTML template
```

## 🚀 Getting Started

### Prerequisites
- **Node.js**: Version 18.x or higher (Node.js 20.x LTS recommended)
- **npm**: Version 9.x or higher (bundled with Node.js)

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/angelaxsong/Angela-Song-Portfolio-Game3DPixal.git
   cd Angela-Song-Portfolio-Game3DPixal
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure environment variables (optional):**
   - Copy `.env.example` to `.env.local`
   - Add your Gemini API key if using AI features:
     ```env
     VITE_GEMINI_API_KEY=your_api_key_here
     ```

4. **Start development server:**
   ```bash
   npm run dev
   ```
   The app will be available at `http://localhost:5173` (or the port Vite assigns)

### Build for Production

```bash
npm run build
```

The production build will be in the `dist/` directory.

### Preview Production Build

```bash
npm run preview
```

## 📖 Usage Guide

### Opening the System Console

The System Console menu can be opened in two ways:
1. **Click the "MENU" button** in the top-right navigation
2. **Press ESC key** on your keyboard

### System Console Sections

#### EXPERIENCE
- **Pause Animations** - Freezes all GSAP timelines and animations
- **Resume Animations** - Resumes all paused animations
- **Reset Camera View** - Returns camera to default position
- **Reset Scroll State** - Scrolls page back to top
- **Restart Experience** - Reloads the entire page

#### AI MODE
Switch between different viewing modes:
- **AI BUILDER MODE** (default) - Shows abilities, system language, AI framing
- **DESIGN MODE** - Softer copy, less system noise
- **SYSTEM VIEW** - More grids, debug overlays, reduced narrative

#### MOTION
- **Motion Intensity Slider** - Adjust animation intensity (0-100%)
- **Enable 3D Rotation** - Toggle Three.js scene rotation
- **Enable Scroll Scrub** - Toggle scroll-driven animations
- **Enable Hover Effects** - Toggle hover-triggered animations

#### DEBUG (Hidden by Default)
Enable Debug Mode in the SYSTEM section to access:
- **Show Grid Overlay** - Display system grid overlay
- **Show Section Bounds** - Visual rectangles around sections
- **Show Scroll Progress** - Percentage indicator
- **Show FPS Counter** - Real-time frame rate display
- **Show 3D Object Bounds** - Wireframe boxes around 3D objects

#### ACCESSIBILITY
- **Reduce Motion** - Shortens animations, removes easing
- **Increase Text Contrast** - Adjusts text colors for better readability
- **Large UI Mode** - Scales UI text and hit targets
- **Disable Parallax** - Locks background motion

#### SYSTEM
- **System Status** - Shows ONLINE/OFFLINE status
- **Build Version** - Current build version
- **Engine Info** - THREE.JS + GSAP
- **Mute Audio** - Toggle audio (for future features)
- **Enable System Sounds** - Toggle system sounds
- **Reload Assets** - Refresh 3D models/textures
- **Enable Debug Mode** - Unlocks DEBUG section

### Closing the System Console

- Click **"▶ RESUME EXPERIENCE"** button at the bottom
- Press **ESC** key
- Click outside the menu panel (on the backdrop)

## 🎨 Component Documentation

### Core Components

#### `ThreeScene`
3D pixelated background scene with floating cubes.
- **Props:**
  - `paused?: boolean` - Pause scene animations
  - `enableRotation?: boolean` - Enable/disable cube rotation

#### `SystemConsole`
Main settings menu component.
- **Props:**
  - `isOpen: boolean` - Menu visibility state
  - `onClose: () => void` - Close handler

#### `Navigation`
Top navigation bar with menu trigger.
- **Props:**
  - `time: string` - Current time display
  - `onMenuClick: () => void` - Menu open handler

#### `ExperienceModeSection`
AI Builder Mode section with ability cards.
- **Props:**
  - `onVisibilityChange: (isVisible: boolean) => void` - Visibility callback

#### `RedBannerSection`
Red banner section with bold typography.
- **Props:**
  - `title?: string` - Section title (default: "DESIGN+DEVELOP")
  - `bodyText?: string[]` - Array of paragraph strings

### Settings Context

The `SettingsContext` provides global state management for all settings:
- Persists to `localStorage` automatically
- Accessible via `useSettings()` hook
- Settings are saved on every change

### Custom Hooks

#### `useAnimationControl(paused: boolean)`
Controls GSAP animations and scene state.
- Pauses/resumes global GSAP timeline
- Provides camera reset functionality
- Handles scroll state reset

#### `useScrollControl(menuOpen: boolean, disableParallax: boolean)`
Manages scroll behavior.
- Dampens scroll when menu is open
- Controls parallax effects

#### `useThreeSceneControl()`
Three.js scene utilities.
- Stores/retrieves camera positions
- Scene control helpers

## 🎯 Key Features Explained

### 3D Pixelated Scene
The background features floating pixelated cubes rendered with Three.js:
- Cubes are randomly positioned in a 3D grid
- Continuous rotation animation (can be paused via System Console)
- White emissive material for glowing effect
- Positioned at z-index 50 (above background, below UI)

### Scroll-Driven Animations
Several components respond to scroll:
- **KineticBackground** - Horizontal text movement based on scroll
- **ScrollControlledCubes** - 3D cubes that transform based on scroll position
- GSAP ScrollTrigger used for smooth, scrubbable animations

### System Console Menu
Inspired by Bruno Simon's portfolio, the menu:
- Overlays the 3D scene (scene remains visible)
- Provides real, functional controls (not decorative)
- Settings persist to localStorage
- Fully responsive design

## 🔧 Development

### Adding New Settings

1. Add property to `Settings` interface in `contexts/SettingsContext.tsx`
2. Add default value in `defaultSettings`
3. Create UI control in appropriate section component
4. Use `updateSetting()` hook to modify value

### Adding New Sections

1. Create new component in `components/SystemConsole/`
2. Import and add to `SystemConsole.tsx` sections array
3. Add case to `renderSection()` switch statement
4. Add navigation button in left column

### Styling Guidelines

- Use Tailwind CSS utility classes
- Follow existing design system:
  - `font-pixel` for headers (Silkscreen font)
  - `font-mono` for body text (Space Mono font)
  - Red (#FF0000) and black (#000000) color scheme
  - No rounded corners (rectangular design)
  - Uppercase labels with tight spacing

## 📝 Environment Variables

Create a `.env.local` file (not committed to git):

```env
VITE_GEMINI_API_KEY=your_gemini_api_key_here
```

Get your API key from [Google AI Studio](https://makersuite.google.com/app/apikey)

## 🐛 Troubleshooting

### Menu Not Opening
- Check browser console for errors
- Verify `onMenuClick` prop is passed to Navigation
- Ensure SystemConsole component is rendered in App.tsx

### 3D Scene Not Rendering
- Check browser console for WebGL errors
- Verify Three.js dependencies are installed
- Check z-index layering (scene should be z-[50])

### Settings Not Persisting
- Check browser localStorage permissions
- Verify SettingsContext is wrapping App component
- Check browser console for localStorage errors

### Scroll Animations Not Working
- Verify GSAP is installed (`npm list gsap`)
- Check ScrollTrigger is registered (`gsap.registerPlugin(ScrollTrigger)`)
- Ensure scroll containers have proper height

## 📄 License

This project is private and proprietary.

## 👤 Author

**Angela Song**
- Portfolio: https://github.com/angelaxsong/Angela-Song-Portfolio-Game3DPixal
- AI Product Designer

## 🙏 Acknowledgments

- Inspired by [Bruno Simon's portfolio](https://bruno-simon.com/)
- Design references from [Antoine Wodniack's portfolio](https://wodniack.dev/)
- Built with React, Three.js, and GSAP

---

**Version:** 1.0.0  
**Last Updated:** January 2026  
**Status:** Active Development
