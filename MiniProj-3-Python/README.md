# IT Incident Auto-Triage & Tracker


A command-line Python application that reads raw IT incident data, classifies each incident by type and severity using regex, creates mock tickets across ServiceNow, Jira, and Azure Boards, and generates a styled HTML report.

---

## Project Structure

```
incident_tracker/
├── main.py                   # CLI entry point
├── config.py                 # API credentials and MOCK_API flag
├── models/
│   ├── __init__.py
│   ├── incident.py           # Base class + 3 subclasses + factory + iterator
│   └── report.py             # ReportGenerator (HTML + JSON)
├── services/
│   ├── __init__.py
│   ├── servicenow.py         # ServiceNow REST integration
│   ├── jira.py               # Jira REST integration
│   └── azure_boards.py       # Azure Boards REST integration
├── utils/
│   ├── __init__.py
│   ├── classifier.py         # Regex type + severity detection
│   ├── decorators.py         # @log_call, @retry
│   └── helpers.py            # map / filter / reduce helpers
├── data/
│   └── incidents.json        # 12 sample incident records
└── output/
    └── report.html           # Auto-generated on run
```

---

## Setup

### Requirements
- Python 3.8+
- `requests` library (only needed for live API mode)

### Install dependencies
```bash
pip install requests
```

---

## How to Run

### From inside the `Ur_Project_folder_Name/` folder:
```bash
cd Ur_Project_folder_Name
python main.py
```

### Options

| Flag | Description |
|------|-------------|
| `--input PATH` | Path to incidents JSON (default: `data/incidents.json`) |
| `--severity LEVEL` | Push only `critical`, `high`, `medium`, or `low` incidents |
| `--report-only` | Skip API calls; only classify and generate report |

### Examples
```bash
# Full pipeline in mock mode (default)
python main.py

# Only push critical incidents
python main.py --severity critical

# Skip API calls — just classify and generate report
python main.py --report-only

# Use a custom input file
python main.py --input data/incidents.json
```

---

## Configuration

Open `config.py` and set:

```python
MOCK_API = false   # Set to False for live API calls
```

For live API access, fill in your credentials:
- **ServiceNow**: `SNOW_INSTANCE`, `SNOW_USERNAME`, `SNOW_PASSWORD`
- **Jira**: `JIRA_DOMAIN`, `JIRA_EMAIL`, `JIRA_API_TOKEN`, `JIRA_PROJECT_KEY`
- **Azure Boards**: `AZURE_ORG`, `AZURE_PROJECT`, `AZURE_PAT`

---

## Output

After a successful run:
- **`output/report.html`** — Open in any browser to see the styled incident dashboard
- **`output/summary.json`** — Machine-readable JSON summary

---

## Python Concepts Used

| Concept | Where |
|---------|-------|
| OOP / Inheritance | `models/incident.py` — Incident base + 3 subclasses |
| `@property` | `severity` property on `Incident` |
| Decorators | `@log_call`, `@retry` in `utils/decorators.py` |
| `functools.wraps` | Inside both decorators |
| `functools.reduce` | `count_by_team()` in `utils/helpers.py` |
| `map` / `filter` | `build_jira_payloads()`, `get_critical_incidents()` |
| Generator | `batch_incidents()` uses `yield` |
| Iterator protocol | `IncidentIterator` with `__iter__` and `__next__` |
| `re` / regex | `utils/classifier.py` — pre-compiled patterns |
| JSON file I/O | Loading incidents, exporting summary |
| HTML file I/O | `ReportGenerator.generate_html()` |
| `argparse` | CLI flags in `main.py` |
| `logging` | Throughout all modules |
| `datetime` | ISO 8601 parsing in `Incident.__init__` |
| `NotImplementedError` | Abstract method guard in base `classify()` |
| Static method | `Incident.validate_schema()` |
| `__lt__` | Enables `sorted()` on incidents by severity |

---

## Submission

Zip the entire folder as:
```
[YourBatchNo]_[YourName]_Incident_Tracker_MiniProject_3.zip
```

Include `output/report.html` from a successful mock-mode run.
