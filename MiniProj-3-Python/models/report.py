# models/report.py — ReportGenerator class

import json
import os
import logging
from datetime import datetime, timezone

logger = logging.getLogger(__name__)

SEVERITY_COLORS = {
    "critical": "#e53e3e",
    "high":     "#dd6b20",
    "medium":   "#d69e2e",
    "low":      "#38a169",
}

TYPE_ICONS = {
    "network":  "🌐",
    "security": "🔒",
    "app":      "⚙️",
    "general":  "📋",
}


class ReportGenerator:
    """Generates HTML and JSON reports from processed incidents."""

    def __init__(self, incidents: list, output_dir: str = "output"):
        self.incidents = incidents
        self.output_dir = output_dir
        os.makedirs(output_dir, exist_ok=True)

    # ── helpers ───────────────────────────────────────────────────────────────

    def _count_by(self, attr: str) -> dict:
        result = {}
        for i in self.incidents:
            key = getattr(i, attr, "unknown")
            result[key] = result.get(key, 0) + 1
        return result

    def _severity_badge(self, severity: str) -> str:
        color = SEVERITY_COLORS.get(severity, "#718096")
        return (
            f'<span style="background:{color};color:#fff;padding:2px 10px;'
            f'border-radius:12px;font-size:0.75rem;font-weight:700;'
            f'text-transform:uppercase;letter-spacing:0.05em;">{severity}</span>'
        )

    # ── HTML report ───────────────────────────────────────────────────────────

    def generate_html(self, filename: str = "report.html") -> str:
        """Write a styled HTML report to output/report.html."""
        path = os.path.join(self.output_dir, filename)
        generated_at = datetime.now(timezone.utc).strftime("%Y-%m-%d %H:%M:%S UTC")

        type_counts     = self._count_by("incident_type")
        severity_counts = self._count_by("severity")
        team_counts     = self._count_by("assigned_team")

        sorted_incidents = sorted(self.incidents)  # uses __lt__ → severity order

        # ── table rows ────────────────────────────────────────────────────────
        rows_html = ""
        for inc in sorted_incidents:
            icon  = TYPE_ICONS.get(inc.incident_type, "📋")
            badge = self._severity_badge(inc.severity)
            snow  = inc.ticket_ids.get("snow", "—")
            jira  = inc.ticket_ids.get("jira", "—")
            azure = inc.ticket_ids.get("azure", "—")
            ts    = inc.timestamp.strftime("%Y-%m-%d %H:%M")
            rows_html += f"""
            <tr>
                <td><strong>{inc.id}</strong></td>
                <td>{icon} {inc.title}</td>
                <td>{badge}</td>
                <td>{inc.incident_type}</td>
                <td>{inc.assigned_team}</td>
                <td>{ts}</td>
                <td>
                    <span class="ticket snow-ticket">{snow}</span>
                    <span class="ticket jira-ticket">{jira}</span>
                    <span class="ticket azure-ticket">{azure}</span>
                </td>
            </tr>"""

        # ── breakdown pills ───────────────────────────────────────────────────
        def pills(d, color_map=None):
            html = ""
            for k, v in d.items():
                color = (color_map or {}).get(k, "#4a5568")
                html += (
                    f'<span style="background:{color};color:#fff;padding:3px 12px;'
                    f'border-radius:20px;font-size:0.8rem;margin:3px;display:inline-block;">'
                    f'{k}: {v}</span>'
                )
            return html

        type_pills     = pills(type_counts)
        severity_pills = pills(severity_counts, SEVERITY_COLORS)
        team_pills     = pills(team_counts)

        # ── summary cards ─────────────────────────────────────────────────────
        total    = len(self.incidents)
        critical = severity_counts.get("critical", 0)
        high     = severity_counts.get("high", 0)
        security = type_counts.get("security", 0)

        html = f"""<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>IT Incident Auto-Triage Report</title>
<style>
  @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;700&family=Syne:wght@400;700;800&display=swap');

  *, *::before, *::after {{ box-sizing: border-box; margin: 0; padding: 0; }}

  :root {{
    --bg:        #0f1117;
    --surface:   #1a1d2e;
    --border:    #2d3250;
    --accent:    #7c6af7;
    --text:      #e2e8f0;
    --muted:     #94a3b8;
    --critical:  #e53e3e;
    --high:      #dd6b20;
    --medium:    #d69e2e;
    --low:       #38a169;
  }}

  body {{
    font-family: 'Syne', sans-serif;
    background: var(--bg);
    color: var(--text);
    min-height: 100vh;
    padding: 0;
  }}

  /* ── HEADER ── */
  header {{
    background: linear-gradient(135deg, #1a1d2e 0%, #0f1117 60%, #1a0a2e 100%);
    border-bottom: 1px solid var(--border);
    padding: 28px 40px 22px;
    display: flex;
    align-items: center;
    gap: 16px;
  }}
  header .logo {{
    font-size: 1.8rem;
    font-weight: 800;
    letter-spacing: -0.03em;
  }}
  header .logo span {{ color: var(--accent); }}
  header .meta {{
    margin-left: auto;
    font-family: 'JetBrains Mono', monospace;
    font-size: 0.72rem;
    color: var(--muted);
    text-align: right;
    line-height: 1.6;
  }}

  /* ── MAIN ── */
  main {{ padding: 36px 40px; }}

  /* ── SUMMARY CARDS ── */
  .cards {{
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 16px;
    margin-bottom: 32px;
  }}
  .card {{
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 12px;
    padding: 20px 24px;
    position: relative;
    overflow: hidden;
  }}
  .card::before {{
    content: '';
    position: absolute;
    top: 0; left: 0; right: 0;
    height: 3px;
    background: var(--accent);
  }}
  .card.critical-card::before {{ background: var(--critical); }}
  .card.high-card::before    {{ background: var(--high); }}
  .card.security-card::before{{ background: #805ad5; }}
  .card .num {{
    font-size: 2.4rem;
    font-weight: 800;
    line-height: 1;
    margin-bottom: 4px;
    font-family: 'JetBrains Mono', monospace;
  }}
  .card .label {{ font-size: 0.8rem; color: var(--muted); font-weight: 600; text-transform: uppercase; letter-spacing: 0.06em; }}

  /* ── SECTION ── */
  section {{ margin-bottom: 32px; }}
  .section-title {{
    font-size: 0.75rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.12em;
    color: var(--muted);
    margin-bottom: 12px;
    border-bottom: 1px solid var(--border);
    padding-bottom: 8px;
  }}
  .pills {{ display: flex; flex-wrap: wrap; gap: 6px; }}

  /* ── TABLE ── */
  .table-wrap {{
    overflow-x: auto;
    border-radius: 12px;
    border: 1px solid var(--border);
  }}
  table {{
    width: 100%;
    border-collapse: collapse;
    font-size: 0.88rem;
  }}
  thead tr {{
    background: #1e2240;
  }}
  thead th {{
    padding: 14px 16px;
    text-align: left;
    font-size: 0.72rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.1em;
    color: var(--muted);
    white-space: nowrap;
  }}
  tbody tr {{
    border-top: 1px solid var(--border);
    transition: background 0.15s;
  }}
  tbody tr:hover {{ background: #1e2240; }}
  tbody td {{
    padding: 12px 16px;
    vertical-align: middle;
    font-family: 'JetBrains Mono', monospace;
    font-size: 0.82rem;
  }}
  tbody td:nth-child(2) {{
    font-family: 'Syne', sans-serif;
    font-size: 0.88rem;
    max-width: 320px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }}

  /* ── TICKET BADGES ── */
  .ticket {{
    display: inline-block;
    padding: 2px 8px;
    border-radius: 6px;
    font-size: 0.7rem;
    font-weight: 700;
    margin: 2px;
  }}
  .snow-ticket  {{ background: #2c5282; color: #bee3f8; }}
  .jira-ticket  {{ background: #276749; color: #c6f6d5; }}
  .azure-ticket {{ background: #553c9a; color: #e9d8fd; }}

  /* ── FOOTER ── */
  footer {{
    text-align: center;
    padding: 24px 40px;
    font-size: 0.75rem;
    color: var(--muted);
    border-top: 1px solid var(--border);
    font-family: 'JetBrains Mono', monospace;
  }}
</style>
</head>
<body>

<header>
  <div>
    <div class="logo">⚡ IT Incident <span>Auto-Triage</span> Report</div>
  </div>
  <div class="meta">
    Generated: {generated_at}<br>
    Total Incidents: {total}
  </div>
</header>

<main>

  <!-- Summary Cards -->
  <section>
    <div class="section-title">Summary</div>
    <div class="cards">
      <div class="card">
        <div class="num">{total}</div>
        <div class="label">Total Incidents</div>
      </div>
      <div class="card critical-card">
        <div class="num">{critical}</div>
        <div class="label">Critical</div>
      </div>
      <div class="card high-card">
        <div class="num">{high}</div>
        <div class="label">High</div>
      </div>
      <div class="card security-card">
        <div class="num">{security}</div>
        <div class="label">Security Threats</div>
      </div>
    </div>
  </section>

  <!-- Breakdown by Type -->
  <section>
    <div class="section-title">Breakdown by Type</div>
    <div class="pills">{type_pills}</div>
  </section>

  <!-- Breakdown by Severity -->
  <section>
    <div class="section-title">Breakdown by Severity</div>
    <div class="pills">{severity_pills}</div>
  </section>

  <!-- Breakdown by Team -->
  <section>
    <div class="section-title">Breakdown by Team</div>
    <div class="pills">{team_pills}</div>
  </section>

  <!-- Incident Detail Table -->
  <section>
    <div class="section-title">Incident Detail</div>
    <div class="table-wrap">
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Title</th>
            <th>Severity</th>
            <th>Type</th>
            <th>Team</th>
            <th>Timestamp</th>
            <th>Tickets</th>
          </tr>
        </thead>
        <tbody>
          {rows_html}
        </tbody>
      </table>
    </div>
  </section>

</main>

<footer>
  IT Incident Auto-Triage &amp; Tracker
</footer>

</body>
</html>
"""
        with open(path, "w", encoding="utf-8") as f:
            f.write(html)
        logger.info(f"HTML report written to {path}")
        print(f"[✓] HTML report → {path}")
        return path

    # ── JSON export ───────────────────────────────────────────────────────────

    def export_json(self, filename: str = "summary.json") -> str:
        """Write a JSON summary of all incidents."""
        path = os.path.join(self.output_dir, filename)
        data = {
            "generated_at": datetime.now(timezone.utc).isoformat(),
            "total": len(self.incidents),
            "by_severity": self._count_by("severity"),
            "by_type": self._count_by("incident_type"),
            "by_team": self._count_by("assigned_team"),
            "incidents": [i.to_dict() for i in sorted(self.incidents)],
        }
        with open(path, "w", encoding="utf-8") as f:
            json.dump(data, f, indent=2, default=str)
        logger.info(f"JSON summary written to {path}")
        print(f"[✓] JSON summary → {path}")
        return path