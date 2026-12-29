# SKY SMP — Season 3 Website

Playful Minecraft: Bedrock Edition (`1.26.70`) server website in a separate folder (IP & Port currently hidden as **Coming Soon**), styled to match the official **SKY SMP** logo (`#FD9301` → `#FF7F02`) with custom 3D voxel artwork and transparent PNG cutouts.

## Highlights
- Full-bleed **floating sky island** hero (`hero-island.jpg`) with Day / **starry Night** toggle
- Transparent cutout **official `SKY SMP` logo** (`sky-smp-logo.png`) + `SEASON 3` ribbon
- Transparent floating **Lucky Block** toy (`lucky-block.png`, `3` taps → spark burst + `+$` coin counter)
- Live **XP scroll bar** (`LVL 1 → LVL 30`, centered Minecraft-style above the bar)
- Opt-in **8-bit Web Audio SFX** toggle (muted by default)
- Tactile 3D voxel buttons & chunky **IP & Port Coming Soon** banner (flip `serverReady: true` in `app.js` on launch day to enable live copy + `minecraft://` deep link)
- Custom 3D illustrated **Mode Banners** (`mode-lobby.jpg`, `mode-survival.jpg`, `mode-pvp.jpg`)
- Authentic **Minecraft Chest/Hotbar** PvP Kit Viewer with custom pixel-vector SVG icons (`Warrior`, `Archer`, `Tank`, `Berserker` — synced with `PvpService.java`)
- Custom 3D **Dimension Gates** (`portal-overworld.jpg`, `portal-nether.jpg`, `portal-end.jpg`, `portal-vps.jpg`)
- Separate **`commands.html` Player Spellbook** page with deep links (`?cat=survival`), cost/cooldown tags, `/` search shortcut, and clear button
- **`store.html` (SKY STORE — Coming Soon)**: cosmetic-only / EULA-safe preview with local hype votes (`skysmp-wishes`)
- **`blog.html`** (Season 3 devlog), **`about.html`** (mission, tech stack, Crew & Contact Card), **`terms.html`**, **`privacy.html`**, and **`404.html`** (Void Rescue page)
- **SEO & Discovery**: `robots.txt`, `sitemap.xml`, `llms.txt`, canonical links, OpenGraph/Twitter Card metatags, and `JSON-LD` schema
- **6 Hidden Easter Eggs** (Konami Party Mode, Drop-Item Logo, Portal Knocker, Forbidden Command, `chriz3656` Owner Crown, and Grass Footer Creeper) tracked in a native `<dialog>` Secrets modal

## Updating the IP / Port
Edit `SITE_CONFIG` at the top of `app.js` (set `serverReady: true`, `host`, and `port`) and update the HTML labels when ready to launch. Make sure your DNS records point to your active server/tunnel/VPS!

## Preview Locally
Open `index.html` or run JDK 21's built-in static server:
```powershell
jwebserver -b 127.0.0.1 -p 4173
```

## Deploy (Zero Build Step)
Upload this folder straight to **Cloudflare Pages**, **Vercel**, **Netlify**, or **GitHub Pages**.

*Not an official Minecraft product. Not approved by or associated with Mojang or Microsoft.*
