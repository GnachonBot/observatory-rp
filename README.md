# The Observatory // Cortex Private Vault (V16)

A fictional interactive archive website. V8 revises **the presentation of the V6 archive** so visitors see Cortex's own files, as though they have gained access to his private recovery system. The dossiers are not a player briefing or a set of missions.

## V16 — Cinematic, minimalist blackout screen

- Rebuilt the V15 outage landing experience as a **single cinematic screen**. It now leads with a dramatic **“THE CITY HAS GONE DARK.”** headline, a subtle snow-covered city skyline, a cinematic single **NO SIGNAL** monitor, and just three compact telemetry readouts.
- All five failed camera feeds, detailed network telemetry, the scrolling failure log, and **RETRY CONNECTION** are now inside a dedicated **VIEW NETWORK DIAGNOSTICS** dialog, rather than cluttering the landing screen. The dialog closes with its Close button, Escape, or the backdrop, and handles keyboard focus.
- Reduced the size, density, and brightness of snow particles; kept blizzard haze, a distant radio mast and light interference. Added adaptive mobile layouts and reduced-motion support.
- The storm still blocks ordinary login while active. The underlying archive, dossiers, cinematic breach, soundscape, trace jammer, and narrative history are retained for the eventual storm-recovery release.
- Release marker is now **v16**, so visitors on earlier versions can get the existing **NEW VERSION AVAILABLE** prompt.

## V15 — Snowstorm surveillance blackout

- The storm outage mode replaces the normal login and archive experience while this story event is active. V16 redesigns the original dense V15 outage into a clean cinematic landing screen with on-demand diagnostics.
- All **five** fictional camera sectors (Casino, Harmony Radio Tower, Vinewood Sign, Downtown Los Santos, Sandy Shores) show **NO SIGNAL**. Animated drifting snowfall, frosted radio-interference effects, failed-camera static, an offline radar, power/connection loss indicators and a private Cortex memo establish the winter outage atmosphere.
- The **RETRY CONNECTION** button plays a local reconnection attempt and reports continued weather interference, without returning users to the archive. It does not consume login attempts or reset any saved state.
- Existing dossiers, cinematic hacking, five-level Trace Jammer, audio and all older Tiff clues remain in the repository; the blackout visually obscures access but does not delete those systems. To restore the usual site, remove `storm-outage` from the `body` class in `index.html`, remove the `stormOutage` panel (and optionally the `storm.js` script), and publish a new release.
- The citywide surveillance animation also checks `body.storm-outage` and does not run while the outage is active.
- `index.html` is now tagged **v15** so visitors with the V13+ update detector receive a refresh alert for this storm event.
- **storm.js** is now an eleventh repository-root file. All snowfall, outage status, weather warnings and camera failures are fictional website effects, not real weather monitoring or real camera/network outages.

## V14 — Casino perimeter movement alert

- **MOVEMENT DETECTED / OUTSIDE CASINO** is the most recent visual flag. A figure might resemble Tiff, but identification is **unconfirmed**. The last signal intercept remains **Harmony Radio Tower**, with **Vinewood Sign** older still.
- A dark, pulsing warning appears above the city camera section, and the dashboard memo and hero now reflect the **possible** sighting. A fifth simulated **CASINO-C03** camera feed joins Harmony, Vinewood, Downtown and Sandy Shores.
- Cortex's combined case, Tiff and Delilah Grace dossiers include new chronological incident entries and unsent notes. Every dossier displays the current casino movement alert, with previous radio signals preserved as historical records.
- Rotating camera status and the log prioritise the casino visual anomaly without claiming a confirmed facial match.
- The live-update marker is now **v14**. Browsers with V13 open can show the opt-in refresh notice for this release.
- All footage, movement, identification and camera sweeps are entirely fictional visual effects; no real cameras, personal locations or face recognition are accessed.

## V13 — Live update notifications

- The website now checks the publicly deployed `index.html` for a newer release roughly every **60 seconds** while the page is visible. It also checks after returning to the tab or reconnecting to the internet.
- When it detects a different published version, a **NEW VERSION AVAILABLE** alert appears, with **REFRESH NOW** (reload the site with a fresh URL) and **LATER** (dismiss until another release) controls. There is **no automatic reload**, so someone reading Cortex's files or playing a game is never forcibly interrupted.
- The alert is hidden during active terminal, minigame, cinematic breach, reboot, and location-cutoff screens.
- For each subsequent website release, **increment `<meta name="observatory-release" content="v14">` inside `index.html`** to the new release number. Without changing this marker, the update detector cannot distinguish a new release from the current one. Version query strings on changed assets (e.g. `styles.css?v=14`) should also be incremented to avoid stale browser caches.
- New file `release-check.js` is required at the repository root. There are now **ten** main root files: `index.html`, `styles.css`, `data.js`, `archive.js`, `audio.js`, `app.js`, `surveillance.js`, `breach.js`, `release-check.js`, `README.md`.
- Already-open older browser tabs that have **not yet loaded the V13 detector** cannot display this notice until refreshed once. Future releases will be detected by those tabs.
- The check is same-origin and entirely browser-side. It sends no usage data and requires no server or third-party service.

## V12 — Cinematic intrusion and darker horror soundtrack

