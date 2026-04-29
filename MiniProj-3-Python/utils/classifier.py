# utils/classifier.py — Regex-based incident type and severity detection

import re

# --- Pre-compiled regex patterns ---

PATTERNS = {
    "network": re.compile(
        r"(\d{1,3}\.){3}\d{1,3}"           # IP address
        r"|tcp|udp|icmp|vlan|switch|firewall"
        r"|router|dns|packet|latency|bandwidth|subnet|gateway|ping|port|arp",
        re.IGNORECASE,
    ),
    "security": re.compile(
        r"breach|ransomware|brute.force|malware|phishing"
        r"|unauthorized|intrusion|exploit|vulnerability|attack|suspicious"
        r"|credential|threat|compromised|trojan|backdoor|injection",
        re.IGNORECASE,
    ),
    "app": re.compile(
        r"exception|error.code|nullpointerexception|http.?5\d{2}"
        r"|stack.trace|timeout|crash|heap|memory.leak|500|503|404"
        r"|api|microservice|deploy|build|runtime|null.pointer|application",
        re.IGNORECASE,
    ),
    "critical_kw": re.compile(
        r"outage|down|breach|ransomware|production|critical|offline|unavailable",
        re.IGNORECASE,
    ),
    "high_kw": re.compile(
        r"\btimeout\b|failing|unreachable|high|urgent|major|significant",
        re.IGNORECASE,
    ),
    "medium_kw": re.compile(
        r"slow|degraded|warning|intermittent|medium|moderate|partial",
        re.IGNORECASE,
    ),
}


def detect_type(text: str) -> str:
    """
    Returns 'network', 'security', 'app', or 'general' based on regex matching.
    Priority: security > network > app > general
    """
    if PATTERNS["security"].search(text):
        return "security"
    if PATTERNS["network"].search(text):
        return "network"
    if PATTERNS["app"].search(text):
        return "app"
    return "general"


def detect_severity(text: str) -> str:
    """
    Returns 'critical', 'high', 'medium', or 'low' based on keyword matching.
    Priority: critical > high > medium > low
    """
    if PATTERNS["critical_kw"].search(text):
        return "critical"
    if PATTERNS["high_kw"].search(text):
        return "high"
    if PATTERNS["medium_kw"].search(text):
        return "medium"
    return "low"
