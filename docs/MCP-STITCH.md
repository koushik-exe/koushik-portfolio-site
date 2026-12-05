# Google Stitch MCP — audited setup

Status: audited 2026-12-05. Scope: the Google Gemini snippet for OpenCode, plus the
multi-key failover Koushik asked for. This is developer tooling, not a site dependency:
nothing here ships to Vercel and no package was added.

Stitch is used as a **design reference** only. Any screen it generates is re-drawn in this
stack, with copy from `PROFILE.md` and the ranked rules in `DESIGN.md` 1.3.1. Stitch output
is never pasted into the site.

---

## 1. The snippet Google Gemini gave us (saved for the record)

```json
{
  "$schema": "https://opencode.ai/config.json",
  "mcp": {
    "stitch": {
      "type": "remote",
      "url": "https://stitch.googleapis.com/mcp",
      "enabled": true,
      "oauth": false,
      "headers": {
        "Accept": "application/json",
        "X-Goog-Api-Key": "YOUR_STITCH_API_KEY"
      }
    }
  }
}
```

### What is correct

- The endpoint, `https://stitch.googleapis.com/mcp`, is Google's real Stitch MCP server.
- `X-Goog-Api-Key` is the right header for a Stitch API key.
- `oauth: false` is right for key-based auth; OAuth is a separate, hour-token-based path.
- `type: "remote"` is right for this hosted server.

### What is wrong or unsafe for this project

| Snippet | Problem | Fix |
| --- | --- | --- |
| `mcp.stitch` | V1 shape. OpenCode V2 puts servers under `mcp.servers`; the old shape is deprecated and the docs say V2 does not place names directly under `mcp`. | `mcp.servers.stitch` |
| `enabled: true` | Not a V2 field. V2 uses `disabled` and connects by default. | Omit it. |
| `X-Goog-Api-Key` in the header | A real key in a committed config is a rank-1 privacy leak, and `{env:STITCH_API_KEY}` does **not** read a project `.env` in OpenCode. OpenCode only injects `.env` into shell commands, not into `{env:...}` config substitution, so the header would resolve empty unless the key is exported in the shell that launched OpenCode. | Keys live in `.env`; a local bridge reads them at runtime. |
| One key | Stitch has no native key rotation in OpenCode. A key that hits its quota just fails. | Bridge rotates across `STITCH_API_KEY_1..n`. |
| `Accept: application/json` | Harmless, but the bridge sends the full `Accept: application/json, text/event-stream` header so SSE responses also parse. | Handled by the bridge. |

---

## 2. Stitch auth behaviour worth knowing

These were verified against the live endpoint on 2026-12-05:

- `initialize` and `tools/list` succeed **without any credentials**. `opencode mcp list`
  showing `stitch connected` therefore proves nothing about the key.
- A malformed/non-Stitch key (for example `invalid-test-key`) returns HTTP 200 with a
  JSON-RPC result: `"API keys are not supported by this API. Expected OAuth2 access
  token…"`.
- A Stitch-shaped but wrong key (`AQ.…`) returns HTTP 200 with:
  `"API key not valid. Please pass a valid API key."`
- Real Stitch keys start with `AQ.`. A Google AI Studio / Gemini key (`AIza…`) or a Google
  Cloud key will not work, even though it looks like a Google key.
- Auth and quota failures arrive as HTTP 200 `result.isError: true`, not as 401/429. A
  naive retry-on-status client cannot rotate keys. The bridge inspects the JSON-RPC body.
- Screen generation can take several minutes, so the MCP execution timeout is raised to
  30 minutes in `opencode.json`.

### Quota caveat (honesty)

Rotation helps only when the keys belong to **separate accounts/projects** (or separate
free-tier quotas). Several keys from the same Google account can share one quota, and then
all of them fail together. The bridge will report that clearly instead of pretending the
call succeeded.

---

## 3. Final committed config

`opencode.json` (no secrets in it):

```json
{
  "$schema": "https://opencode.ai/config.json",
  "mcp": {
    "servers": {
      "stitch": {
        "type": "local",
        "command": ["node", "scripts/stitch-mcp-bridge.mjs"],
        "cwd": ".",
        "timeout": {
          "execution": 1800000
        }
      }
    }
  }
}
```

