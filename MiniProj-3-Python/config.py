# config.py — API credentials and mock flag

MOCK_API = True  # Set to False to use real API credentials

# ServiceNow
SNOW_INSTANCE = "Ur_Servicenow_Instance"
SNOW_USERNAME = "Ur_Servicenow_Username"
SNOW_PASSWORD = "Ur_Servicenow_Password"
SNOW_BASE_URL = f"https://{SNOW_INSTANCE}.service-now.com/api/now/table/incident"

# Jira
JIRA_DOMAIN = "Ur_Jira_Domain"
JIRA_EMAIL = "Ur_Jira_Email"
JIRA_API_TOKEN = "Ur_Jira_API_Token"
JIRA_PROJECT_KEY = "Ur_Jira_ProjectKey"
JIRA_BASE_URL = f"https://{JIRA_DOMAIN}.atlassian.net/rest/api/3/issue"

# Azure Boards
AZURE_ORG = "your-org"
AZURE_PROJECT = "your-project"
AZURE_PAT = "your-personal-access-token"
AZURE_BASE_URL = ( f"https://dev.azure.com/{AZURE_ORG}/{AZURE_PROJECT}/_apis/wit/workitems/$Bug?api-version=7.1")

# Logging
LOG_LEVEL = "INFO"
LOG_FORMAT = "%(asctime)s [%(levelname)s] %(message)s"
# cleaned 
