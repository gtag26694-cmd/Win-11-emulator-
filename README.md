# Windows 11 Emulator Project

**Project version: 4.1**  
**Platforms: Desktop and Mobile · One responsive web application**

A browser-based Windows 11-style desktop simulator with an experimental x86-64 virtual-machine workspace. The desktop shell provides a familiar Windows-inspired interface. The VM workspace opens a separate virtual PC emulator for supported guest operating systems.

> **Important:** This project is a web-based simulation, not a copy of Windows 11 and not a native Windows, macOS, iOS, or Android application. The desktop and mobile editions use the same codebase and automatically adapt to the screen size.

## Choose your edition

### Desktop Edition

For Windows, macOS, and Linux computers, including laptops and desktop PCs.

- Designed for a keyboard, mouse, or trackpad.
- Use the desktop shortcuts, Start menu, taskbar, and resizable app windows.
- Open the x86-64 VM workspace from its desktop shortcut or the Start menu.
- Best experienced in a current version of Chrome, Edge, Firefox, or Safari.

### Mobile Edition

For iPhone, iPad, and Android phones and tablets.

- Uses the responsive layout for smaller screens.
- Touch-friendly controls and app windows.
- Includes an optional on-screen keyboard for text entry.
- System Center and its navigation adapt to narrow screens.
- Best experienced in an up-to-date mobile browser. Rotate to landscape if a particular app needs more room.

There are **no separate desktop and mobile source folders or native installer packages**. Both editions are served from this repository and use the same responsive application.

## Quick start

### Open on a computer

1. Open the project’s GitHub Pages website (once Pages is enabled), or download/clone this repository.
2. If running a local copy, open `index.html` in a modern browser.
3. Complete the simulated startup and sign-in screens.
4. Open apps from the Start menu, taskbar, or desktop shortcuts.

### Open on a phone or tablet

1. Open the project’s GitHub Pages website in your mobile browser.
2. Wait for the simulated startup screen, then tap **Sign in**.
3. Tap desktop icons or taskbar buttons to open apps.
4. Use the on-screen keyboard button when you need to type and your device keyboard is not convenient.

### Enable GitHub Pages

1. Open this repository’s **Settings**.
2. Select **Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select branch `main` and folder `/(root)`, then save.
5. After GitHub Pages finishes deploying, open the published Pages URL on desktop or mobile.

## Current features

### Desktop and shell

- Windows-inspired startup, sign-in, lock, sleep, restart, and shutdown screens (simulated)
- Desktop shortcuts, centered taskbar, Start menu, app search, and system tray
- Draggable, resizable, minimizable, maximizable, and closable app windows
- Desktop context menu, quick settings, brightness control, clock, and calendar
- Local accent-color, wallpaper, and accessibility preferences

### Built-in apps

- **File Explorer:** simulated folders, create folders, browse locations, and open text files
- **Notepad:** multiple named notes, autosave, and download as a text file
- **Calculator:** arithmetic, percentages, square root, square, and reciprocal
- **Browser:** address/search bar and embedded websites where the destination permits framing
- **Terminal:** simulated desktop commands; it is not a real operating-system shell
- **Paint:** draw with adjustable brush and color, then export a PNG
- **Photos:** preview a locally selected image
- **Media Player:** play a locally selected audio file
- **Task Manager:** view and close desktop-simulator app windows
- **Calendar, Clock/Stopwatch, Widgets, App Library, and About**
- **System Center:** simulator processes, virtual services, package entries, local profiles, recovery points, and diagnostics
- **Mobile controls:** responsive touch layout and optional on-screen keyboard

### Experimental x86-64 virtual machine

- Opens the upstream v86_64 browser-based PC emulator.
- Alpine Linux 3.19 x86-64 is selected as the default guest profile.
- Includes VM restart and separate-tab launch options.
- The guest operating system runs inside the VM and is separate from the simulated desktop apps.

## Important limitations

- The Windows-style desktop and its built-in apps are browser-based simulations, not a booted copy of Windows.
- The embedded x86-64 VM is a separate third-party emulator. It can run only guest systems supported by that engine.
- The current VM configuration does **not** boot Windows 11. Its firmware and virtual hardware do not provide the complete Windows 11 requirements, including UEFI, TPM 2.0, and Secure Boot.
- The current engine has a guest-memory ceiling of 4 GiB, one emulated CPU, and no 3D GPU acceleration.
- Guest files are not automatically connected to the simulated desktop File Explorer.
- The Browser app cannot force websites to allow iframe embedding. Some sites must be opened separately.
- The desktop simulator's notes, preferences, and virtual folders use the current browser's local storage. The VM's own storage is managed separately by its emulator.
- Local simulator data is stored in the browser on that device. It is not automatically synchronized between desktop, phone, or tablet.
- Performance depends on the device and browser. The VM workspace is experimental and may be demanding on lower-powered devices.

## Project files

- `index.html` — desktop and taskbar structure
- `app.js` — desktop window manager and built-in apps
- `style.css` — visual design and responsive layout
- `boot.js` — simulated startup, sign-in, and power states
- `system.js` — simulated OS subsystems, System Center, and tablet controls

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