`scripts/stitch-mcp-bridge.mjs` is a zero-dependency Node bridge (Node built-ins only):

- speaks MCP over stdio to OpenCode, and Streamable HTTP to Stitch;
- reads `STITCH_API_KEY`, `STITCH_API_KEY_1..n` and `STITCH_API_KEYS` from `.env` and
  from the process environment, in that order, deduplicated;
- keeps using the working key (sticky), then rotates automatically on auth/quota errors;
- puts a failed key on a cooldown (`STITCH_KEY_COOLDOWN_MS`, default 10 minutes), and
  honours `Retry-After`;
- does **not** retry timeouts, network errors or 5xx, so a generation is never started
  twice by accident;
- masks every key in logs (`key #2…a1b2`) and never prints a full key;
- re-reads `.env` on each call, so pasting a new key works without restarting OpenCode.

---

## 4. Add the keys (private, never committed)

`.env` is git-ignored (`.gitignore` ignores `.env*`; `.env.example` is the tracked
template). Add up to as many keys as needed:

```dotenv
STITCH_API_KEY_1=AQ...
STITCH_API_KEY_2=AQ...
STITCH_API_KEY_3=AQ...
# STITCH_KEY_COOLDOWN_MS=600000
```

Get keys from <https://stitch.withgoogle.com> → profile → **Stitch settings** → **API Keys**
→ **Create key**. Keys are shown once; copy straight into `.env`.

Do not paste a key into chat, a screenshot, a commit, a config file or an issue. The only
copy lives in `.env` on this machine.

---

## 5. Verify

```powershell
npm run stitch:check
```

This calls `list_projects` with each key in turn and prints `OK`/`FAIL` plus a masked key
and the reason. It exits non-zero when no key works. It does not touch OpenCode.

Then in OpenCode:

1. Save `opencode.json` or run `/reload`; if the server is already connected, `/mcps` →
   Stitch → reconnect.
2. Ask: “List my Stitch projects.” A real project list means the key works.
3. If every key is exhausted, the tool returns one error naming each key's masked id and
   reason. Wait for the cooldown, add another key, or replace the dead one.

No UI change yet: this document and the bridge only prepare the design tool. The next UI
phase still goes through `docs/UI-REFERENCES.md` and the full skill/research/snippet step.

---

## 6. Troubleshooting

| Symptom | Cause | Fix |
| --- | --- | --- |
| `stitch connected` but tools fail | Handshake/list are anonymous; the key is only checked on `tools/call`. | Run `npm run stitch:check` and read the masked reason. |
| `API keys are not supported by this API` | Wrong key type (Gemini `AIza…`, Cloud key, or empty). | Create a Stitch key (`AQ…`) in Stitch settings. |
| `API key not valid` | Revoked, mistyped, or key from a deleted account. | Replace that key. |
| All keys “cooling down” | Quota hit or several dead keys. | Wait for the cooldown, or add a key from another account. |
| Tool call takes minutes | Normal for `generate_screen_from_text`; execution timeout is 30 min. | Let it finish; do not start a duplicate. |
| Keys in `.env` not seen | OpenCode or the bridge started in another directory. | The bridge uses the project root; set `STITCH_ENV_FILE` if the file lives elsewhere. |
| Want OAuth instead | API-key path unavailable | Follow <https://stitch.withgoogle.com/docs/mcp/setup> (gcloud ADC + bearer token); tokens last about an hour. |

---

## 7. Privacy and honesty notes (ranked rules)

- **Privacy (rank 1):** real keys exist only in `.env`. `opencode.json`, `.env.example`
  and this document contain placeholders only. The bridge never logs a full key and never
  writes a key anywhere.
- **Honesty (rank 2):** Stitch is a design reference. Generated screens are not evidence of
  Koushik's work and will never be presented as such. Site copy still comes only from
  `PROFILE.md`.
- **Accessibility and motion (rank 3):** unaffected by this setup. Final UI work still has
  to pass the gates in `docs/UI-REFERENCES.md` section 7.
