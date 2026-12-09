# Windows 11 Simulator

A browser-based Windows 11-style operating-system simulation. It now includes a simulated firmware/boot sequence, boot manager stage, virtual kernel/service startup, sign-in screen, lock screen, power states and an interactive desktop session. It is not the actual Windows operating system or a virtual machine.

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

### Simulated OS core (Version 3.0)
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

This project is a front-end simulation. It cannot boot or install Windows, run EXE files, install Windows applications, access operating-system files, or provide real Windows services. The browser app can only work with files the user explicitly selects. Embedded websites may refuse to load in an iframe. Notes, preferences and virtual folders are stored in the current browser's local storage.

## Files

- index.html — desktop and taskbar structure
- style.css — visual design and responsive layout
- app.js — desktop window manager and built-in apps
- boot.js — simulated startup, sign-in and power states
- system.js — virtual OS subsystems, System Center and tablet controls

## License

MIT


### Version 3.1 — Browser and window polish
- Improved the in-simulator browser with address/search navigation, back, forward, refresh, home, open-in-new-tab and a direct-file-address action.
- Websites that prohibit iframe embedding may not render inside the simulator; open those in a normal Safari tab instead.
- Added open, close and minimize window transitions, respecting the device's reduced-motion preference.
- Browser downloads are handled by Safari/iPadOS. A downloaded Windows executable, Mac app or other native binary cannot be launched by this browser simulator.
- Apps that run inside the simulator must be web apps specifically built for its app environment; arbitrary downloaded code is not executed.


### Version 3.2 — Full interface animation pass
- Added a smoother animated transition from sign-in into the desktop, plus animated startup branding and profile reveal.
- Added entrance motion for Start, Search, Quick Settings and Calendar panels.
- Added desktop icon entrance effects, taskbar hover/press feedback, active-app pulse and animated notifications.
- Added a subtle animated desktop background glow and improved window focus/maximize transitions.
- Animations respect the device's reduced-motion preference.


### Version 3.3 — Personalization
- Expanded Settings > Personalization with more accent colors and five built-in wallpapers.
- Added custom image wallpaper selection (images up to 1.8 MB), saved locally in the browser.
- Added dark/light taskbar theme, centered/left taskbar alignment and a glass-effects toggle.
- Personalization choices persist when the simulator is reopened in the same browser.


## Version 3.4 — Phone-friendly layout
- Added a compact, horizontally scrollable mobile taskbar with room for the system tray.
- Made app windows fill the phone screen while respecting device safe areas.
- Reworked Settings and System Center navigation into touch-friendly horizontal tabs.
- Improved the browser toolbar, address field sizing, File Explorer navigation, Start menu, and quick panels for narrow screens.
- Added larger touch targets and iOS safe-area support. This remains a browser-based simulator, not a native Windows environment.


### Version 3.5 — iPhone and embedded-browser refinements
- Tuned the phone taskbar so its app strip and system tray have separate, predictable space on narrow screens.
- Made Start and Search panels fit within the available phone viewport and improved text-field sizing when the keyboard is shown.
- Reworked the Browser window as a flex layout so its address field and page view retain usable space on mobile.
- Changed the Browser address and home search fields to plain text inputs with mobile-friendly keyboard hints, and focus the address field during the native touch gesture.
- Reflowed File Explorer so its toolbar, horizontal location strip and file list use the available window height.
- Tested JavaScript syntax before publishing. Device testing is still needed in the ChatGPT in-app browser.
