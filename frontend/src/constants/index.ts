// System-wide layout and status constants for Agentic SOC Platform UI

export const APP_NAME = 'Agentic SOC Platform'
export const DEFAULT_PAGE_SIZE = 20
export const PAGE_SIZE_OPTIONS = [10, 20, 50, 100]

export const SEVERITY_COLORS: Record<string, string> = {
  critical: '#f5222d',
  high: '#fa541c',
  medium: '#fa8c16',
  low: '#faad14',
  info: '#1890ff',
}

export const STATUS_COLORS: Record<string, string> = {
  open: '#1890ff',
  investigating: '#722ed1',
  remediated: '#52c41a',
  closed: '#8c8c8c',
  resolved: '#52c41a',
}

export const RESOURCE_DISPLAY_NAMES: Record<string, string> = {
  cases: 'Cases',
  alerts: 'Alerts',
  artifacts: 'Artifacts',
  enrichments: 'Enrichments',
  playbooks: 'Playbooks',
  knowledge: 'Knowledge Base',
}
