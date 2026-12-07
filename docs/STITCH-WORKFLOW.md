# Google Stitch — operating procedure

Status: mandatory from 2026-12-07. Applies whenever the owner says "Use Google Stitch".
Companion files: `docs/MCP-STITCH.md` (connection, keys, auth quirks) and
`docs/STITCH-RUNS.md` (the log of what was actually generated).

Stitch is a **design reference**. Nothing it generates is pasted into the site, and no Stitch
package becomes a dependency. The site is rebuilt with this project's tokens and components, and
every word still comes from `PROFILE.md`.

---

## 1. The invariant

A **screen resource** (`projects/{p}/screens/{s}`) and a **screen instance** (`projects/{p}` →
`screenInstances[]`) are different objects.

Generation can succeed, return a screen resource, and leave the project canvas empty.
`list_screens` and `get_project.screenInstances` only see instances. An empty project is not
proof that generation failed, and a successful generation is not proof that anything was saved.

The chain is always:

**generate → verify resource → inspect project → attach → verify project → retrieve → implement → test**

Never stop before the project-level verification.

---

## 2. Before generating

1. **Check the existing project first.** `list_projects`, then `get_project` and `list_screens`
   on the project that already covers this section. Reuse it when it fits; a new project is for
   a genuinely new exploration.
2. **Verify access.** `npm run stitch:check` reads `.env` without involving OpenCode and reports
   whether a key can list projects. Stitch reports auth and quota failures as HTTP 200 with
   `result.isError`, so a green MCP connection proves nothing.
3. **Read the current build.** The section's component, `DESIGN.md`, the token names in
   `src/app/globals.css`, and the published facts in `PROFILE.md`.
4. **Write the plan before the prompt.** The section's job, its exact content, and its
   375 / 768 / 1280 behaviour. The mock is judged against that plan, not the reverse.

---

## 3. Generation

```
tools.stitch.generate_screen_from_text({
  projectId: "9757286514949987213",   // bare id, no "projects/" prefix
  prompt: "…",
  deviceType: "DESKTOP",              // MOBILE | DESKTOP | TABLET | AGNOSTIC
  modelId: "GEMINI_3_8_FLASH",        // or GEMINI_3_5_FLASH_LITE
  designSystem: "assets/…",           // optional; omit on a new project
})
```

The prompt names: the viewport, the section's single job, the layout grid, card span, palette
hexes, type families, radius, depth (or its absence), component inventory, the exact copy where
copy matters, and the content constraint ("no invented data"). Stitch renders flat single-width
images, so responsiveness is never delegated to it.

Immediately after the call, **capture and record**:

- the full `design.screens[].name` (the screen resource)
- `width`, `height`, `deviceType`, `title`
- the `screenshot.name` and `htmlCode.name`

Project the response instead of printing it: the payload is large. Read `design.screens[0].name`
and stop.

---

## 4. Attach — mandatory

`npm run stitch:attach -- --project <id> --screen <resource>` performs the whole step:

1. `get_screen` — the resource must exist
2. `get_project` — read the current instances
3. no-op when the screen is already attached (idempotent; no duplicates)
4. `update_project` with the **merged** instance list and `updateMask: ["screenInstances"]`
5. `list_screens` — must list the screen
6. `get_project` — the instance must be on the canvas

The underlying call, if done by hand:

```
tools.stitch.update_project({
  name: "projects/PROJECT_ID",
  screenInstances: [...existing, {
    sourceScreen: "projects/PROJECT_ID/screens/SCREEN_ID",
    type: "SCREEN_INSTANCE",
    width: 1280, height: 1024,   // canvas box, not the 2560x2048 render
    x: 0, y: 0,
    label: "Design Name",
    needsLayout: false,
  }],
  updateMask: ["screenInstances"],
})
```

Rules that matter:

- Use the real resource names and dimensions from the current response. Never reuse an old id.
- Send `[...existing, instance]`, not `[instance]` — the array replaces, so a lone instance
  silently drops the rest of the canvas.
- Do not re-send a failed request unchanged. Read the message, fix the argument.
- Do not claim a design is saved until `list_screens` **and** `get_project` both agree.

---

## 5. Retrieve

- `get_screen` for metadata, and for `screenshot` / `htmlCode` resource names.
- `tools.stitch.download_file` takes a **file** resource name
  (`projects/{p}/files/{f}`), not the `:download` URL. It returns either `html` or
  `image` (base64) plus `imageMetadata`.
- If a download returns an encoded envelope, inspect the format first. Pulling the
  `:download` URL directly with `X-Goog-Api-Key` from `.env` is the fallback; keys are never
  printed, logged or written outside `.env`.
- Read the HTML, not just the picture: the embedded Tailwind config is where its palette lives.
  A screenshot proves a mood; the markup shows the hierarchy.

---

## 6. Implement

- Reuse this project's primitives (`BentoCard`, `CardLabel`, `SectionOpener`, `Reveal`) and the
  tokens in `globals.css`. Add a presentation layer beside the facts; never inline mock copy.
- Facts come from `PROFILE.md` only. If the mock states something the profile does not, drop it.
- Keep the existing visual identity unless a redesign was requested.
- Build the responsive behaviour yourself: 375, 768 and 1280 are the acceptance widths.
- Motion obeys `DESIGN.md` 3.4: reduced motion renders the final state, nothing loops without a
  control, cleanup on unmount.

---

## 7. Verify

| Gate     | Check                                                                 |
| -------- | --------------------------------------------------------------------- |
| Resource | `get_screen` returns the screen                                       |
| Canvas   | `list_screens` lists it and `get_project.screenInstances` contains it |
| Layout   | Rendered at 375 / 768 / 1280, no horizontal overflow                  |
| Themes   | Light and dark                                                        |
| Motion   | `prefers-reduced-motion: reduce` leaves no animation and full opacity |
| Keyboard | Focus ring visible on every interactive element; 44px targets         |
| Copy     | Read back from the built HTML; only `PROFILE.md` facts                |
| Code     | `npx tsc --noEmit`, `npm run lint`, `npm run build`                   |

---

## 8. Error triage

Diagnose before changing anything. The causes are separable:

| Symptom                                      | Likely cause                                               | Check                                      |
| -------------------------------------------- | ---------------------------------------------------------- | ------------------------------------------ |
| `result.isError` about keys/quota            | key invalid, expired or out of quota                       | `npm run stitch:check`                     |
| Generation returns components, project empty | screen resource not attached                               | `get_screen` then `npm run stitch:attach`  |
| `get_screen` 404                             | wrong resource name or wrong project                       | compare project id in both names           |
| `update_project` fails                       | bad dimensions/type, or the screen is from another project | re-read the schema and the screen metadata |
| Screenshot download returns JSON             | envelope, not a raw image                                  | inspect `imageMetadata` / `html` fields    |

Never regenerate to fix a missing instance: the screen already exists and re-running costs quota.
Never assert success from the generation response alone.

---

## 9. Log every successful generation

In `docs/STITCH-RUNS.md`, record: date, project id, screen resource name, the **exact prompt**,
device type, model, whether it was attached, and how it was verified.

- Copy the prompt from the call that was actually made. Never rebuild it from memory and label it
  verbatim — `get_screen` may return `prompt: null`, so the log is often the only record.
- A run whose screen name was not captured is logged as unrecoverable, not reconstructed.
