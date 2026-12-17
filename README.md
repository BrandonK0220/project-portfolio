# Brandon Kidd | Entry-Level Technical Support Portfolio

I’m a May 2026 Computer Information Systems graduate from Alabama State University, based in Austin, Texas. My background is mainly in customer service, with university computer lab experience and recent roles in sales at Enterprise Mobility and tech sales at Oracle. I’m seeking an entry-level application support or business systems role where I can help users, learn from experienced teammates and gain hands-on technical experience.

This portfolio builds on what I learned during college through coursework in programming, databases, analytics and business systems. The public web demos and supporting scripts are later additions developed with AI assistance for continued practice. Each project identifies its coursework background and later portfolio scope. A separate guided support exercise uses fictional inventory data to explore SQL checks, verification and clear customer communication.

**[Live portfolio](https://brandonk0220.github.io/project-portfolio/)** · **[Resume](assets/brandon-kidd-resume.pdf)** · **[Email](mailto:kiddbrandon04@yahoo.com)** · **[LinkedIn](https://www.linkedin.com/in/kiddbrandon04/)**

## Explore the learning projects

The [Warehouse Inventory Database](projects/inventory/) is a later practice project applying database concepts from college coursework to receipts, shipments, stock balances and reorder alerts. The [Duplicate Receipt Support Exercise](projects/inventory/support-case.html) is guided practice following a fictional report through SQL checks, verification, a sample user response and escalation notes.

The lab retries seeded receipt `R01`, confirms it was already posted, and reconciles receipt `+160` with shipment `-60` to explain the `100` units remaining. Its standalone reproduction checks that all ledger rows remain unchanged. It uses an in-memory SQLite database, with no network or persistent database writes. This is a portfolio exercise, not a production customer incident or an implemented ERP integration.

The site can be opened directly from `index.html` or hosted with GitHub Pages. Browser inventory filtering uses an exported sample snapshot; the Python scripts perform the database operations.

| Project | College background or practice scope | What you can run or inspect |
| --- | --- | --- |
| [Warehouse Inventory Database](projects/inventory/) | Later practice applying Database Administration concepts | SQLite schema, transaction safeguards, reorder query, filterable snapshot, and regression tests |
| [Duplicate Receipt Support Exercise](projects/inventory/support-case.html) | Guided, AI-assisted practice extending the inventory project | SQL investigation, in-memory reproduction, verification, sample user response and escalation notes |
| [Netflix Content Library Analysis](projects/netflix/) | CIS 351, Business Data Analytics I | Later Python and JavaScript rebuild with an interactive dashboard and reproducible dataset |
| [Number Base Converter](projects/base-converter/) | CIS 400, Programming in Python II | Later Python CLI, browser demo, and tests for exact conversion across bases 2–36 |
| [Coca-Cola Strategy Case](projects/coca-cola/) | MGT 462, Business Policies | Later public filing analysis, source figures, metric explorer, and case recommendations |
| [Analytics Platform Decision Tool](projects/analytics-platforms/) | CIS 461, Advanced Database Systems | Later illustrative scoring exercise, preset scenarios, and vendor references |

## Run locally

Open `index.html` directly, or serve the repository root with Python 3.10 or newer.

```sh
python -m http.server 8000
```

Open [localhost on port 8000](http://localhost:8000). Python and SQL examples use the Python standard library.

```sh
python projects/base-converter/converter.py FF 16 10
python -m unittest discover -s projects/base-converter
python projects/inventory/inventory.py
python -m unittest discover -s projects/inventory
python projects/inventory/reproduce_support_case.py
```

## Data, provenance, and publishing

- I handled the technical work on my college team’s Power BI project. The public Netflix demo is a later portfolio version in Python and JavaScript. The repository includes the normalized snapshot and the script that produces it. To regenerate the snapshot, download the source CSV or Kaggle archive and run `python projects/netflix/prepare_catalog.py path/to/download`. [Shivam Bansal’s Netflix Movies and TV Shows dataset (CC0)](https://www.kaggle.com/datasets/shivamb/netflix-shows)
- The number converter is a public implementation of the submitted project concept. The inventory database is a new application of database administration coursework, with fictional sample transactions. Rebuild its browser snapshot with `python projects/inventory/inventory.py --export projects/inventory/stock-data.js`.
- The strategy case is a later public companion to the capstone using [Coca-Cola’s 2025 Form 10-K](https://investors.coca-colacompany.com/filings-reports/all-sec-filings/content/0001628280-26-010047/ko-20251231.htm). The platform decision tool extends a course comparison into an interactive scorecard. Its ratings are illustrative assumptions for the exercise, rather than benchmark results or findings from professional use.
- The site uses static HTML, CSS, and JavaScript. To publish from a branch, set GitHub Pages to `main` and `/(root)`. The site and data files use relative paths so the same pages work under a repository URL.
