# utils/helpers.py — Functional helpers using map, filter, reduce

from functools import reduce


def get_critical_incidents(incidents):
    """Filter incidents to return only critical severity."""
    return list(filter(lambda i: i.severity == "critical", incidents))


def get_incidents_by_severity(incidents, severity):
    """Filter incidents by a given severity level."""
    return list(filter(lambda i: i.severity == severity, incidents))


def build_jira_payloads(incidents):
    """Map incidents to their dict representation for Jira payloads."""
    return list(map(lambda i: i.to_dict(), incidents))


def count_by_team(incidents):
    """Reduce incidents to a count grouped by assigned_team."""
    return reduce(
        lambda acc, i: {**acc, i.assigned_team: acc.get(i.assigned_team, 0) + 1},
        incidents,
        {},
    )


def count_by_type(incidents):
    """Reduce incidents to a count grouped by incident_type."""
    return reduce(
        lambda acc, i: {**acc, i.incident_type: acc.get(i.incident_type, 0) + 1},
        incidents,
        {},
    )


def count_by_severity(incidents):
    """Reduce incidents to a count grouped by severity."""
    return reduce(
        lambda acc, i: {**acc, i.severity: acc.get(i.severity, 0) + 1},
        incidents,
        {},
    )


def get_ticket_summary(incidents):
    """Map incidents to a summary dict with id, title, severity, and ticket_ids."""
    return list(
        map(
            lambda i: {
                "id": i.id,
                "title": i.title,
                "severity": i.severity,
                "type": i.incident_type,
                "tickets": i.ticket_ids,
            },
            incidents,
        )
    )
