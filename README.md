# Windows 11 Simulator + x86-64 VM workspace

A browser-based desktop shell with an experimental embedded x86-64 virtual machine workspace. The desktop apps remain simulations; the separate x86-64 VM app embeds the v86_64 open-source PC emulator project.

## Included features

### Desktop experience
- Desktop shortcuts, centered taskbar, Start menu, app search and system tray
- Draggable, resizable, minimizable, maximizable and closable app windows
- Desktop right-click menu, quick settings, brightness control, clock and calendar
- Local preferences for accent color and wallpaper

### Built-in apps
- **File Explorer:** simulated folders, create folders, browse locations and open text files
- **Notepad:** multiple named notes, autosave, and download as a text file
- **Calculator:** arithmetic, percentages, square root, square and reciprocal
- **Browser:** search/address bar and embedded web pages where sites permit
- **Terminal:** simulated commands such as help, date, time, apps, dir and systeminfo
- **Paint:** draw with adjustable brush/color and export PNG
- **Photos:** preview a locally selected image
- **Media Player:** play a locally selected audio file
- **Task Manager:** view and close simulator app windows
- **Calendar, Clock/Stopwatch, Widgets, App Library and About

### Experimental x86-64 virtual machine\n- Added an x86-64 VM workspace that embeds the v86_64 browser PC emulator manager.\n- The upstream engine reports support for 64-bit Linux guests and legacy 32-bit guests.\n- Guest OS images are selected and run by the VM manager; this project does not bundle operating-system images.\n- Windows 11 is not supported by this embedded engine at this stage. Its emulated device/firmware capabilities do not provide the complete Windows 11 platform requirements.\n- The VM runs as a separate embedded page; it is not yet integrated into the simulated desktop file system or window process model.\n\n### Simulated OS core (Version 3.0)
- **System Center:** overview, live simulator processes, virtual services, storage usage, packages, profiles and recovery
- **Service manager:** start and stop optional virtual services; required services remain protected
- **Package manager:** install or remove optional simulator package entries
- **Local profiles:** create and switch between simulator-only user profiles
- **Recovery:** create up to eight local restore points and restore simulator data
- **Diagnostics:** run checks against the simulator's own browser-based components
- **Terminal additions:** oshelp, tasklist, services, diskinfo, profiles, packages and restorepoints
- **Tablet controls:** an on-screen keyboard and larger touch-friendly System Center layout

The System Center is opened from its desktop icon, Start menu pin or taskbar button. These subsystems are simulated and do not manage the host device or run native applications.

## Run it

Open index.html in a modern browser, or enable GitHub Pages:
1. Open the repository Settings.
2. Choose Pages.
3. Under Build and deployment, choose Deploy from a branch.
4. Select branch main and folder / (root), then save.

## Important limitations

The desktop shell and its built-in apps are simulations. The x86-64 VM workspace is a separate embedded third-party emulator and can boot only guest systems supported by that engine. It does not currently boot or install Windows 11, run Windows 11 applications, or connect guest storage to the simulated File Explorer. The browser app can only work with files the user explicitly selects. Embedded websites may refuse to load in an iframe. Notes, preferences and virtual folders are stored in the current browser's local storage.

## Files

- index.html — desktop and taskbar structure\n- x86-64 VM workspace — embeds the v86_64 VM manager hosted by its upstream project
- style.css — visual design and responsive layout
- app.js — desktop window manager and built-in apps
- boot.js — simulated startup, sign-in and power states
- system.js — virtual OS subsystems, System Center and tablet controls

## License

MIT


### Version 3.5 — iPhone and embedded-browser refinements
- Tuned the phone taskbar so its app strip and system tray have separate, predictable space on narrow screens.
- Made Start and Search panels fit within the available phone viewport and improved text-field sizing when the keyboard is shown.
- Reworked the Browser window as a flex layout so its address field and page view retain usable space on mobile.
- Changed the Browser address and home search fields to plain text inputs with mobile-friendly keyboard hints, and focus the address field during the native touch gesture.
- Reflowed File Explorer so its toolbar, horizontal location strip and file list use the available window height.
- Tested JavaScript syntax before publishing. Device testing is still needed in the ChatGPT in-app browser.


### Version 3.6 — keep web navigation inside the emulator
- The Browser app now loads web pages in a sandboxed frame that prevents pages from navigating the top-level emulator tab away.
- Links and ordinary navigation stay in the Browser frame when the site supports embedded browsing.
- Plain-text searches use Google's iframe-oriented search parameter where supported.
- The external-arrow control is explicitly labeled as an option to leave the emulator; it is not used automatically.
- Some sites deliberately block iframes or require browser features that sandboxing restricts. Those sites cannot be forced to work inside a browser-only simulator; use the external control only when needed.

- ### credits: me (so far)


## Version 3.7 — built-in Browser search
- Added an in-emulator search screen powered by the Wikimedia public API.
- Search results appear inside the Browser app; selecting a result opens an in-app article summary.
- Back, forward, refresh, and Home work across search results, article summaries, and website views.
- Direct website addresses still open in the embedded viewer when the destination permits iframe embedding.
- Built-in search covers Wikipedia articles, not the entire web, and does not bypass website embedding restrictions.


## Version 3.8 — web search and website navigation
- Added a Web search action that loads Google search results inside the Browser window using its iframe-compatible search URL.
- Direct website addresses continue to load in the embedded viewer where permitted by each website.
- Some websites deliberately prohibit embedding; those require the external-open option or an alternate in-app integration.


## Version 3.9 — Browser compatibility improvements

- Updated the Browser home screen with direct shortcuts for Google, YouTube, and Wikipedia.
- Web searches open Google results inside the simulator's browser frame.
- Direct YouTube video, Shorts, and youtu.be links are converted to YouTube's privacy-enhanced embed player when a video ID is recognized.
- Added a delayed compatibility panel with retry and an option to open the current address in Safari when a page remains blank or blocks embedded display.
- Improved mobile browser layout and iframe sizing.

**Important limitation:** This remains a browser-hosted simulator. Websites can prevent embedding through their own security policies, and the simulator cannot override those policies or guarantee every site will render inside its window. Use the Safari fallback for sites that disallow embedded browsing.


## Version 4.1 — first 64-bit guest boot target
- Changed the x86-64 VM workspace to request the upstream v86_64 Alpine Linux 3.19 profile by default.
- Added a restart button and separate-tab fallback for the Alpine profile and VM manager.
- Added a Windows 11 hardware-readiness checklist based on the current emulator platform: x86-64 baseline CPU, SeaBIOS, no TPM 2.0/Secure Boot implementation, up to 4 GiB guest physical memory, and 2D-only graphics.
- Loading the embedded VM manager does not prove the guest has finished booting. Confirm the Alpine shell appears before treating the guest boot as successful.
- Windows 11 is not bootable in this configuration. The next platform step requires UEFI firmware, TPM 2.0, Secure Boot support, and substantially more usable memory.
