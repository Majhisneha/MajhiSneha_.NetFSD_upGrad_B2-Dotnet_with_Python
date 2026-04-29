#!/usr/bin/env python3
# main.py — CLI entry point; orchestrates the full pipeline

import argparse
import json
import logging
import os
import sys

# ── ensure project root is on sys.path ───
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

from config import MOCK_API, LOG_LEVEL, LOG_FORMAT
from models.incident import incident_factory, batch_incidents, IncidentIterator
from models.report import ReportGenerator
from services.servicenow import create_snow_ticket
from services.jira import create_jira_issue
from services.azure_boards import create_azure_work_item
from utils.helpers import (
    get_critical_incidents,
    count_by_team,
    count_by_type,
    count_by_severity,
    get_ticket_summary,
)

# ── logging setup ────────
logging.basicConfig(level=getattr(logging, LOG_LEVEL, logging.INFO), format=LOG_FORMAT)
logger = logging.getLogger(__name__)

# Pipeline steps

def load_incidents(json_path: str) -> list:
    """Load and parse incidents from JSON file."""
    logger.info(f"Loading incidents from {json_path}")
    with open(json_path, "r", encoding="utf-8") as f:
        raw = json.load(f)
    incidents = []
    for record in raw:
        try:
            inc = incident_factory(record)
            incidents.append(inc)
        except ValueError as e:
            logger.warning(f"Skipping invalid record: {e}")
    logger.info(f"Loaded {len(incidents)} incidents")
    return incidents


def classify_all(incidents: list) -> None:
    """Run classify() on every incident."""
    print("\n[1/4] Classifying incidents...")
    for inc in incidents:
        inc.classify()
        print(f"  {inc}")


def push_to_platforms(incidents: list, severity_filter: str = None) -> None:
    """
    Push incidents to ServiceNow, Jira, and Azure Boards in batches.
    If severity_filter is set, only incidents of that severity are pushed.
    """
    print(f"\n[2/4] Pushing tickets to platforms (MOCK_API={MOCK_API})...")

    iterator = IncidentIterator(incidents, severity_filter=severity_filter)
    target = list(iterator)

    if not target:
        print(f"  No incidents match severity filter '{severity_filter}'.")
        return

    # Process in batches of 3
    for batch_num, batch in enumerate(batch_incidents(target, batch_size=3), start=1):
        print(f"\n  --- Batch {batch_num} ({len(batch)} incidents) ---")
        for inc in batch:
            print(f"\n  Processing: [{inc.id}] {inc.title}")
            # ServiceNow
            snow_id = create_snow_ticket(inc)
            inc.ticket_ids["snow"] = snow_id

            # Jira
            jira_id = create_jira_issue(inc)
            inc.ticket_ids["jira"] = jira_id

            # Azure Boards
            azure_id = create_azure_work_item(inc)
            inc.ticket_ids["azure"] = azure_id

            print(
                f"  → Tickets: SNOW={snow_id} | JIRA={jira_id} | AZURE={azure_id}"
            )


def run_helpers_demo(incidents: list) -> None:
    """Demonstrate map/filter/reduce helper functions."""
    print("\n[3/4] Analytics (map / filter / reduce):")

    critical = get_critical_incidents(incidents)
    print(f"  Critical incidents  : {len(critical)}")

    by_team = count_by_team(incidents)
    print(f"  Count by team      : {by_team}")

    by_type = count_by_type(incidents)
    print(f"  Count by type      : {by_type}")

    by_sev = count_by_severity(incidents)
    print(f"  Count by severity  : {by_sev}")

    # Demonstrate SOC notifications for security incidents
    for inc in incidents:
        if inc.incident_type == "security" and inc.severity in ("critical", "high"):
            inc.notify_soc()

    # Demonstrate network escalation for critical network incidents
    for inc in incidents:
        if inc.incident_type == "network" and inc.severity == "critical":
            inc.escalate()


def generate_reports(incidents: list) -> None:
    """Generate HTML and JSON reports."""
    print("\n[4/4] Generating reports...")
    report_gen = ReportGenerator(incidents, output_dir="output")
    report_gen.generate_html("report.html")
    report_gen.export_json("summary.json")

# Main
def main():
    parser = argparse.ArgumentParser(
        description="IT Incident Auto-Triage & Tracker — Mini Project 3"
    )
    parser.add_argument(
        "--input",
        default="data/incidents.json",
        help="Path to the incidents JSON file (default: data/incidents.json)",
    )
    parser.add_argument(
        "--severity",
        choices=["critical", "high", "medium", "low"],
        default=None,
        help="Only push incidents of this severity to platforms (default: all)",
    )
    parser.add_argument(
        "--report-only",
        action="store_true",
        help="Skip platform push; only classify and generate report",
    )
    args = parser.parse_args()

    print("=" * 60)
    print("  IT Incident Auto-Triage & Tracker")
    print("  Python Training — Mini Project 3")
    print("=" * 60)

    if MOCK_API:
        print("  [MODE] MOCK API — no real HTTP calls will be made\n")
    else:
        print("  [MODE] LIVE API — real HTTP calls enabled\n")

    # Step 1: Load
    incidents = load_incidents(args.input)
    if not incidents:
        print("No valid incidents found. Exiting.")
        sys.exit(1)

    # Step 2: Classify
    classify_all(incidents)

    # Step 3: Push to platforms (unless --report-only)
    if not args.report_only:
        push_to_platforms(incidents, severity_filter=args.severity)
    else:
        print("\n[2/4] Skipping platform push (--report-only mode)")

    # Step 4: Helpers demo
    run_helpers_demo(incidents)

    # Step 5: Generate report
    generate_reports(incidents)

    print("\n" + "=" * 60)
    print("  Pipeline complete!")
    print("  Open output/report.html in your browser to view the report.")
    print("=" * 60)


if __name__ == "__main__":
    main()
