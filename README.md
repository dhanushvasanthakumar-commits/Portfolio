# Dhanush Pandeti Vasantha Kumar — Portfolio

A responsive, static portfolio inspired by developer-terminal and agent-workspace interfaces. All professional content is drawn from Dhanush's supplied profile. No third-party portfolio content or assets are copied.

## Run locally (Windows)
Extract this folder, then double-click `index.html`. For a local web server, run:

```cmd
python -m http.server 8000
```

Open http://localhost:8000. No package installation, API key, backend or build is required.

## Publish
Create an empty GitHub repository (e.g. `Portfolio`). In this directory:

```cmd
git init
git add .
git commit -m "Add personal engineering portfolio"
git branch -M main
git remote add origin https://github.com/dhanushvasanthakumar-commits/Portfolio.git
git push -u origin main
```

In GitHub repository Settings → Pages, select Deploy from a branch, `main`, `/ (root)`, Save. Or import the repository into Vercel using the Other framework preset, no build command, and output directory `.`. No credentials are needed by the website itself.

## Features
- Terminal-inspired introduction, Bengaluru clock and simulated profile assembly replay.
- Experience timeline, education, professional contributions, leadership, awards and credentials.
- Six project case studies, category/search filters, linked repositories, conceptual vector diagrams.
- Searchable technology registry with project counts and skill-to-project filtering.
- Ctrl/Cmd+K command palette, local profile lookup assistant and quick navigation. The assistant is deterministic keyword-based retrieval, not an LLM; the replay is a visual simulation, not actual agent execution.
- Public, printable HTML résumé pages (phone number excluded).
- Responsive layout, keyboard navigation, reduced-motion support and no third-party runtime assets.

## Customize
Edit `data.js` for projects, experience, certifications and leadership; `index.html` for profile intro and contact; `style.css` for the visual theme; `app.js` for interactions. Public résumé HTML files can be replaced with approved public versions. The DP monogram is a placeholder for an optional profile picture.

## Publication review
The supplied external repository and certificate links are not independently verified. Review all public summaries of employer work for your employer's disclosure rules. No confidential slide decks, proprietary code, detailed internal architecture or private master document are distributed. The portfolio distinguishes original academic projects from reconstructed versions and later extensions; validation limitations are included in each relevant case study. No publication or patent is claimed. The exact executable count is not confirmed, so only the confirmed 12 components are stated. Illustrative diagrams are conceptual, not actual app screenshots.

## Validation
Chromium browser checks used an inline rendering of the HTML/CSS/JS because the test environment blocks file and loopback navigation. Tested desktop/mobile rendering, category and skill filters, project detail dialog, local assistant, replay, public resume text, and mobile overflow. No JavaScript runtime errors occurred. External links and actual hosting have not been tested.
