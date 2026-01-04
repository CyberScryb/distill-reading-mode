# Chrome Web Store Submission Checklist

## Required Assets

### 1. Screenshots (REQUIRED)
You need at least **1 screenshot**, recommended **3-5**:
- **Size:** 1280x800 or 640x400 pixels
- **Format:** PNG or JPEG
- **Content:** Show the extension in action

**How to create:**
1. Install the extension in Chrome
2. Go to any article (try Medium, Wikipedia, or a blog)
3. Click "Distill Page" button
4. Take screenshots showing:
   - The clean reading view
   - Different themes (light, dark, sepia)
   - The toolbar/controls
   - Before/after comparison

Use Windows Snipping Tool or Snip & Sketch (Win + Shift + S)

### 2. Promotional Images (OPTIONAL but recommended)

**Small Tile** (440x280 pixels):
- Used in Chrome Web Store listings
- Show app icon + short tagline

**Large Tile** (920x680 pixels):
- Featured promotions
- More detailed showcase

**Marquee** (1400x560 pixels):
- Homepage features (if selected)
- Professional banner-style image

### 3. Store Listing Text

**Name:** Distill - Clean Reading Mode

**Summary (132 chars max):**
"Transform cluttered web pages into clean, distraction-free reading. Remove ads, customize themes, text-to-speech."

**Description:**
```
Transform any web page into a beautiful, distraction-free reading experience.

🎯 KEY FEATURES

✨ Smart Content Extraction
• Advanced algorithm identifies main article content
• Automatically removes ads, sidebars, and clutter
• Works on blogs, news sites, Medium, Wikipedia, and more

🎨 Beautiful Themes
• Light mode for daytime reading
• Dark mode for comfortable night reading
• Sepia mode for reduced eye strain

🔊 Text-to-Speech
• Listen to articles hands-free
• Natural voice synthesis
• Perfect for multitasking

⚡ Power User Features
• Auto-scroll mode for hands-free reading
• Smart highlighting of key paragraphs
• Reading time estimation
• Keyword extraction
• Print-optimized formatting

⌨️ Keyboard Shortcuts
• ESC - Close reader
• T - Toggle themes
• S - Text-to-speech
• F - Auto-scroll
• H - Toggle highlights
• P - Print
• ? - Show all shortcuts

🔒 Privacy First
• 100% local processing
• No data sent to external servers
• No tracking or analytics
• Open source

🎯 Perfect For
• Reading blog posts and articles
• Research and studying
• Saving articles for later
• Accessibility needs
• Reducing digital eye strain

Just click the "Distill Page" button on any article to transform it into a clean, focused reading experience!
```

**Category:** Productivity

**Language:** English

## Pre-Submission Steps

### 1. Update manifest.json version
- Current: `"version": "0.1.0"`
- Recommended: Keep for initial launch

### 2. Add Privacy Policy (REQUIRED if you collect data)
Since Distill doesn't collect any data, you can use a simple statement:

**Privacy Policy:**
"Distill does not collect, store, or transmit any user data. All processing happens locally in your browser."

You can host this on GitHub Pages or in your repo README.

### 3. Test thoroughly
- [ ] Test on multiple websites
- [ ] Verify all keyboard shortcuts work
- [ ] Check all themes display correctly
- [ ] Test text-to-speech
- [ ] Verify print functionality
- [ ] Test on different Chrome versions (if possible)

### 4. Create a video demo (OPTIONAL)
- 30-60 seconds showing the extension in action
- Upload to YouTube as unlisted
- Include in store listing

## Submission Process

### One-Time Developer Registration
1. Go to: https://chrome.google.com/webstore/devconsole
2. Pay **$5 one-time registration fee**
3. Accept developer agreement

### Upload Extension
1. Click "New Item"
2. Upload the **dist.zip** file (create it first - see below)
3. Fill in store listing information
4. Upload screenshots
5. Set pricing (Free)
6. Choose distribution (Public)
7. Submit for review

### Create dist.zip
```bash
# From the project root
cd dist
# On Windows, right-click dist folder → Send to → Compressed (zipped) folder
# Or use PowerShell:
Compress-Archive -Path * -DestinationPath ..\distill-extension.zip
```

## Review Timeline
- **First review:** Usually 1-3 business days
- **Updates:** Usually within 1 day
- Check your email for any feedback

## Post-Publication

### Monitor
- Check reviews and ratings
- Respond to user feedback
- Track installation numbers

### Updates
To push updates:
1. Update version in manifest.json (e.g., 0.1.0 → 0.1.1)
2. Rebuild: `npm run build`
3. Create new zip from dist folder
4. Upload to developer console
5. Submit for review

## Common Rejection Reasons

❌ Missing screenshots
❌ Poor description
❌ Broken functionality
❌ Missing privacy policy (if data is collected)
❌ Icon issues (make sure all sizes are included)
❌ Permissions not justified

Since Distill is well-built and privacy-focused, you should have no issues!

## Need Help?

Chrome Web Store Help: https://developer.chrome.com/docs/webstore/
