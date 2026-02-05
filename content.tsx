

import React, { useEffect, useState, useCallback, useMemo, useRef } from 'react';
import ReactDOM from 'react-dom/client';
import { StorageKeys, DistillMode, DistilledContent, MessagePayload, UserPreferences } from './types';

declare const chrome: any;

const HOST_ID = 'distill-extension-root';

const STYLES = `
  :host {
    all: initial;
    font-family: 'Inter', -apple-system, system-ui, sans-serif;
    --distill-bg: #09090b;
    --distill-text: #a1a1aa;
    --distill-title: #fafafa;
    --distill-accent: #dc2626;
    --distill-accent-glow: rgba(220, 38, 38, 0.3);
    --distill-border: #27272a;
    --distill-glass: rgba(9, 9, 11, 0.9);
    --distill-shadow: 0 20px 40px -10px rgba(0,0,0,0.5);
  }

  :host([data-theme="dark"]) {
    --distill-bg: #000000;
    --distill-text: #71717a;
    --distill-title: #fafafa;
    --distill-accent: #ef4444;
    --distill-accent-glow: rgba(239, 68, 68, 0.4);
    --distill-border: #18181b;
    --distill-glass: rgba(0, 0, 0, 0.95);
  }

  :host([data-theme="sepia"]) {
    --distill-bg: #1c1917;
    --distill-text: #a8a29e;
    --distill-title: #fafaf9;
    --distill-accent: #b91c1c;
    --distill-accent-glow: rgba(185, 28, 28, 0.3);
    --distill-border: #292524;
    --distill-glass: rgba(28, 25, 23, 0.9);
  }

  .backdrop {
    position: fixed; top: 0; left: 0; width: 100vw; height: 100vh;
    background: var(--distill-bg); z-index: 2147483647;
    display: flex; flex-direction: column; overflow: hidden;
    opacity: 0; animation: fadeIn 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards;
  }
  @keyframes fadeIn { to { opacity: 1; } }

  .glass-rack {
    position: fixed; left: 24px; top: 50%; transform: translateY(-50%);
    background: var(--distill-glass); backdrop-filter: blur(20px);
    border: 1px solid var(--distill-border); padding: 8px;
    border-radius: 24px; display: flex; flex-direction: column; gap: 8px;
    box-shadow: var(--distill-shadow), 0 0 30px var(--distill-accent-glow); z-index: 100;
    transition: all 0.3s ease;
  }
  .glass-rack:hover { 
    padding: 12px; 
    transform: translateY(-50%) scale(1.02); 
    box-shadow: var(--distill-shadow), 0 0 50px var(--distill-accent-glow);
  }

  .tool-btn {
    width: 48px; height: 48px; border-radius: 16px; border: none;
    background: transparent; color: var(--distill-text); cursor: pointer;
    display: flex; align-items: center; justify-content: center;
    transition: all 0.2s; position: relative;
  }
  .tool-btn:hover { 
    background: var(--distill-accent); 
    color: white; 
    box-shadow: 0 0 20px var(--distill-accent-glow);
  }
  .tool-btn::after {
    content: attr(data-label); position: absolute; left: 60px; 
    background: var(--distill-accent); color: #fff; padding: 4px 8px; border-radius: 6px;
    font-size: 10px; opacity: 0; pointer-events: none; transition: 0.2s;
    white-space: nowrap; font-weight: 700;
    box-shadow: 0 0 15px var(--distill-accent-glow);
  }
  .tool-btn:hover::after { opacity: 1; transform: translateX(5px); }

  .scroll-container {
    flex: 1; overflow-y: auto; padding: 80px 20px;
    scroll-behavior: smooth;
  }

  .article-body {
    max-width: 720px; margin: 0 auto; line-height: 1.8;
  }

  .title { font-size: clamp(2rem, 5vw, 3.5rem); font-weight: 900; color: var(--distill-title); margin-bottom: 0.5rem; letter-spacing: -0.04em; }
  
  .topic-tag { 
    display: inline-block; background: rgba(220, 38, 38, 0.15); 
    padding: 4px 12px; border-radius: 99px; font-size: 11px; 
    font-weight: 800; color: var(--distill-accent); margin-right: 8px;
    text-transform: uppercase;
    border: 1px solid var(--distill-accent);
  }

  .reading-progress {
    position: fixed; top: 0; left: 0; height: 4px; background: var(--distill-accent);
    z-index: 200; transition: width 0.1s;
  }

  .pill-trigger {
    position: fixed; bottom: 32px; right: 32px;
    background: linear-gradient(135deg, #dc2626 0%, #b91c1c 100%); 
    color: white; padding: 12px 24px;
    border-radius: 99px; cursor: pointer; font-weight: 800;
    box-shadow: 0 10px 30px rgba(220, 38, 38, 0.4), 0 0 40px rgba(220, 38, 38, 0.2);
    z-index: 2147483646; display: flex; align-items: center; gap: 8px;
    transition: all 0.3s;
    border: 1px solid rgba(255, 255, 255, 0.1);
  }
  .pill-trigger:hover { 
    transform: translateY(-4px) scale(1.05); 
    box-shadow: 0 15px 40px rgba(220, 38, 38, 0.5), 0 0 60px rgba(220, 38, 38, 0.3);
  }

  .highlight-block {
    border-left: 3px solid var(--distill-accent);
    padding-left: 20px; margin-left: -23px;
    background: linear-gradient(to right, var(--distill-accent-glow), transparent);
  }

  .serif { font-family: 'Charter', 'Georgia', serif; }
  .sans { font-family: 'Inter', sans-serif; }
  .text-sm { font-size: 17px; }
  .text-base { font-size: 21px; }
  .text-lg { font-size: 25px; }
  .text-xl { font-size: 30px; }

  .help-overlay {
    position: fixed; top: 50%; left: 50%; transform: translate(-50%, -50%);
    background: var(--distill-glass); backdrop-filter: blur(30px);
    border: 1px solid var(--distill-accent); padding: 32px;
    border-radius: 24px; z-index: 300; min-width: 400px;
    box-shadow: var(--distill-shadow), 0 0 40px var(--distill-accent-glow);
  }
  .help-title {
    font-size: 1.5rem; font-weight: 800; margin-bottom: 1.5rem;
    color: var(--distill-title);
  }
  .help-item {
    display: flex; justify-content: space-between; margin-bottom: 0.8rem;
    font-size: 0.9rem;
  }
  .help-key {
    background: var(--distill-accent); padding: 4px 12px; border-radius: 8px;
    font-weight: 700; font-family: monospace; color: white;
    box-shadow: 0 0 10px var(--distill-accent-glow);
  }
`;

