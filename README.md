# Anshu Raj — Data Science & ML Portfolio

A zero-build, static portfolio website styled with an **Editorial Obsidian Bento** layout (dark mode default + light paper mode toggle), ready to host directly on **GitHub Pages**.

## Files
- `index.html` — Semantic page structure, hero bento, projects, interactive ML workflow, skills, journey, contact, modal, and command palette (`Ctrl+K`)
- `styles.css` — Design tokens, dark/light themes, bento grid, animations, and responsive breakpoints
- `script.js` — Easy-to-edit `PORTFOLIO_CONFIG` links, project modal details, workflow switcher, filters, live IST clock, clipboard copy, and `Ctrl+K` command palette
- `.nojekyll` — Ensures GitHub Pages serves static files directly without Jekyll processing

## Customize Your Links
Open `script.js` and edit the `PORTFOLIO_CONFIG` object at the top:

```js
const PORTFOLIO_CONFIG = {
  name: "Anshu Raj",
  email: "anshuraj3570@gmail.com",
  phone: "+91-7461854374",
  links: {
    github: "https://github.com/YOUR_USERNAME",
    linkedin: "https://www.linkedin.com/in/YOUR_PROFILE",
  },
  projectRepos: {
    cardioai: "https://github.com/YOUR_USERNAME/cardioai",
    houseprice: "https://github.com/YOUR_USERNAME/house-price-prediction",
    fakenews: "https://github.com/YOUR_USERNAME/fake-news-detection",
  },
};
```

## Host on GitHub Pages
1. Create a new public repository on GitHub (for a personal root URL `https://<username>.github.io`, name the repo `<username>.github.io`; or any repo name like `portfolio` for `https://<username>.github.io/portfolio/`).
2. Upload `index.html`, `styles.css`, `script.js`, `.nojekyll`, and `README.md` to the repository root — or push via Git:
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio site"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
   git push -u origin main
   ```
3. In your GitHub repo, go to **Settings → Pages**.
4. Under **Build and deployment**, set **Source** to **Deploy from a branch**, pick **main** and **/ (root)**, then click **Save**.
5. After 1–2 minutes, your site will be live at the URL shown on the Pages settings screen.

## Local Preview
You can double-click `index.html` directly, or serve it locally with Python:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`.
