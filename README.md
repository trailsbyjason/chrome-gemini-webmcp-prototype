# Chrome + Gemini WebMCP Prototype

Interactive frontend prototype demonstrating **Gemini in the Chrome title bar** with **WebMCP tool execution** against Zoho Books and Zoho CRM product screens.

## Pages

| Route | Description |
|-------|-------------|
| `/` | Landing — links to both prototype pages |
| `/page1` | Browser chrome only (Gemini icon in title bar) |
| `/page2` | Gemini side panel + WebMCP flows (tabs, product screens) |

## Sample WebMCP flows (Page 2)

- **Show overdue invoices** → Zoho Books overdue list (`list-overdue-invoices`)
- **Create GST invoice for ABC Traders** → Zoho Books new invoice (`create-gst-invoice`)
- **New IT opportunity — ABC Manufacturing** → Zoho CRM create deal (`create-opportunity`)

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

Or serve without npm:

```bash
python3 -m http.server 3000
```

## Deploy to Vercel

### Option A — Vercel CLI

```bash
npm i -g vercel
vercel
```

Follow prompts. Production deploy:

```bash
vercel --prod
```

### Option B — GitHub + Vercel Dashboard

1. Push this repo to GitHub (see below).
2. Go to [vercel.com/new](https://vercel.com/new).
3. Import the repository.
4. Use these settings (auto-detected from `vercel.json`):
   - **Framework Preset:** Other
   - **Build Command:** *(empty)*
   - **Output Directory:** `.`
   - **Install Command:** `npm install`
5. Deploy.

No build step is required — static HTML, CSS, and JavaScript are served from the project root.

## Push to GitHub

```bash
git init
git add .
git commit -m "Add Chrome + Gemini WebMCP frontend prototype"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git push -u origin main
```

Replace `YOUR_USERNAME/YOUR_REPO` with your GitHub repository.

## Project structure

```
├── index.html          # Landing page
├── page1.html          # Browser chrome prototype
├── page2.html          # Gemini + WebMCP flows
├── css/styles.css      # All styles
├── js/
│   ├── app.js          # Chat & tab orchestration
│   ├── products.js     # Zoho Books / CRM screen templates
│   └── webmcp.js       # WebMCP flow definitions
├── vercel.json         # Vercel deployment config
├── package.json        # Local dev server
└── README.md
```

## References

- [WebMCP best practices](https://developer.chrome.com/docs/ai/webmcp/best-practices) — Chrome for Developers

## License

MIT
