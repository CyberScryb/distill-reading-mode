# Distill - Zero-Cost Reading Mode Extension

A powerful Chrome extension that transforms cluttered web pages into clean, distraction-free reading experiences. Extract the main content, remove ads and clutter, and enjoy a beautiful reading interface with advanced features.

## Features

### Core Functionality
- **Smart Content Extraction** - Advanced algorithm identifies and extracts main article content
- **Noise Removal** - Automatically removes ads, sidebars, navigation, and other distractions
- **Beautiful UI** - Glassmorphic design with smooth animations

### Reading Experience
- **3 Themes** - Light, Dark, and Sepia modes
- **Text-to-Speech** - Listen to articles with built-in speech synthesis
- **Auto-Scroll** - Hands-free reading mode
- **Smart Highlights** - Automatically highlights key paragraphs
- **Reading Progress** - Visual progress bar at the top
- **Print Support** - Print-friendly formatting

### Content Analysis
- **Keyword Extraction** - Shows top keywords from the article
- **Reading Time** - Estimates how long it will take to read
- **Metadata Display** - Shows author, date, and featured image when available

### Customization
- **Font Size Control** - 4 size options (SM, Base, LG, XL)
- **Font Family Toggle** - Serif or Sans-serif
- **Adjustable Layout** - Optimized for readability

## Installation

### Prerequisites
- Node.js (v16 or higher)
- Chrome or Chromium-based browser

### Build the Extension

1. Install dependencies:
   ```bash
   npm install
   ```

2. Build the extension:
   ```bash
   npm run build
   ```

3. Load in Chrome:
   - Open `chrome://extensions`
   - Enable **Developer Mode** (toggle in top right)
   - Click **Load unpacked**
   - Select the `dist` folder from this project

## Usage

### Activating Distill Mode

1. Navigate to any article or blog post
2. Click the floating **"Distill Page"** button in the bottom right
3. The page will transform into a clean reading view

### Keyboard Shortcuts

| Key | Action |
|-----|--------|
| `ESC` | Close Distill mode |
| `T` | Toggle theme (Light → Dark → Sepia) |
| `S` | Start/Stop text-to-speech |
| `F` | Toggle focus scroll (auto-scroll) |
| `H` | Toggle smart highlights |
| `P` | Print the article |
| `?` | Show keyboard shortcuts help |

### UI Controls

The glass panel on the left side provides quick access to:
- **Close** - Exit Distill mode
- **Read Aloud** - Text-to-speech playback
- **Focus Scroll** - Auto-scroll at a comfortable pace
- **Smart Highlights** - Highlight important paragraphs
- **Theme Toggle** - Switch between color schemes
- **Font Size** - Adjust text size
- **Print** - Open print dialog
- **Help** - Show keyboard shortcuts

## How It Works

### Content Extraction Algorithm

Distill uses an enhanced density-based extraction algorithm:

1. **Node Scoring** - Analyzes article containers, calculating:
   - Word count
   - Paragraph count
   - Link density (lower is better)
   - Heading count

2. **Noise Filtering** - Removes common clutter:
   - Navigation elements
   - Sidebars and ads
   - Comment sections
   - Social share buttons

3. **Content Structuring** - Preserves:
   - Headings (H2, H3, H4)
   - Paragraphs
   - Blockquotes
   - Code blocks

4. **Metadata Extraction** - Gathers:
   - OpenGraph images
   - Twitter card images
   - Author information
   - Publication dates

## Technologies

- **React 19** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool and bundler
- **Shadow DOM** - Style isolation
- **Web Speech API** - Text-to-speech
- **Chrome Extensions API** - Browser integration

## Browser Compatibility

- Chrome 88+
- Edge 88+
- Brave
- Opera
- Any Chromium-based browser

## Privacy

Distill runs entirely locally in your browser. No data is sent to external servers. All content extraction and processing happens on your device.

## License

MIT License - Feel free to modify and distribute

## Credits

Built by Nate
