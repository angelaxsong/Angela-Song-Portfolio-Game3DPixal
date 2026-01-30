# Technical Documentation

## Architecture Overview

### State Management

The application uses React Context API for global state management:

```typescript
// SettingsContext provides:
- settings: Settings (read-only state)
- updateSetting<K>(key: K, value: Settings[K]): void
- updateSettings(updates: Partial<Settings>): void
- resetSettings(): void
```

### Component Hierarchy

```
App
├── SettingsProvider (Context)
│   └── AppContent
│       ├── ThreeScene (z-50)
│       ├── Navigation (z-50)
│       ├── Main Content (z-10)
│       │   ├── Hero
│       │   ├── ProjectList
│       │   ├── ExperienceModeSection
│       │   └── RedBannerSection
│       ├── Footer (z-10)
│       ├── StudioAI (z-100)
│       └── SystemConsole (z-61)
```

### Z-Index Layering

- `z-0`: Background elements (SystemGrid, KineticBackground)
- `z-10`: Main UI content
- `z-50`: Navigation and 3D scene
- `z-60`: System Console backdrop
- `z-61`: System Console panel
- `z-100`: StudioAI floating helper

## Component APIs

### ThreeScene

```typescript
interface ThreeSceneProps {
  paused?: boolean;        // Default: false
  enableRotation?: boolean; // Default: true
}
```

**Behavior:**
- When `paused={true}`, `useFrame` hooks stop executing
- When `enableRotation={false}`, cube rotation stops
- Camera position: `[0, 0, 8]`, FOV: 45°

### SystemConsole

```typescript
interface SystemConsoleProps {
  isOpen: boolean;
  onClose: () => void;
}
```

**Keyboard Shortcuts:**
- `ESC` - Toggle menu open/closed
- `Ctrl+D` - Toggle debug mode (handled in SystemSection)

**State Management:**
- Uses `useSettings()` hook for all settings
- Uses `useScrollControl()` to manage scroll when open
- Active section state managed internally

### Settings Interface

```typescript
interface Settings {
  // EXPERIENCE
  animationsPaused: boolean;
  cameraReset: boolean;
  scrollStateReset: boolean;
  
  // AI MODE
  mode: 'ai-builder' | 'design' | 'system-view';
  
  // MOTION
  motionIntensity: number; // 0-1 range
  enable3DRotation: boolean;
  enableScrollScrub: boolean;
  enableHoverEffects: boolean;
  
  // DEBUG
  showGridOverlay: boolean;
  showSectionBounds: boolean;
  showScrollProgress: boolean;
  showFPSCounter: boolean;
  show3DObjectBounds: boolean;
  debugModeEnabled: boolean;
  
  // ACCESSIBILITY
  reduceMotion: boolean;
  increaseTextContrast: boolean;
  largeUIMode: boolean;
  disableParallax: boolean;
  
  // SYSTEM
  muteAudio: boolean;
  enableSystemSounds: boolean;
}
```

## Animation System

### GSAP Integration

GSAP is used for scroll-driven animations:

```typescript
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);
```

**Global Timeline Control:**
- `gsap.globalTimeline.pause()` - Pauses all animations
- `gsap.globalTimeline.resume()` - Resumes all animations
- Controlled via `useAnimationControl` hook

### ScrollTrigger Usage

Example ScrollTrigger setup:

```typescript
ScrollTrigger.create({
  trigger: elementRef.current,
  start: 'top top',
  end: 'bottom top',
  scrub: 1,
  onUpdate: (self) => {
    const progress = self.progress;
    // Update based on scroll progress
  }
});
```

## Three.js Scene Structure

### Canvas Setup

```typescript
<Canvas 
  camera={{ position: [0, 0, 8], fov: 45 }} 
  style={{ background: 'transparent' }}
>
  <AmbientLight intensity={0.5} />
  <PointLight position={[10, 10, 10]} />
  <SpotLight position={[-10, 10, 10]} angle={0.15} penumbra={1} />
  <FloatingPixels paused={paused} enableRotation={enableRotation} />
  <Environment preset="city" />
</Canvas>
```

### FloatingPixels Component

