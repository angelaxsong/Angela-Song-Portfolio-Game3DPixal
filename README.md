<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/drive/1xBXX9o7yCf9V-Ay10D2gVKKFeWqH3iSd

## Run Locally

### Prerequisites

- **Node.js**: Version 18.x or higher (Node.js 20.x LTS recommended)
- **npm**: Version 9.x or higher (bundled with Node.js)

Verify your installation:
```bash
node --version  # Should show v18.x.x or higher
npm --version   # Should show 9.x.x or higher
```

### Setup Steps

1. **Install dependencies:**
   ```bash
   npm install
   ```
   This will install all required packages and create the `node_modules/` directory.

2. **Configure environment variables:**
   - Copy `.env.example` to `.env.local` (if it doesn't exist):
     ```bash
     cp .env.example .env.local
     ```
   - Open `.env.local` and replace `your_gemini_api_key_here` with your actual Gemini API key
   - Get your API key from: [Google AI Studio](https://makersuite.google.com/app/apikey)
   - Note: `.env.local` is gitignored and will not be committed to the repository

3. **Verify installation (optional):**
   ```bash
   # Check installed dependencies
   npm list --depth=0
   
   # Verify TypeScript compilation
   npx tsc --noEmit
   ```

4. **Run the development server:**
   ```bash
   npm run dev
   ```
   The app will be available at `http://localhost:3000`

### Development Scripts

- `npm run dev` - Start development server with hot module replacement
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally

### Common Issues

**Port 3000 already in use:**
- Modify `vite.config.ts` to use a different port, or kill the process using port 3000

**Module not found errors:**
- Delete `node_modules/` and `package-lock.json`, then run `npm install` again

**Gemini API errors:**
- Verify `GEMINI_API_KEY` in `.env.local` is valid and has proper permissions

**TypeScript errors:**
- Run `npx tsc --noEmit` to check for type errors
- Ensure all dependencies are installed correctly