/**
 * Enhanced High-Performance Density Extraction Algorithm
 * Finds the "Main" node by calculating the ratio of words to children and links.
 * Now with better selector coverage and noise reduction.
 */
function extractMainContent(): DistilledContent {
  // Expanded selectors for better content detection
  const bodies = document.querySelectorAll('article, main, .content, .post-body, .article-body, .entry-content, .post-content, [role="main"], [itemprop="articleBody"]');
  let bestNode: HTMLElement | null = null;
  let maxScore = 0;

  const containers = bodies.length > 0 ? Array.from(bodies) : [document.body];

  // Remove common noise elements before scoring
  const noiseSelectors = 'nav, header, footer, aside, .sidebar, .menu, .ads, .advertisement, .social-share, .comments, #comments';

  containers.forEach(container => {
    const clone = (container as HTMLElement).cloneNode(true) as HTMLElement;
    // Remove noise
    clone.querySelectorAll(noiseSelectors).forEach(el => el.remove());

    const text = clone.innerText || '';
    const wordCount = text.split(/\s+/).filter(w => w.length > 0).length;
    const linkCount = clone.querySelectorAll('a').length;
    const pCount = clone.querySelectorAll('p').length;
    const headingCount = clone.querySelectorAll('h1, h2, h3, h4').length;

    // Enhanced scoring: prioritize word density, paragraphs, and headings
    const linkDensity = linkCount / (wordCount + 1);
    const score = (wordCount * (1 - linkDensity)) * (pCount + headingCount * 2);

    if (score > maxScore && wordCount > 100) { // Minimum 100 words
      maxScore = score;
      bestNode = container as HTMLElement;
    }
  });

  const node = bestNode || (document.body as HTMLElement);

  // Extract structured content with headings preserved
  const elements = Array.from(node.querySelectorAll('p, h2, h3, h4, blockquote, pre, code'))
    .filter(el => {
      const text = (el as HTMLElement).innerText?.trim() || '';
      return text.length > 20 || el.tagName.startsWith('H');
    });

  const pTags = elements.map(el => {
    const text = (el as HTMLElement).innerText.trim();
    // Add markers for headings so we can style them later
    if (el.tagName === 'H2') return `## ${text}`;
    if (el.tagName === 'H3') return `### ${text}`;
    if (el.tagName === 'H4') return `#### ${text}`;
    if (el.tagName === 'BLOCKQUOTE') return `> ${text}`;
    return text;
  });

  // Enhanced Keyword Analysis with better stop words
  const allText = pTags.join(' ').toLowerCase();
  const stopWords = new Set(['the', 'and', 'is', 'a', 'to', 'in', 'of', 'for', 'with', 'on', 'at', 'by', 'an', 'this', 'that', 'it', 'from', 'as', 'are', 'was', 'be', 'been', 'being', 'have', 'has', 'had', 'do', 'does', 'did', 'will', 'would', 'could', 'should', 'may', 'might', 'can', 'their', 'them', 'they', 'these', 'those', 'what', 'which', 'who', 'when', 'where', 'why', 'how']);
  const words = allText.match(/\b(\w{4,})\b/g) || [];
  const freqMap: Record<string, number> = {};
  words.forEach(w => {
    if (!stopWords.has(w)) freqMap[w] = (freqMap[w] || 0) + 1;
  });
  const keywords = Object.entries(freqMap)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6)
    .map(e => e[0]);

  const readingTime = Math.ceil(words.length / 225);

  // Try multiple meta tag sources for image
  const ogImage = document.querySelector('meta[property="og:image"]')?.getAttribute('content');
  const twitterImage = document.querySelector('meta[name="twitter:image"]')?.getAttribute('content');
  const firstImg = node.querySelector('img:not([width="1"]):not([height="1"])')?.getAttribute('src');

  return {
    title: (document.querySelector('h1') as HTMLElement)?.innerText || document.title,
    body: pTags.join('\n\n'),
    url: window.location.href,
    mode: 'article',
    readingTime,
    keywords,
    metadata: {
      image: ogImage || twitterImage || firstImg || undefined,
      author: document.querySelector('meta[name="author"]')?.getAttribute('content') || undefined,
      date: document.querySelector('meta[property="article:published_time"]')?.getAttribute('content') || undefined
    }
  };
}

