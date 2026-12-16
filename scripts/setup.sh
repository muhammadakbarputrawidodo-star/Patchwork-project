#!/usr/bin/env bash
# One-time setup for a Claude Code cloud environment (or your own computer).
# Installs Playwright + Chromium so the tests in tests/ can run.
set -e
pip install --break-system-packages playwright 2>/dev/null || pip install playwright
python3 -m playwright install --with-deps chromium || python3 -m playwright install chromium
python3 build_g3.py