- Generates random cube positions in 3D grid
- Uses `useFrame` for continuous rotation
- Respects `paused` and `enableRotation` props
- Cube size: 0.4 units
- Material: White emissive with 0.2 intensity

## localStorage Schema

Settings are stored in localStorage with key: `portfolio_settings`

```json
{
  "animationsPaused": false,
  "mode": "ai-builder",
  "motionIntensity": 0.5,
  "enable3DRotation": true,
  "enableScrollScrub": true,
  "enableHoverEffects": true,
  "showGridOverlay": false,
  "showSectionBounds": false,
  "showScrollProgress": false,
  "showFPSCounter": false,
  "show3DObjectBounds": false,
  "debugModeEnabled": false,
  "reduceMotion": false,
  "increaseTextContrast": false,
  "largeUIMode": false,
  "disableParallax": false,
  "muteAudio": false,
  "enableSystemSounds": false
}
```

## Event Handlers

### Scroll Control

When System Console is open:
- `document.body.style.overflow = 'hidden'` - Prevents scrolling
- Scroll events are still captured but dampened
- Restored when menu closes

### Keyboard Events

```typescript
// ESC key handler
useEffect(() => {
  const handleEsc = (e: KeyboardEvent) => {
    if (e.key === 'Escape' && isOpen) {
      onClose();
    }
  };
  window.addEventListener('keydown', handleEsc);
  return () => window.removeEventListener('keydown', handleEsc);
}, [isOpen, onClose]);
```

## Performance Considerations

### Optimization Strategies

1. **useMemo** - Cube positions memoized in ThreeScene
2. **useRef** - Refs used for DOM/Three.js object references
3. **requestAnimationFrame** - Used for scroll-linked animations
4. **Passive Event Listeners** - Scroll listeners use `{ passive: true }`
5. **Conditional Rendering** - Debug components only render when enabled

### Rendering Performance

- 3D scene uses instanced rendering where possible
- Scroll animations use `will-change: transform` for GPU acceleration
- Menu backdrop uses `backdrop-filter` for blur effect
- Grid overlays use CSS background-image (no DOM elements)

## Browser Compatibility

### Supported Browsers

- Chrome/Edge: Latest 2 versions
- Firefox: Latest 2 versions
- Safari: Latest 2 versions

### Required Features

- WebGL 2.0 support (for Three.js)
- ES6+ JavaScript support
- CSS Grid and Flexbox
- localStorage API
- IntersectionObserver API

## Build Configuration

### Vite Configuration

```typescript
// vite.config.ts
export default defineConfig({
  plugins: [react()],
  // Additional config...
});
```

### TypeScript Configuration

- Strict mode enabled
- JSX: react-jsx
- Target: ES2020
- Module: ESNext

## Deployment

### Build Output

Production build creates:
- `dist/index.html` - Entry HTML file
- `dist/assets/` - Bundled JS/CSS files
- Static assets copied to `dist/`

### Environment Variables

- `VITE_GEMINI_API_KEY` - Optional, for AI features
- Must be prefixed with `VITE_` to be exposed to client

## Testing Considerations

### Manual Testing Checklist

- [ ] System Console opens/closes correctly
- [ ] Settings persist after page reload
- [ ] 3D scene renders on all browsers
- [ ] Scroll animations are smooth
- [ ] Menu is responsive on mobile
- [ ] Keyboard shortcuts work
- [ ] All settings controls function correctly

### Known Limitations

- Debug overlays (section bounds, FPS counter) not yet implemented
- Audio controls are placeholders for future features
- Some accessibility features need refinement
- Mobile performance may vary on older devices

## Future Enhancements

### Planned Features

1. **Debug Overlays**
   - Section bounds visualization
   - FPS counter display
   - Scroll progress indicator
   - 3D object bounds wireframes

2. **Audio System**
   - Background music
   - System sound effects
   - Audio controls in System Console

3. **Accessibility Improvements**
   - Screen reader support
   - Keyboard navigation
   - High contrast mode refinement

4. **Performance Monitoring**
   - Built-in performance metrics
   - Frame rate monitoring
   - Memory usage tracking

## Contributing

This is a private portfolio project. For questions or suggestions, please contact the author.

---

**Last Updated:** January 2026
