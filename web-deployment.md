---
name: web-deployment
description: "TaskNote is also deployed as a web app on Vercel, opened in iPhone Safari and desktop browsers."
metadata:
  node_type: memory
  type: project
  originSessionId: 2315623e-20ba-4141-a34e-dd604a4a067f
  modified: 2026-12-15T16:05:46.123Z
---

The owner deploys TaskNote as a **web app on Vercel**, opened in Safari on iPhone and in
desktop browsers, in addition to the native iOS/Android preview.

**Why:** the app was built first as a native Expo app. Browser support is a real shipping
target, so anything native-only in the storage, file or UI layer breaks their live app.

**How to apply:** keep the app renderable and usable in a browser. State persists through
`src/lib/storage.ts`, which uses `window.localStorage` on web and AsyncStorage on native —
never reinstate `react-native-mmkv` or `expo-file-system` (expo-file-system is not
supported on web; an earlier backup feature that imported it crashed the web app). On web
the native tab bar renders as a floating pill fixed at the top of the viewport, so screen
roots carry `web:pt-20` to keep the header and the "+" button clear of it.
