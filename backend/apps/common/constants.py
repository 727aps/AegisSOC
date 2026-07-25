"""
System-wide constant definitions for Agentic SOC Platform backend.
"""

# Default pagination constants
DEFAULT_PAGE_SIZE = 20
MAX_PAGE_SIZE = 100
PAGE_SIZE_QUERY_PARAM = "page_size"

# Redis & Cache TTL constants (in seconds)
DASHBOARD_METRICS_CACHE_TTL = 300
SYSTEM_CONFIG_CACHE_TTL = 600

# Authentication & Headers
API_KEY_HEADER_NAME = "HTTP_X_API_KEY"
AGENT_VERSION_HEADER = "HTTP_X_AGENT_VERSION"

# Standard Response Messages
MSG_RESOURCE_NOT_FOUND = "The requested resource was not found."
MSG_PERMISSION_DENIED = "You do not have permission to perform this action."
MSG_INVALID_INPUT = "Invalid payload or parameter format."