const DistillOverlay: React.FC = () => {
  const [active, setActive] = useState(false);
  const [content, setContent] = useState<DistilledContent | null>(null);
  const [prefs, setPrefs] = useState<UserPreferences>({ 
    theme: 'light', fontSize: 'base', fontFamily: 'serif', 
    autoDistill: false, isHighlightEnabled: true, autoScrollSpeed: 0 
  });
  const [progress, setProgress] = useState(0);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [showHelp, setShowHelp] = useState(false);

  const scrollRef = useRef<HTMLDivElement>(null);
  const scrollRaf = useRef<number>(0);

  const distill = useCallback(() => {
    const data = extractMainContent();
    setContent(data);
    setActive(true);
  }, []);

  // Keyboard Shortcuts
  useEffect(() => {
    const handleKeys = (e: KeyboardEvent) => {
      if (!active) return;
      if (e.key === 'Escape') setActive(false);
      if (e.key === 't') setPrefs(p => ({...p, theme: p.theme === 'light' ? 'dark' : p.theme === 'dark' ? 'sepia' : 'light'}));
      if (e.key === 's') toggleSpeak();
      if (e.key === 'h') setPrefs(p => ({...p, isHighlightEnabled: !p.isHighlightEnabled}));
      if (e.key === 'f') setPrefs(p => ({...p, autoScrollSpeed: p.autoScrollSpeed > 0 ? 0 : 2}));
      if (e.key === 'p') window.print();
      if (e.key === '?') setShowHelp(!showHelp);
    };
    window.addEventListener('keydown', handleKeys);
    return () => window.removeEventListener('keydown', handleKeys);
  }, [active, content, showHelp]);

  // Auto-Scroll Logic
  useEffect(() => {
    if (prefs.autoScrollSpeed > 0 && active && scrollRef.current) {
      const step = () => {
        if (scrollRef.current) {
          scrollRef.current.scrollTop += prefs.autoScrollSpeed * 0.5;
          scrollRaf.current = requestAnimationFrame(step);
        }
      };
      scrollRaf.current = requestAnimationFrame(step);
    } else {
      cancelAnimationFrame(scrollRaf.current);
    }
    return () => cancelAnimationFrame(scrollRaf.current);
  }, [prefs.autoScrollSpeed, active]);

  const toggleSpeak = () => {
    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    } else if (content) {
      const utter = new SpeechSynthesisUtterance(content.body);
      utter.onend = () => setIsSpeaking(false);
      window.speechSynthesis.speak(utter);
      setIsSpeaking(true);
    }
  };

  const handleScroll = () => {
    if (!scrollRef.current) return;
    const { scrollTop, scrollHeight, clientHeight } = scrollRef.current;
    setProgress((scrollTop / (scrollHeight - clientHeight)) * 100);
  };

  if (!active) return (
    <div className="pill-trigger" onClick={distill}>
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M4 6h16M4 12h10M4 18h16"/></svg>
      Distill Page
    </div>
  );

  return (
    <div className="backdrop" data-theme={prefs.theme}>
      <div className="reading-progress" style={{ width: `${progress}%` }} />
      
      <aside className="glass-rack">
        <button className="tool-btn" onClick={() => setActive(false)} data-label="Close (ESC)">✕</button>
        <button className="tool-btn" onClick={toggleSpeak} data-label={isSpeaking ? "Stop Speaking" : "Read Aloud (S)"}>
          {isSpeaking ? '■' : '▶'}
        </button>
        <button className="tool-btn" onClick={() => setPrefs(p => ({...p, autoScrollSpeed: p.autoScrollSpeed === 0 ? 2 : 0}))} data-label="Focus Scroll (F)">
          {prefs.autoScrollSpeed > 0 ? '⏸' : '↓'}
        </button>
        <button className="tool-btn" onClick={() => setPrefs(p => ({...p, isHighlightEnabled: !p.isHighlightEnabled}))} data-label="Smart Highlights (H)">
          {prefs.isHighlightEnabled ? '★' : '☆'}
        </button>
        <div style={{ height: '1px', background: 'var(--distill-border)', margin: '4px 0' }} />
        <button className="tool-btn" onClick={() => setPrefs(p => ({...p, theme: p.theme === 'light' ? 'dark' : p.theme === 'dark' ? 'sepia' : 'light'}))} data-label="Theme (T)">◐</button>
        <button className="tool-btn" onClick={() => setPrefs(p => ({...p, fontSize: p.fontSize === 'base' ? 'lg' : p.fontSize === 'lg' ? 'sm' : 'base'}))} data-label="Font Size">A</button>
        <button className="tool-btn" onClick={() => window.print()} data-label="Print (P)">⎙</button>
        <button className="tool-btn" onClick={() => setShowHelp(!showHelp)} data-label="Help (?)">?</button>
      </aside>

      {showHelp && (
        <div className="help-overlay">
          <div className="help-title">Keyboard Shortcuts</div>
          <div className="help-item"><span>Close</span><span className="help-key">ESC</span></div>
          <div className="help-item"><span>Theme Toggle</span><span className="help-key">T</span></div>
          <div className="help-item"><span>Read Aloud</span><span className="help-key">S</span></div>
          <div className="help-item"><span>Focus Scroll</span><span className="help-key">F</span></div>
          <div className="help-item"><span>Highlights</span><span className="help-key">H</span></div>
          <div className="help-item"><span>Print</span><span className="help-key">P</span></div>
          <div className="help-item"><span>This Help</span><span className="help-key">?</span></div>
          <button onClick={() => setShowHelp(false)} style={{ marginTop: '1.5rem', width: '100%', padding: '12px', background: 'var(--distill-accent)', color: 'white', border: 'none', borderRadius: '12px', cursor: 'pointer', fontWeight: 700 }}>Close</button>
        </div>
      )}

      <main className="scroll-container" ref={scrollRef} onScroll={handleScroll}>
        <article className={`article-body ${prefs.fontFamily} text-${prefs.fontSize}`}>
          <div style={{ marginBottom: '2rem' }}>
            {content?.keywords.map(kw => <span key={kw} className="topic-tag">{kw}</span>)}
            <span style={{ fontSize: '11px', fontWeight: 900, opacity: 0.5, marginLeft: 'auto' }}>{content?.readingTime} MIN READ</span>
          </div>
          
          <h1 className="title">{content?.title}</h1>
          <p style={{ opacity: 0.6, fontSize: '0.9em', marginBottom: '3rem' }}>{new URL(content?.url || '').hostname}</p>
          
          {content?.metadata?.image && <img src={content.metadata.image} style={{ width: '100%', borderRadius: '24px', marginBottom: '4rem', boxShadow: 'var(--distill-shadow)' }} />}

          <div style={{ paddingBottom: '20vh' }}>
            {content?.body.split('\n\n').map((para, i) => {
              // Check for markdown-style headings
              if (para.startsWith('## ')) {
                return <h2 key={i} style={{ fontSize: '2rem', fontWeight: 800, marginTop: '3rem', marginBottom: '1rem', color: 'var(--distill-title)' }}>{para.substring(3)}</h2>;
              }
              if (para.startsWith('### ')) {
                return <h3 key={i} style={{ fontSize: '1.5rem', fontWeight: 700, marginTop: '2.5rem', marginBottom: '0.8rem', color: 'var(--distill-title)' }}>{para.substring(4)}</h3>;
              }
              if (para.startsWith('#### ')) {
                return <h4 key={i} style={{ fontSize: '1.25rem', fontWeight: 600, marginTop: '2rem', marginBottom: '0.6rem', color: 'var(--distill-title)' }}>{para.substring(5)}</h4>;
              }
              if (para.startsWith('> ')) {
                return <blockquote key={i} style={{ borderLeft: '4px solid var(--distill-accent)', paddingLeft: '1.5rem', fontStyle: 'italic', opacity: 0.9, marginBottom: '2rem', color: 'var(--distill-text)' }}>{para.substring(2)}</blockquote>;
              }

              const isKey = prefs.isHighlightEnabled && (para.length > 400 || para.toLowerCase().includes('important') || para.toLowerCase().includes('key') || para.toLowerCase().includes('note:'));
              return (
                <p key={i} className={isKey ? 'highlight-block' : ''} style={{ marginBottom: '2rem' }}>
                  {para}
                </p>
              );
            })}
          </div>
        </article>
      </main>
    </div>
  );
};

const mount = () => {
  if (document.getElementById(HOST_ID)) return;
  const host = document.createElement('div');
  host.id = HOST_ID;
  document.body.appendChild(host);
  const shadow = host.attachShadow({ mode: 'open' });
  const style = document.createElement('style');
  style.textContent = STYLES;
  shadow.appendChild(style);
  const root = document.createElement('div');
  shadow.appendChild(root);
  ReactDOM.createRoot(root).render(<DistillOverlay />);
};

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount);
else mount();
