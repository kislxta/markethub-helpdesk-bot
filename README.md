# MarketHub Support — Telegram helpdesk bot with an operator desk · case study

**Site:** https://kislxta.github.io/markethub-helpdesk-bot/ (English · Українська · Русский)

A portfolio case study of a customer support bot for an online marketplace. The bot answers common questions from the help center (AI can phrase the answer, only from the article found); anything else becomes a ticket that goes to a free operator in a live web desk; the customer stays in Telegram. After closing, the customer rates the help, low ratings reach the admin at once, and the admin sees the metrics and exports them to Excel.

MarketHub, its customers, orders and operators are fictional.

## What is in this repository

Only the static case page (HTML, CSS, a few lines of JS, images and the demo videos) and the privacy policy page:

- `en/`, `uk/`, `ru/` — the case study in three languages
- `privacy/` — the MarketHub privacy policy in three languages
- `assets/` — styles, script, icon and media

## Stack of the bot

Python 3.12 · aiogram 3 · FastAPI · WebSocket · SQLAlchemy 2 (async) · SQLite / PostgreSQL · Alembic · APScheduler · Claude / OpenAI / Gemini / Ollama · rapidfuzz + pymorphy3 · openpyxl · argon2 · pytest · Telegram Bot API
