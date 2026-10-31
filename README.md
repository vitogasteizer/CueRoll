# CueRoll

**Credits roll, teleprompter and sentence-by-sentence subtitles in a single HTML file.**
No install, no server, no dependencies. Open it in a browser, paste your text and present.

[Live demo](https://YOUR-USERNAME.github.io/cueroll/) · [ქართული](README.ka.md)

Built for talks and projector use: bright, clean setup screen, distraction-free full-screen output.

## Features

**Two modes**
- **Credits / teleprompter**: smooth vertical scroll, 1–3 columns, optional guide line, speed 10–300 px/s.
- **Subtitles**: the text is shown sentence by sentence, the active one is highlighted, auto-advance (3/5/8/12 s) or manual.

**Editor**
- Rich text: bold, italic, underline, strikethrough, super/subscript, alignment, font family, font size, text and highlight colors.
- Paste from Word or the web; unsafe markup is stripped.
- Your text is saved automatically in the browser.
- **Live monitor** (16:9) shows exactly how the output will look, including a test animation.

**Look**
- Themes: dark, light, high contrast, sepia, night blue, or custom colors.
- Fonts: sans, serif, monospace (Georgian-friendly system fonts).
- Edge fade, text alignment, font size 14–140 px.

**Sentence effects**
- Entry: fade, slide, scale, typewriter, word by word, blur, up, down, flip, bounce, letter wave, karaoke fill. Speed: fast / normal / slow.
- Exit of the previous sentence: instant, quick fade, slow fade, slow rise.
- Soft glow on the active sentence and an animated "drawn" underline.

**Comfort**
- Countdown (3/5/10 s) before start and restart.
- Screen Wake Lock, so the display does not sleep during a talk.
- Starts in full screen, small auto-hiding control bar, keyboard shortcuts.

## Marking sentences manually

In subtitle mode sentences are detected automatically (`. ! ? …`). You can take control:

```
[This whole part is exactly one sentence, even if it has dots. And more.]
[Another sentence]  {private note: slow down here}
```

- `[ ... ]` marks one sentence. The brackets are never shown on screen.
- `{ ... }` is a private comment and is never shown.
- Setting **Sentence splitting → brackets only** hides everything outside `[ ]`, so you can keep notes in the same text.
- In credits mode brackets and comments are simply removed.

Tip: keep formatting inside a single `[ ]` simple. A sentence that spans several formatted pieces uses a fade entry effect.

## Keyboard and mouse

| Key | Credits mode | Subtitle mode |
|---|---|---|
| `Space` | Pause / resume | Pause auto-advance, or next if manual |
| `←` `→` | Slower / faster | Previous / next sentence |
| `R` | Restart | Restart |
| `F` | Full screen | Full screen |
| `Esc` | Back to setup | Back to setup |
| Click / tap | Pause / resume | Next sentence |

## Run it

**Online:** open the GitHub Pages link above.

**Locally:** download `index.html` and double-click it. It works offline.

## Deploy to GitHub Pages

1. Create a new public repository, for example `cueroll`.
2. Upload `index.html`, `README.md` and `README.ka.md` (the file must be named exactly `index.html`).
3. Open **Settings → Pages**.
4. Under **Build and deployment** choose **Deploy from a branch**, branch `main`, folder `/ (root)`, then **Save**.
5. After a minute the site is live at `https://YOUR-USERNAME.github.io/cueroll/`.
6. Replace `YOUR-USERNAME` in the demo link above with your GitHub username.

GitHub Pages serves over HTTPS, which Wake Lock and full screen need to work reliably.

## Browser support

Current Chrome, Edge, Firefox and Safari. Wake Lock is not available in older browsers; the app simply continues without it.

## Privacy

Everything runs in your browser. Nothing is uploaded; the text is stored only in your browser's local storage.

## License

MIT. See [LICENSE](LICENSE).
