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
| `PageDown` / `PageUp` | Pause-resume / rewind 5 s | Next / previous |
| `B` or `.` | Black screen | Black screen |
| `Tab`, `1`-`9` | Switch file | Switch file |
| Click / tap | Pause / resume | Next sentence |

## Projects

Texts and their settings are saved automatically as **projects** (list at the top of the setup screen): create, rename, delete, switch. *Export (JSON)* saves all projects to one file, *Import (JSON)* adds projects from such a file, so you can back up or move your scripts to another computer.

## Sections and cues

- `# Title` on its own line (or a Word heading) creates a **section**. Jump with `[` / `]` or open the list with `S` / the ☰ button. Titles can be shown or hidden on screen (credits mode); in other modes they are never shown.
- `[[pause 3]]` pauses for 3 seconds: scrolling stops when the mark reaches the reading line; in sentence/paragraph mode it adds 3 s after the previous item. The marks are never shown.

## Reading bar

In credits/teleprompter mode, *Reading bar* (1-3 lines) dims everything except the active lines.

## Subtitle export (SRT / VTT)

Buttons *SRT* and *VTT* (subtitle mode settings) export the current text as subtitles. Timing comes from the talk length (if set), otherwise the auto-advance interval, otherwise reading speed (15 characters/s); `[[pause N]]` marks add gaps.

## Languages

Georgian, English and Spanish are built in; use the switcher at the top of the setup screen. Each language is a separate file in [`lang/`](lang/README.md), so adding a new one is a copy-and-translate job.

## Files: Word, PowerPoint, PDF

Drop several files at once (`.docx`, `.pptx`, `.pdf`, `.txt`). They appear in a list under the text field; the selected one starts first.

- **Word / txt**: imported as text and shown in the current mode.
- **PowerPoint**: slide text and speaker notes are extracted (each slide becomes one block, ideal for paragraph mode). Slide images cannot be rendered in a browser; export the deck to PDF for that.
- **PDF**: pages slide by slowly as one document, or enable *page by page (slides)* to show one page per screen. Page range, width and color inversion are adjustable.
- **Switch during the show**: `Tab` / `Shift+Tab`, digits `1`-`9`, the ⇄ button, or the file bar at the top of the screen. Each file remembers where you stopped.

## Speaker clock

Enter the talk length in minutes (Time section). Scroll speed (credits, PDF) or the time per sentence/paragraph (proportional to its length) is calculated automatically, and a clock in the corner shows elapsed time and whether you are ahead or behind.

## Clicker and black screen

Presentation clickers work out of the box: `PageDown` = next sentence/slide (pause/resume while scrolling), `PageUp` = previous (rewind 5 s while scrolling). `B` or `.` toggles a black screen and pauses playback until you press it again.

## Install as an app (works offline)

When served over HTTPS (GitHub Pages) the page is installable: use the *Install* button on the setup screen or your browser's install icon. After the first visit the app works without internet. For guaranteed offline Word/PowerPoint/PDF import, put the four library files listed in [`vendor/README.txt`](vendor/README.txt) into the `vendor/` folder.

## Run it

**Online:** open the GitHub Pages link above.

**Locally:** download `index.html` and double-click it. It works offline.

## Deploy to GitHub Pages

1. Create a new public repository, for example `cueroll`.
2. Upload everything from this folder: `index.html`, `sw.js`, `manifest.webmanifest`, the three `icon-*.png` files, the `vendor/` and `lang/` folders and the READMEs (the main file must be named exactly `index.html`).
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
