# Project architecture rules

- Keep medication reminders as a browser-side feature with explicit limits; reliable background and lock-screen alarms require a native app or backend push because browsers suspend pages.
- Store each signed-in user's dose schedule in the Cloud `dose_schedules` table with row-level ownership so schedules are private and sync across their sessions.
- Read standalone test page content from `site_texts` through a public-key server function; keep the route direct-only and omit literal fallback content so stored text remains authoritative.