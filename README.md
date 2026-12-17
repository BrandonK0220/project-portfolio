# Brandon Kidd | College Project Portfolio

Five public work samples based on Alabama State University coursework. The site can be opened directly from `index.html` or hosted with GitHub Pages. The demos run in the browser using the files in this repository.

| Project | Coursework | What you can run or inspect |
| --- | --- | --- |
| [Netflix Content Library Analysis](projects/netflix/) | CIS 351, Business Data Analytics I | Later Python and JavaScript rebuild with an interactive dashboard and reproducible dataset |
| [Number Base Converter](projects/base-converter/) | CIS 400, Programming in Python II | Python CLI, browser demo, and tests for exact conversion across bases 2–36 |
| [Warehouse Inventory Database](projects/inventory/) | Database Administration | SQLite schema, transaction safeguards, reorder query, and a filterable snapshot |
| [Coca-Cola Strategy Case](projects/coca-cola/) | MGT 462, Business Policies | Public filing analysis, source figures, metric explorer, and recommendations |
| [Analytics Platform Decision Tool](projects/analytics-platforms/) | CIS 461, Advanced Database Systems | Weighted decision matrix, preset scenarios, and vendor references |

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
```

## Data, provenance, and publishing

- I handled the technical work on my team’s Power BI project. The public Netflix demo is a later rebuild in Python and JavaScript. The repository includes the normalized snapshot and the script that produces it. To regenerate the snapshot, download the source CSV or Kaggle archive and run `python projects/netflix/prepare_catalog.py path/to/download`. [Shivam Bansal’s Netflix Movies and TV Shows dataset (CC0)](https://www.kaggle.com/datasets/shivamb/netflix-shows)
- The number converter is a public implementation of the submitted project concept. The inventory database is a new application of database administration coursework, with fictional sample transactions. Rebuild its browser snapshot with `python projects/inventory/inventory.py --export projects/inventory/stock-data.js`.
- The strategy case is a public companion to the capstone using [Coca-Cola’s 2025 Form 10-K](https://investors.coca-colacompany.com/filings-reports/all-sec-filings/content/0001628280-26-010047/ko-20251231.htm). The platform decision tool extends a course comparison into an interactive scorecard. Its ratings reflect the author’s rubric.
- The site uses static HTML, CSS, and JavaScript. To publish from a branch, set GitHub Pages to `main` and `/(root)`. The site and data files use relative paths so the same pages work under a repository URL.