- The **repetitive Power Overload and Brute Force entry games are retired from the public login flow**. Open the emergency terminal and select **EXECUTE ARCHIVE BREACH** (or type `breach`, `hack`, `inject`, or `override`). A full-screen, roughly 9-second, automatically animated fictional intrusion shows moving hex streams, forged credentials, a security watchdog alarm, escalating decryption and a final reboot.
- The animation requires only one click, does not consume a login attempt, and can be aborted with **TERMINATE LINK** or Escape. Completing it opens the same temporary, name-only gateway as before.
- The full **five-level Trace Jammer** memory game remains accessible from the archive console; completing it still disables the five-minute session trace for that browser-tab session.
- The **cortex / element12** primary login is unchanged, as are archive dossiers, Harmony signal, simulated surveillance, and the approximately 20-second cutoff screen.
- Original browser-generated soundtrack substantially rebuilt with **deep layered drones, chromatic clashes, low heartbeats, distant metallic groans, a faster intrusion soundscape, and a lower, menacing cutoff siren**. Added a speaker-friendly 200–250 Hz overtone. Existing AUDIO ON/OFF, volume slider, and TEST MUSIC remain.
- New root-level file **breach.js** is required. Site now contains **nine** main root files: `index.html`, `styles.css`, `data.js`, `archive.js`, `audio.js`, `app.js`, `surveillance.js`, `breach.js`, `README.md`.
- These are purely theatrical local effects, not real unauthorised computer access, geolocation, facial recognition, or live camera surveillance.

## New in V11 — Harmony Radio Tower / citywide facial-correlation simulation

- **New story intercept:** A new Tiff-associated signal is logged at **Harmony Radio Tower**. The **Vinewood Sign** remains the previous signal, not the latest lead. No current position or confirmed image of Tiff has been obtained.
- The archive dashboard and **all 16 dossier views** display a cross-index strip with the newest Harmony trace.
- An **animated citywide surveillance panel** runs automatic simulated scan cycles across Harmony, Vinewood, Downtown Los Santos and Sandy Shores. Feed images, scan lines, facial targeting boxes, rolling activity messages and unverified candidate states are locally generated visual effects.
- **FORCE NEW SCAN** manually triggers another sweep and an existing sound effect. No real camera, facial recognition, location permission or external service is used.
- Cortex's private notes and linked cases now reference the Harmony intercept and expanded sweeps while keeping his knowledge limited; Delilah's memory recovery remains unknown to him.
- New file **surveillance.js** is required. Publish **nine** root-level website files (index.html, styles.css, data.js, archive.js, audio.js, app.js, surveillance.js, breach.js, README.md).

## What changed in V10

- Corrected the withdrawn file name to **The Sanctuary**.
- Updated the dossier to **Delilah Grace**, formerly **Delilah Payne**, including linked references.
- The Trace Jammer memory minefield has **5 increasingly difficult levels** with grids from 4×4 to 6×6, more safe blocks and shorter previews. Three lives carry across all five levels. Only clearing every level disables the archive timer.
- The five-minute countdown continues during the challenge; failure lets the player restart without using a login attempt.

## Previous version V9

- The archive terminal has a new **03 // TRACE JAMMER** memory-minefield module (command: `mines`, `jammer` or `03`).
- A 4 × 4 board displays six safe blocks for seven seconds, then hides them. Select all six from memory; three mine strikes fail the run. Retrying does not spend an access attempt.
- A success disables the five-minute archive trace for the remainder of that browser-tab session (including refresh). It also disables the archive terminal's own shell timeout. The countdown reads `DISABLED`.
- Normal five-minute timeout and the extended location-found animation remain active until the minigame is won. Access through the main login or emergency recovery still works as before.
- This is a fictional, entirely client-side system. The archive remains public on GitHub Pages.

## Prior changes in V8

- Archive sessions end after **05:00** instead of 02:00.
- An open emergency/archive terminal shell has its own **05:00** auto-close timer; entering a game closes the shell timer.
- The “YOUR LOCATION HAS BEEN FOUND” screen lasts approximately **20 seconds** before returning to the login.

## What changed in V7

- The archive is titled **CORTEX // PRIVATE ARCHIVE**. The session identifies itself as a mirrored, unverified connection.
- The introductory directive has become **PERSONAL MEMO 001 // UNSENT** with internal cross-reference buttons.
- Instructions such as "Find the missing connections" have been replaced with the last known scan statuses and incomplete signal observations.
- The files use recovered incident chronology, internal analysis, unverified correlation tables, private logs, and redaction markings instead of author/development commentary.
- "CORTEX NOTES" now appears as **PRIVATE LOGS** and the editable note pad as a **LOCAL BUFFER**.
- The lore from V6 remains: Cortex cannot find Tiff; Delilah is his lead; Delilah's memory recovery is unknown to Cortex; Echo, Black Vein, Veil, Element12, MIB and the three crossed-out files remain.

## What remains unchanged

- First login: `cortex` / `element12`.
- Five-login-attempt limit and emergency terminal.
- Automatic cinematic terminal breach in place of the old Power Overload and Brute Force entry challenges.
- Cinematic intrusion, reboot, and name-only temporary session; five escalating levels remain in the archive Trace Jammer.
- Five-minute archive sessions followed by an approximately 20-second simulated location-found trace before reset.
- Adaptive background soundscape, effects, mute toggle, music volume and test button.
- The complete 16-file dossier archive, including search, redacted records, and locally saved notes.

## Publish on GitHub Pages

1. Extract this ZIP.
2. Upload all **eleven files** to the root of your existing `observatory-rp` GitHub repository, replacing the old versions.
3. Commit. GitHub Pages updates the published site automatically when configured to deploy from `main` / `/(root)`.
4. If you still see the previous version, hard-refresh the page or reopen it in a private browser tab to avoid cached JavaScript.

There is no build step or external dependency; the main entry point is `index.html`.

## Important hosting note

This website is a fictional game interface. GitHub Pages is public static hosting: the displayed login is not secure authentication and anyone can download the dossier data or see the credential values in JavaScript. Use only fictional or otherwise publicly shareable content. The location-found sequence is simulated and does not track the visitor.