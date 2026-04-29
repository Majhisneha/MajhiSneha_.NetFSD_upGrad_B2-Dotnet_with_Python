# models/incident.py — Incident base class and subclasses

import json
import logging
from datetime import datetime, timezone

from utils.classifier import detect_type, detect_severity

logger = logging.getLogger(__name__)

# Severity ordering for sorting (lower = more severe)
SEVERITY_ORDER = {"critical": 0, "high": 1, "medium": 2, "low": 3}


class Incident:
    """Base class for all incident types."""

    REQUIRED_FIELDS = {"id", "title", "description", "reported_by", "timestamp", "assigned_team"}

    def __init__(self, id, title, description, reported_by, timestamp, assigned_team):
        self.id = id
        self.title = title
        self.description = description
        self.reported_by = reported_by
        self.timestamp = datetime.fromisoformat(timestamp.replace("Z", "+00:00"))
        self.assigned_team = assigned_team
        self._severity = None       # private — set by classify()
        self.ticket_ids = {}        # populated after API calls
        self.incident_type = "general"

    def classify(self):
        """Must be overridden by subclasses."""
        raise NotImplementedError("Subclasses must implement classify()")

    @property
    def severity(self):
        return self._severity

    def to_dict(self):
        return {
            "id": self.id,
            "title": self.title,
            "description": self.description,
            "reported_by": self.reported_by,
            "timestamp": self.timestamp.isoformat(),
            "assigned_team": self.assigned_team,
            "severity": self._severity,
            "incident_type": self.incident_type,
            "ticket_ids": self.ticket_ids,
        }

    def __str__(self):
        return (
            f"[{self.id}] {self.title} | "
            f"Type: {self.incident_type} | "
            f"Severity: {self._severity} | "
            f"Team: {self.assigned_team}"
        )

    def __repr__(self):
        return f"Incident(id={self.id!r}, type={self.incident_type!r}, severity={self._severity!r})"

    def __lt__(self, other):
        """Enable sorting by severity — critical < high < medium < low."""
        return SEVERITY_ORDER.get(self._severity, 99) < SEVERITY_ORDER.get(other._severity, 99)

    @staticmethod
    def validate_schema(record: dict) -> bool:
        """Validate that a JSON record has all required fields."""
        missing = Incident.REQUIRED_FIELDS - record.keys()
        if missing:
            logger.warning(f"Record {record.get('id', '?')} missing fields: {missing}")
            return False
        return True

# Subclasses

class NetworkIncident(Incident):
    """Incident related to network infrastructure."""

    def __init__(self, affected_host, protocol, **kwargs):
        super().__init__(**kwargs)
        self.affected_host = affected_host
        self.protocol = protocol
        self.incident_type = "network"

    def classify(self):
        text = f"{self.title} {self.description}"
        self._severity = detect_severity(text)
        logger.debug(f"{self.id}: NetworkIncident classified as {self._severity}")

    def escalate(self):
        """Page the on-call network team."""
        msg = (
            f"[ESCALATION] {self.id} — {self.title}\n"
            f"Host: {self.affected_host} | Protocol: {self.protocol}\n"
            f"Severity: {self._severity} | Team: {self.assigned_team}"
        )
        logger.warning(msg)
        print(msg)
        return msg

    def to_dict(self):
        d = super().to_dict()
        d.update({"affected_host": self.affected_host, "protocol": self.protocol})
        return d

    def __repr__(self):
        return f"NetworkIncident(id={self.id!r}, host={self.affected_host!r}, severity={self._severity!r})"


