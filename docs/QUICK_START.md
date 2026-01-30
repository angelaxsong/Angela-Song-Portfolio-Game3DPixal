# Quick Start Guide

## 🚀 Get Running in 5 Minutes

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Start Development Server
```bash
npm run dev
```

### Step 3: Open Browser
Navigate to `http://localhost:5173` (or the port shown in terminal)

## 🎮 First Steps

### Open the System Console
1. Click **"MENU"** button in top-right navigation
2. Or press **ESC** key

### Try These Features

**EXPERIENCE Section:**
- Toggle "Pause Animations" to freeze all motion
- Click "Reset Camera View" to return to top

**MOTION Section:**
- Adjust the "Motion Intensity" slider
- Toggle "Enable 3D Rotation" to stop/start cube rotation

**SYSTEM Section:**
- Enable "Debug Mode" to unlock DEBUG section
- Check system status and build info

## 📁 Key Files

- `App.tsx` - Main application component
- `components/SystemConsole.tsx` - Settings menu
- `components/ThreeScene.tsx` - 3D background scene
- `contexts/SettingsContext.tsx` - Global settings state

## 🎨 Customization

### Change Colors
Edit Tailwind classes in components:
- Red: `#FF0000` or `bg-red-500`
- Black: `#000000` or `bg-black`

### Add New Section
1. Create component in `components/SystemConsole/`
2. Add to `SystemConsole.tsx` sections array
3. Add navigation button

### Modify 3D Scene
Edit `components/ThreeScene.tsx`:
- Change cube size: `BoxGeometry args={[0.4, 0.4, 0.4]}`
- Adjust rotation speed: `rotation.y += 0.005`
- Modify cube count: Change grid range in `positions` array

## 🐛 Common Issues

**Port already in use:**
```bash
# Kill process on port 5173
lsof -ti:5173 | xargs kill -9
```

**Module not found:**
```bash
rm -rf node_modules package-lock.json
npm install
```

**3D scene not showing:**
- Check browser console for WebGL errors
- Try a different browser
- Update graphics drivers

## 📚 Next Steps

- Read [README.md](../README.md) for full documentation
- Check [TECHNICAL.md](./TECHNICAL.md) for architecture details
- Explore components in `components/` directory

---

**Need Help?** Check the main README or technical documentation.
