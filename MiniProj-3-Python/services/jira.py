# services/jira.py — Jira REST API integration

import logging
import base64

from config import MOCK_API, JIRA_BASE_URL, JIRA_EMAIL, JIRA_API_TOKEN, JIRA_PROJECT_KEY
from utils.decorators import log_call, retry

logger = logging.getLogger(__name__)

PRIORITY_MAP = {"critical": "Highest", "high": "High", "medium": "Medium", "low": "Low"}

_mock_counter = {"n": 0}


def _next_mock_id():
    _mock_counter["n"] += 1
    return f"MOCK-JIRA-{_mock_counter['n']:03d}"


@log_call
@retry(times=3, delay=1)
def create_jira_issue(incident) -> str:
    """
    Create a Jira issue.
    Returns the issue key (e.g. PROJ-42) or mock ID.
    """
    payload = {
        "fields": {
            "summary": incident.title,
            "description": {
                "type": "doc",
                "version": 1,
                "content": [
                    {
                        "type": "paragraph",
                        "content": [{"type": "text", "text": incident.description}],
                    }
                ],
            },
            "issuetype": {"name": "Bug"},
            "priority": {"name": PRIORITY_MAP.get(incident.severity, "Medium")},
            "project": {"key": JIRA_PROJECT_KEY},
            "labels": [incident.incident_type, incident.severity],
        }
    }

    if True: # calling Live API  / if mockmode then if True:
        ticket_id = _next_mock_id()
        print(f"  [Jira MOCK] Payload summary: {payload['fields']['summary']}")
        print(f"  [Jira MOCK] Issue created: {ticket_id}")
        return ticket_id

    # Real API call
    try:
        import requests
        token = base64.b64encode(f"{JIRA_EMAIL}:{JIRA_API_TOKEN}".encode()).decode()
        headers = {
            "Authorization": f"Basic {token}",
            "Content-Type": "application/json",
            "Accept": "application/json",
        }
        response = requests.post(JIRA_BASE_URL, json=payload, headers=headers, timeout=10)
        response.raise_for_status()
        issue_key = response.json()["key"]
        logger.info(f"Jira issue created: {issue_key}")
        return issue_key
    except Exception as e:
        logger.error(f"Jira API error: {e}")
        raise
