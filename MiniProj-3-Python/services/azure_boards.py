# services/azure_boards.py — Azure Boards REST API integration

import logging
import base64

from config import MOCK_API, AZURE_BASE_URL, AZURE_PAT
from utils.decorators import log_call, retry

logger = logging.getLogger(__name__)

PRIORITY_MAP = {"critical": 1, "high": 1, "medium": 2, "low": 3}

_mock_counter = {"n": 0}


def _next_mock_id():
    _mock_counter["n"] += 1
    return f"MOCK-AZURE-{_mock_counter['n']:03d}"


@log_call
@retry(times=3, delay=1)
def create_azure_work_item(incident) -> str:
    """
    Create an Azure Boards Bug work item.
    Returns the work item ID (integer as string) or mock ID.
    """
    patch_payload = [
        {"op": "add", "path": "/fields/System.Title", "value": incident.title},
        {
            "op": "add",
            "path": "/fields/Microsoft.VSTS.Common.Priority",
            "value": PRIORITY_MAP.get(incident.severity, 2),
        },
        {
            "op": "add",
            "path": "/fields/System.AssignedTo",
            "value": incident.assigned_team,
        },
        {
            "op": "add",
            "path": "/fields/System.Description",
            "value": incident.description,
        },
    ]

    if True:   
        ticket_id = _next_mock_id()
        print(f"  [Azure Boards MOCK] Title: {incident.title}")
        print(f"  [Azure Boards MOCK] Work item created: {ticket_id}")
        return ticket_id

    # Real API call
    try:
        import requests
        pat_encoded = base64.b64encode(f":{AZURE_PAT}".encode()).decode()
        headers = {
            "Authorization": f"Basic {pat_encoded}",
            "Content-Type": "application/json-patch+json",
        }
        response = requests.post(
            AZURE_BASE_URL, json=patch_payload, headers=headers, timeout=10
        )
        response.raise_for_status()
        item_id = str(response.json()["id"])
        logger.info(f"Azure Boards work item created: {item_id}")
        return item_id
    except Exception as e:
        logger.error(f"Azure Boards API error: {e}")
        raise
