# Quick Start Guide - Distill Extension

## Install in 3 Steps

### 1. Build the Extension
Open a terminal in this folder and run:
```bash
npm install
npm run build
```

### 2. Load in Chrome
1. Open Chrome and go to: `chrome://extensions`
2. Turn on **Developer Mode** (toggle switch in top-right corner)
3. Click **Load unpacked** button
4. Navigate to and select the `dist` folder inside this project

### 3. Try It Out!
1. Visit any article website (e.g., Medium, Wikipedia, blogs)
2. Look for the purple **"Distill Page"** button in the bottom-right corner
3. Click it to activate clean reading mode!

## Keyboard Shortcuts (When Active)

- **ESC** - Close reader
- **T** - Change theme (Light/Dark/Sepia)
- **S** - Text-to-speech
- **F** - Auto-scroll
- **H** - Highlight key points
- **P** - Print
- **?** - Show all shortcuts

## Tips for Best Results

- Works best on article pages, blog posts, and news sites
- The algorithm automatically finds the main content
- Use dark theme for comfortable night reading
- Try text-to-speech for hands-free reading
- Use auto-scroll to read without touching your mouse

## Troubleshooting

**Extension won't load?**
- Make sure you selected the `dist` folder, not the root folder
- Check that you ran `npm run build` successfully

**Content not extracting correctly?**
- Some sites have unusual layouts that may not extract perfectly
- Try clicking the distill button on a different page section
- Works best with standard article/blog layouts

**Keyboard shortcuts not working?**
- Make sure the Distill overlay is active (not just the trigger button)
- Check that you're not in an input field

## What's Next?

See INSTALL.md for full documentation and feature list!
