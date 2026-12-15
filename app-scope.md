---
name: app-scope
description: "What the app is, who asked for it, and the one rule for its scope"
metadata:
  node_type: memory
  type: project
  originSessionId: 4f98dd2a-344a-4a3c-9e76-d80dbe971384
  modified: 2026-12-12T23:50:16.776Z
---

The app is **TaskNote**, a deliberately plain German-language app for three things: a to-do
list (Aufgaben), notes (Notizen) and appointments (Termine). The owner asked in German for
"eine super einfache app … übersichtlich mit funktionen zum eingeben, sortieren, ändern und
löschen der daten, sonst kein schnickschnack" — no extras beyond those four actions.

The look is not a free choice: it reproduces three design mockups the owner attached
(`design/home.jpg`, `design/notizen.jpg`, `design/termine.jpg`, one per tab). The owner's
pictures win over starter guidance and over taste preferences.

**Why:** a later chat that "improves" the app with extra features or a new look would undo
the request.

**How to apply:** add features only when asked; when changing how a screen looks, compare
against the matching mockup in `design/` first. Everything is local-first (persisted
Zustand), no accounts, no backend.
