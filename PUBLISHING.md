# Publishing Guide - Quick Steps

## 📦 Package for Chrome Web Store

### Step 1: Create the Package
```powershell
# Run this from the project directory
.\package-for-store.ps1
```

This creates `distill-extension-v0.1.0.zip` ready for upload.

### Step 2: Upload to Chrome Web Store

1. **Register as Developer** (one-time $5 fee)
   - Go to: https://chrome.google.com/webstore/devconsole
   - Click "Get Started" and pay registration fee

2. **Upload Extension**
   - Click "New Item"
   - Upload `distill-extension-v0.1.0.zip`

3. **Fill Store Listing**
   - **Name:** Distill - Clean Reading Mode
   - **Description:** See CHROME_STORE_PREP.md for full text
   - **Category:** Productivity
   - **Language:** English

4. **Upload Screenshots** (REQUIRED - at least 1, recommended 3-5)
   - Size: 1280x800 or 640x400 pixels
   - Show the extension in action on real websites
   - Tips: Use different themes, show before/after

5. **Privacy Policy**
   - Link to your GitHub README or add:
   - "Distill does not collect, store, or transmit any user data."

6. **Submit for Review**
   - Usually approved in 1-3 business days
   - Check email for updates

---

## 🐙 Publish to GitHub

### Method 1: Command Line (Fast)

```bash
cd C:\claude\distill-extension

# Initialize Git
git init
git add .
git commit -m "Initial release - Distill reading mode extension"

# Create repo on GitHub first, then:
git remote add origin https://github.com/YOUR_USERNAME/distill-reading-mode.git
git branch -M main
git push -u origin main
```

### Method 2: GitHub Desktop (Easiest)

1. Download GitHub Desktop: https://desktop.github.com
2. File → Add Local Repository
3. Choose `C:\claude\distill-extension`
4. Click "Publish repository"
5. Set name: `distill-reading-mode`
6. Uncheck "Keep this code private" (or keep checked if you prefer)
7. Click "Publish Repository"

### Add Topics on GitHub

After publishing, add these topics to your repo for better discovery:
- `chrome-extension`
- `reading-mode`
- `reader-view`
- `distraction-free`
- `productivity`
- `typescript`
- `react`

---

## 📸 Creating Screenshots for Chrome Store

### What to Capture

1. **Before/After Comparison**
   - Split screen showing cluttered page vs clean Distill view

2. **Different Themes**
   - Light mode
   - Dark mode
   - Sepia mode

3. **Features in Action**
   - Show the toolbar
   - Highlight the keyboard shortcuts overlay (press ?)
   - Show reading progress bar

### Recommended Sites to Screenshot

- Medium article (very cluttered, shows dramatic improvement)
- Wikipedia article
- Any popular blog
- News website

### Tools

- **Windows:** Snipping Tool (Win + Shift + S)
- **Chrome DevTools:** Can resize viewport to exact dimensions
- **Online:** Use photopea.com to resize/crop to 1280x800

---

## 🎯 Post-Publication Checklist

### After Chrome Store Approval

- [ ] Share link on social media
- [ ] Post to Reddit (r/chrome, r/productivity)
- [ ] Share in developer communities
- [ ] Add Chrome Web Store badge to GitHub README

### After GitHub Publish

- [ ] Add a nice cover image to README
- [ ] Enable GitHub Pages for project site (optional)
- [ ] Create a release tag (v0.1.0)
- [ ] Star your own repo (why not!)

---

## 🔄 Updating After Initial Release

### For Chrome Web Store Updates

1. Update version in `manifest.json` (e.g., 0.1.0 → 0.1.1)
2. Rebuild: `npm run build`
3. Run: `.\package-for-store.ps1`
4. Upload new zip to Chrome Web Store dashboard
5. Submit for review (usually approved within 1 day)

### For GitHub Updates

```bash
git add .
git commit -m "Version 0.1.1 - Bug fixes and improvements"
git push
```

Create a release:
1. Go to GitHub repo → Releases → Create new release
2. Tag: `v0.1.1`
3. Title: `Version 0.1.1`
4. Description: List changes
5. Attach the Chrome Store zip file

---

## 📊 Success Metrics to Track

### Chrome Web Store
- Number of users
- Weekly active users
- Rating and reviews
- Uninstall rate

### GitHub
- Stars
- Forks
- Issues/feedback
- Pull requests

---

## 💡 Marketing Tips

1. **Create a landing page** (GitHub Pages is free)
2. **Record a demo video** (upload to YouTube)
3. **Write a blog post** about building it
4. **Post on Product Hunt** after you have some users
5. **Engage with users** - respond to reviews and issues

Good luck with your launch! 🚀
