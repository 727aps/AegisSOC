"""
Formatting utilities for asp-cli terminal and structured JSON outputs.
"""
from typing import Any
from rich.table import Table


def build_summary_table(title: str, headers: list[str], rows: list[list[Any]]) -> Table:
    """Construct a styled Rich Table for tabular terminal output."""
    table = Table(title=title, show_header=True, header_style="bold magenta")
    for header in headers:
        table.add_column(header)
    for row in rows:
        table.add_row(*[str(item) if item is not None else "" for item in row])
    return table
