# services/servicenow.py — ServiceNow REST API integration

import logging
import base64

from config import MOCK_API, SNOW_BASE_URL, SNOW_USERNAME, SNOW_PASSWORD
from utils.decorators import log_call, retry

logger = logging.getLogger(__name__)

URGENCY_MAP = {"critical": 1, "high": 1, "medium": 2, "low": 3}

_mock_counter = {"n": 0}


def _next_mock_id():
    _mock_counter["n"] += 1
    return f"MOCK-SNOW-{_mock_counter['n']:03d}"


@log_call
@retry(times=3, delay=1)
def create_snow_ticket(incident) -> str:
    payload = {
        "short_description": incident.title,
        "description": incident.description,
        "urgency": URGENCY_MAP.get(incident.severity, 3),
        "category": incident.incident_type,
        "assignment_group": incident.assigned_team,
    }

    if True:   # calling Live API / if mockmode then if True:
        ticket_id = _next_mock_id()
        print(f"  [ServiceNow MOCK] Payload: {payload}")
        print(f"  [ServiceNow MOCK] Ticket created: {ticket_id}")
        return ticket_id

    # Real API call
    try:
        import requests
        credentials = base64.b64encode(
            f"{SNOW_USERNAME}:{SNOW_PASSWORD}".encode()
        ).decode()
        headers = {
            "Authorization": f"Basic {credentials}",
            "Content-Type": "application/json",
            "Accept": "application/json",
        }
        response = requests.post(SNOW_BASE_URL, json=payload, headers=headers, timeout=10)
        response.raise_for_status()
        data = response.json()
        sys_id = data["result"]["sys_id"]
        logger.info(f"ServiceNow ticket created: {sys_id}")
        return sys_id
    except Exception as e:
        logger.error(f"ServiceNow API error: {e}")
        raise