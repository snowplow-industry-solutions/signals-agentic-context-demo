# Workshop — set up your Signals assets

Run one notebook to create the Snowplow **Signals** assets the **Signal Shop** demo needs in
_your own_ account.

It creates:

- a **stream attribute group** `web_session_attributes`, keyed on `domain_sessionid`
  (page views, engagement pings, unique pages, last page, product-page views), and
- a **service `web_agent_context`** — the exact service the demo app reads.

> Tracking plans (governance) aren't required for the demo — events flow to Signals regardless.
> If you want them, create the **Base Web** and **Ecommerce** templates in one click each from
> **Console → Tracking plans → Templates**.

## Prerequisites

- Python 3.9+ with Jupyter (or use [Google Colab](https://colab.research.google.com/) — no local setup).
- A Snowplow account with **Signals enabled**.
- Four values from [Snowplow Console](https://console.snowplowanalytics.com):
  **Organization ID** and **Signals API URL** (both under _Signals → Overview_), and an
  **API key** + **API key ID** (generate under your account's API keys).

## Run it

Open [`setup_signals.ipynb`](setup_signals.ipynb) and run the cells top to bottom.

**Locally:**

```bash
cd workshop
python -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
jupyter lab   # then open setup_signals.ipynb
```

**In Colab (recommended):** upload `setup_signals.ipynb`, then add your credentials as
**Secrets** (the 🔑 icon in the left sidebar) and toggle **Notebook access** on for each.
The config cell reads them securely via `google.colab.userdata` — nothing sensitive is stored
in the notebook. Use these secret names:

| Secret name | Value |
| --- | --- |
| `SNOWPLOW_CONSOLE_ORG_ID` | your organization ID |
| `SNOWPLOW_CONSOLE_API_KEY` | your API key |
| `SNOWPLOW_CONSOLE_API_KEY_ID` | your API key ID |
| `SNOWPLOW_SIGNALS_BASE_URL` | your Signals API URL |
| `SNOWPLOW_OWNER_EMAIL` | your email |

**Running locally?** The config cell falls back to environment variables of the same names
(or just type the values into the cell):

```bash
export SNOWPLOW_CONSOLE_ORG_ID=...
export SNOWPLOW_CONSOLE_API_KEY=...
export SNOWPLOW_CONSOLE_API_KEY_ID=...
export SNOWPLOW_SIGNALS_BASE_URL=https://xxxxx.signals.snowplowanalytics.com
export SNOWPLOW_OWNER_EMAIL=you@example.com
```

Re-running is safe — publishing just updates the definitions.

## Then run the demo

Add your credentials to the demo app's `.env.local` (see the [root README](../README.md)),
start the app, and browse. Open the chat and the **"What Signals sees"** panel to watch
`web_session_attributes` populate for your session.