class AppIncident(Incident):
    """Incident related to application errors."""

    def __init__(self, app_name, error_code, **kwargs):
        super().__init__(**kwargs)
        self.app_name = app_name
        self.error_code = error_code
        self.incident_type = "app"

    def classify(self):
        text = f"{self.title} {self.description}"
        self._severity = detect_severity(text)
        logger.debug(f"{self.id}: AppIncident classified as {self._severity}")

    def get_stack_trace(self):
        """Return a simulated log snippet for the incident."""
        snippet = (
            f"--- Stack Trace for {self.id} ---\n"
            f"App: {self.app_name} | Error Code: {self.error_code}\n"
            f"Description: {self.description[:200]}\n"
            f"Timestamp: {self.timestamp.isoformat()}\n"
            f"{'─' * 40}"
        )
        logger.debug(snippet)
        return snippet

    def to_dict(self):
        d = super().to_dict()
        d.update({"app_name": self.app_name, "error_code": self.error_code})
        return d

    def __repr__(self):
        return f"AppIncident(id={self.id!r}, app={self.app_name!r}, severity={self._severity!r})"


class SecurityIncident(Incident):
    """Incident related to security threats."""

    def __init__(self, threat_type, source_ip, **kwargs):
        super().__init__(**kwargs)
        self.threat_type = threat_type
        self.source_ip = source_ip
        self.incident_type = "security"

    def classify(self):
        text = f"{self.title} {self.description}"
        self._severity = detect_severity(text)
        logger.debug(f"{self.id}: SecurityIncident classified as {self._severity}")

    def notify_soc(self):
        """Send a SOC (Security Operations Center) alert."""
        alert = (
            f"[SOC ALERT] {self.id} — {self.title}\n"
            f"Threat Type: {self.threat_type} | Source IP: {self.source_ip}\n"
            f"Severity: {self._severity} | Reporter: {self.reported_by}"
        )
        logger.warning(alert)
        print(alert)
        return alert

    def to_dict(self):
        d = super().to_dict()
        d.update({"threat_type": self.threat_type, "source_ip": self.source_ip})
        return d

    def __repr__(self):
        return f"SecurityIncident(id={self.id!r}, threat={self.threat_type!r}, severity={self._severity!r})"

# IncidentIterator

class IncidentIterator:
    """
    Custom iterator over a list of incidents.
    Supports optional severity filtering.
    """

    def __init__(self, incidents, severity_filter=None):
        self._all = incidents
        self._filter = severity_filter
        self._data = (
            [i for i in incidents if i.severity == severity_filter]
            if severity_filter
            else list(incidents)
        )
        self._index = 0

    def __iter__(self):
        self._index = 0
        return self

    def __next__(self):
        if self._index >= len(self._data):
            raise StopIteration
        item = self._data[self._index]
        self._index += 1
        return item

    def __len__(self):
        return len(self._data)

# Batch generator

def batch_incidents(incidents, batch_size=3):
    """Yield incidents in batches of batch_size — uses a generator for memory efficiency."""
    # Using a generator expression here instead of list comprehension for lazy evaluation
    # (yields one batch at a time without loading all into memory)
    for i in range(0, len(incidents), batch_size):
        yield incidents[i: i + batch_size]

# Factory — build the correct subclass from a raw JSON record

def incident_factory(record: dict) -> Incident:
    """
    Detect incident type from the raw record and instantiate the correct subclass.
    """
    if not Incident.validate_schema(record):
        raise ValueError(f"Invalid incident record: {record.get('id', '?')}")

    common = {
        "id": record["id"],
        "title": record["title"],
        "description": record["description"],
        "reported_by": record["reported_by"],
        "timestamp": record["timestamp"],
        "assigned_team": record["assigned_team"],
    }

    text = f"{record['title']} {record['description']}"
    itype = detect_type(text)

    if itype == "network":
        return NetworkIncident(
            affected_host=record.get("affected_host", "unknown"),
            protocol=record.get("protocol", "unknown"),
            **common,
        )
    elif itype == "security":
        return SecurityIncident(
            threat_type=record.get("threat_type", "unknown"),
            source_ip=record.get("source_ip", "0.0.0.0"),
            **common,
        )
    elif itype == "app":
        return AppIncident(
            app_name=record.get("app_name", "unknown-app"),
            error_code=record.get("error_code", "UNKNOWN"),
            **common,
        )
    else:
        # Fallback: treat as AppIncident for general issues
        return AppIncident(
            app_name=record.get("app_name", "general"),
            error_code=record.get("error_code", "GEN-000"),
            **common,
        )
