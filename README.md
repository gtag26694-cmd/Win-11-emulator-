# Windows 11 Emulator Project

**Current version: 4.1**

A browser-based desktop project with an experimental embedded x86-64 virtual machine. The desktop shell provides a Windows-style interface; the x86-64 VM workspace runs a separate virtual PC emulator for supported guest operating systems.

## Device editions

This project has two target editions, maintained from one shared codebase:

- **Desktop Edition** — for Windows, macOS and Linux PCs, including both laptops and desktop computers. Designed for keyboard, mouse and trackpad use.
- **Mobile Edition** — for phones and tablets, including iPhone, Android and iPad. Uses the responsive touch-friendly layout.

There are no separate device-specific repositories or duplicate builds. The same project is intended to adapt its layout to the available screen size and input method. Device-specific interaction improvements will be added to this shared codebase.

## Current features

### Desktop interface
- Desktop shortcuts, centered taskbar, Start menu, app search and system tray
- Draggable, resizable, minimizable, maximizable and closable app windows
- Desktop context menu, quick settings, brightness control, clock and calendar
- Local accent-color and wallpaper preferences

### Built-in desktop apps
- **File Explorer:** simulated folders, create folders, browse locations and open text files
- **Notepad:** multiple named notes, autosave and download as a text file
- **Calculator:** arithmetic, percentages, square root, square and reciprocal
- **Browser:** address/search bar and embedded websites where the destination permits framing
- **Terminal:** simulated desktop commands
- **Paint:** draw with adjustable brush/color and export PNG
- **Photos:** preview a locally selected image
- **Media Player:** play a locally selected audio file
- **Task Manager:** view and close desktop-simulator app windows
- **Calendar, Clock/Stopwatch, Widgets, App Library and About**
- **System Center:** simulator processes, virtual services, package entries, local profiles, recovery points and diagnostics

### Experimental x86-64 virtual machine
- Opens the upstream v86_64 browser-based PC emulator with the Alpine Linux 3.19 x86-64 profile selected by default.
- Includes VM restart and separate-tab launch options.
- The guest operating system runs inside the VM; it is separate from the simulated desktop apps.

## Run the project

Open `index.html` in a modern browser, or enable GitHub Pages:

1. Open the repository **Settings**.
2. Choose **Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select branch `main` and folder `/(root)`, then save.

## Important limitations

- The Windows-style desktop and its built-in apps are browser-based simulations, not a booted copy of Windows.
- The embedded x86-64 VM is a separate third-party emulator. It can run only guest systems supported by that engine.
- The current VM configuration does **not** boot Windows 11. Its firmware and virtual hardware do not provide the complete Windows 11 requirements, including UEFI, TPM 2.0 and Secure Boot.
- The current engine has a guest-memory ceiling of 4 GiB, one emulated CPU, and no 3D GPU acceleration.
- Guest files are not automatically connected to the simulated desktop File Explorer.
- The Browser app cannot force websites to allow iframe embedding. Some sites must be opened separately.
- The desktop simulator's notes, preferences and virtual folders use the current browser's local storage. The VM's own storage is managed separately by its emulator.

## Project files

- `index.html` — desktop and taskbar structure
- `app.js` — desktop window manager and built-in apps
- `style.css` — visual design and responsive layout
- `boot.js` — simulated startup, sign-in and power states
- `system.js` — simulated OS subsystems, System Center and tablet controls

## Current release notes — Version 4.1

- Added an x86-64 VM workspace using the upstream v86_64 emulator.
- Set Alpine Linux 3.19 x86-64 as the default guest boot profile.
- Added VM restart and separate-tab launch controls.
- Added a Windows 11 hardware-readiness panel explaining the current platform limitations.
- A loaded VM page does not by itself confirm a successful guest boot; the Alpine login prompt or shell must appear.

## Credits

- Project desktop shell and integration: this repository
- x86-64 virtual machine engine: [v86_64](https://github.com/portlandhodl/v86_64)

## License

MIT
