<div align="center">

# Medical Imaging Atlas

**See beyond the surface.**

A personal learning project connecting the science, medicine, and engineering behind medical imaging.

**10 connected fields · 64 introductory topics · One shared curiosity**

[Explore the content](#inside-the-atlas) · [Run locally](#run-locally) · [Make it yours](#make-it-yours) · [Publish](#publish-with-github-pages)

![Medical Imaging Atlas: a dark, cinematic homepage with an original layered signal illustration](docs/site-preview.png)

</div>

## Why this website exists

Medical imaging sits at the intersection of many disciplines. Understanding a scan means understanding more than an image: it involves physical interactions, living tissues, electronic measurements, software, and the systems that bring them together.

This website turns my medical imaging study agenda into an organized **learning atlas**. It gives me a place to start, a way to connect subjects, and a foundation I can expand as I learn.

I can use it to:

- **Plan my learning** by browsing a clear map of the field.
- **Revisit the basics** through short explanations and imaging connections.
- **Find reliable starting points** in foundational textbooks and professional organizations.
- **Build a future portfolio** by adding my own notes, experiments, and projects over time.
- **Practice web development** while working on a subject I care about.

This first version is an introductory guide, not a complete curriculum or a collection of finished research projects.

## Inside the atlas

Each field has its own linkable page, an introduction, a topic index, explanations, a learning takeaway, and connections to related fields.

| Field | Topics | What you will find |
| :--- | :---: | :--- |
| **01 / The foundations** | 3 | The three textbooks in the original agenda: imaging physics, engineering, and signals and systems |
| **02 / Physics & mathematics** | 7 | Mechanics, electromagnetism, quantum and radiation physics, acoustics, thermodynamics, and mathematics |
| **03 / Chemistry** | 5 | General, physical, and analytical chemistry; radiochemistry; contrast media |
| **04 / Biology** | 6 | Biology, anatomy, physiology, histology, pathology and cancer biology, and biophysics |
| **05 / Medicine** | 5 | Radiology, modality-specific medicine, clinical guidelines, workflow, and imaging research |
| **06 / Electronics & electrotechnology** | 8 | Circuits, digital systems, signal processing, instrumentation, detectors, power, and shielding |
| **07 / Programming & computation** | 8 | Programming, numerical methods, processing, reconstruction, computer vision, AI, formats, and datasets |
| **08 / Mechanics, materials & manufacturing** | 10 | Mechanics, design, materials, cooling, fluids, acoustics, manufacturing, simulation, equipment, and facilities |
| **09 / Systems, safety & quality** | 5 | Systems engineering, metrology, radiation protection, regulation, and cybersecurity |
| **10 / Organizations & communities** | 7 | Official links to AAPM, IAEA, NIBIB, RSNA, ESR, SPIE, and IEEE |

An **About & sources** page explains the project's purpose, editorial choices, and limitations. The [agenda mapping](docs/agenda.md) records how the supplied PDF became the site structure.

### A simple way to explore

1. Browse the home page's knowledge map or filter by Science, Clinical, Engineering, or Resources.
2. Search across field names and topic explanations. Try **MRI**, **NIfTI**, or **radiochemistry**.
3. Open a field and use its topic navigation to jump to a subject.
4. Follow a related field or visit an organization's official website.

The suggested first path connects **physics → biology → computation**. There is no required order.

## Design & experience

The visual direction is inspired by the minimal, cinematic feel of Helsing's website: generous space, confident typography, subtle technical details, and a restrained palette. The site uses an original identity and illustration, not Helsing assets or branding.

- Near-black backgrounds, warm paper reading surfaces, and pale green accents.
- An original animated Canvas illustration of a conceptual imaging field — not a clinical scan.
- Responsive layouts and a compact mobile navigation menu.
- Search, category filters, empty-state recovery, and related-field links.
- Keyboard navigation, a skip link, visible focus states, and reduced-motion support.
- Locally bundled Manrope and IBM Plex Mono fonts; no external font service is required.
- No accounts, analytics, tracking scripts, database, or API keys.

## Run locally

Use **Node.js 22.12+**; Node.js 24 is the tested development version. Dependencies are pinned in `package-lock.json`.

```bash
git clone https://github.com/evancauhl/medical-imaging-website-.git
cd medical-imaging-website-
npm ci
npm run dev
```

The development server uses port **3000**. Follow the address printed by Vite. In Codex Cloud, the repository is already at `/workspace/medical-imaging-website-`; use that checkout instead of cloning again.

If the environment's default npm cache is not writable:

```bash
npm ci --cache /tmp/medical-imaging-npm-cache
```

No environment variables or credentials are required to run the application.

### Commands

| Command | Purpose |
| :--- | :--- |
| `npm run dev` | Start the development server with live updates |
| `npm run build` | Create the static production site in `dist/` |
| `npm run preview` | Serve the production build on port 3000 |
| `npm test` | Check agenda coverage, search behavior, related fields, and organization links |
| `npm run test:e2e` | Run desktop and mobile Chromium browser checks against a production build |

Build before running the browser checks:

```bash
npm run build
npm test
npx playwright install chromium
npm run test:e2e
```

In this Cloud environment, use the installed Chromium instead of downloading another browser:

```bash
PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH=/usr/bin/chromium npm run test:e2e
```

Browser checks cover all ten field pages, direct topic links, reloads, search and filter combinations, empty-state recovery, mobile navigation, browser history, missing pages, keyboard access, and horizontal overflow. Mobile checks emulate a phone in Chromium; they do not establish native Safari compatibility.

## Make it yours

The project intentionally uses **plain JavaScript, CSS, and Vite**. There is no application framework or backend to maintain.

```text
medical-imaging-website-/
├── index.html                 # Entry page and basic metadata
├── src/
│   ├── content.js             # All fields, explanations, and resource links
│   ├── main.js                # Page rendering, routing, search, and navigation
│   ├── style.css              # Visual identity and responsive layouts
│   └── visual.js              # Original procedural signal illustration
├── public/favicon.svg         # Original atlas mark
├── docs/                      # Site preview and source mapping
├── tests/                     # Content and browser checks
├── .github/workflows/         # Checks and manual GitHub Pages deployment
├── vite.config.js             # Relative asset paths for static hosting
└── playwright.config.js       # Desktop and mobile test setup
```

**To edit the learning material**, start with `src/content.js`. Each field contains its title, introduction, topic descriptions, imaging connections, takeaway, and related field IDs. Optional `url` and `linkLabel` values add external resource links.

**To change the look**, edit the colors and spacing variables at the start of `src/style.css`. The signal-field illustration is generated in `src/visual.js` and stops animating when the reader requests reduced motion.

**To add a field**, add a content entry with a unique ID and valid related-field IDs, then update the coverage test and any fixed field counts in the homepage and README.

### Pages, not DNS subdomains

The agenda's subject areas are implemented as pages inside one website. Examples:

```text
#/                              Home
#/explore                       Knowledge map
#/field/physics                 Physics & mathematics
#/field/computing/topic-7        Imaging formats & infrastructure
#/about                         Project information and sources
```

Hash routing allows links and refreshes to work on static hosting without server rewrite rules, including a GitHub Pages repository subdirectory. Real addresses such as `physics.example.com` would require a domain, DNS, and separate hosting configuration. This project does not configure those.

## Publish with GitHub Pages

The repository includes a **manual** deployment workflow. Creating the files does not publish a live site.

1. Commit and push the website files to this repository.
2. In GitHub, open **Settings → Pages** and choose **GitHub Actions** as the source.
3. Open **Actions → Deploy website to GitHub Pages → Run workflow** and choose the branch containing the site.
4. Wait for the deployment to finish. GitHub will show the live URL in the deployment and Pages settings.

The workflow builds the site and publishes `dist/`. Relative asset paths support the repository name, including its trailing hyphen. The separate checks workflow builds and runs tests on pushes and pull requests; it does not deploy.

You can also host `dist/` on another static host. Build with `npm ci && npm run build`, then use `dist` as the publish directory. No server runtime is needed after building.

## Sources & scope

The structure follows the supplied **“1 st website.pdf”** agenda. Introductory explanations were written for this site; they do not reproduce chapters from the listed books. The original PDF is not distributed in this repository.

The agenda's blank numbered items are omitted. The isolated reference **“sirius”** is preserved as an unresolved editorial note because the document does not identify a specific resource. Book publication years were not independently verified; confirm editions and bibliographic details with the publishers.

The site is independent and is not affiliated with Helsing, the textbook publishers, or the organizations it links to. Fonts are distributed through Fontsource under their included open font licenses. No license for the original project code has been selected yet.

This is educational material, not medical advice, clinical guidance, or instructions for operating medical equipment. Clinical practice requires qualified training and current authoritative guidance.

## Where this can grow

- Personal study notes and carefully sourced explanations.
- Interactive examples of image formation and reconstruction.
- Small programming projects using appropriately licensed, de-identified data.
- A glossary connecting terminology across disciplines.
- A portfolio of practical work and a documented learning journey.

---

<div align="center">

**Curiosity is the starting point. Understanding is the journey.**

</div>
