# Changelog

All notable changes to this site are recorded here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/), the versions follow
[Semantic Versioning](https://semver.org/spec/v2.0.0.html), and each version is a git
tag `vX.Y.Z` on the commit it describes.

The version lives in `package.json` and nowhere else. `tools/check_release.mjs` runs in
CI and refuses a version with no dated section here.

## [Unreleased]

### Changed

- The site is served by Cloudflare, as an assets-only Worker on arzaroth.com, instead of
  the rack's web server. Shared downloads moved to files.arzaroth.com, and the old
  `arzaroth.com/files/` links redirect there.

## [0.11.0] - 2026-12-10

### Added

- MarcDown, the company the apps now ship under, has its own section in the room, on the
  desktop and in the rack, with a link to marcdown.dev: Nostragoalus, Rocket Vibe,
  Nightglass and its Antenne and Halcyon plugins, La Coincherie, Yaek, BlosSom, wyrmyon and
  Lumen. Its in-the-works names, Donjon, Herse, Rackmancy, Magister and Tacite, take the
  place of the two sealed ones, with their icons.
- token0, an operating system in assembly that boots into a language model, and Veil, a
  lock screen for Omarchy.

### Changed

- The four PS2 ports run on BozoEngine, three of them on Windows too, and their statuses
  say what plays today.
- Nostragoalus, wyrmyon and Lumen link to their repositories under MarcDownHQ, and
  c2c-conv is tagged Zig. Rocket Vibe leaves the friends' projects for MarcDown.

## [0.10.1] - 2026-12-10

### Fixed

- The rack says how to leave it: next to its name, `HEAD detached at v0.3.0` and an esc
  key, as git would put it. Esc and the name already led back, but nothing said so.
- `git checkout master`, `git switch -` and the like answer `Already on 'master'` in the
  desktop's terminals instead of an error, and `git switch v0.3.0` boots the rack like
  `git checkout v0.3.0`.

## [0.10.0] - 2026-12-10

### Added

- `git checkout v0.3.0` in any terminal on the desktop boots the design before it, the flat
  rack, inside the desktop, and its name leads back. `git tag` lists it. Like the desktop,
  it only shows in a frame.
- The rack holds what came after it: skills, smith, wyrmyon, Lumen, and a PS2 server for
  the recompiled games.

### Fixed

- The room shows the same counts as the desktop, read from GitHub when the site is built:
  the ouroboros line count and the friends' and upstream contributions. It showed the
  fallbacks.
- The room no longer freezes the page while it powers on, and the first server pulled out
  no longer stutters: the room builds in steps, its shaders compile in parallel and its
  textures upload before the first frame. On a laptop the longest freeze went from over a
  second to about a tenth of one.
- A slow machine lowers the room's quality without a pause: dropping bloom used to
  recompile every shader. Machines drawing under 13 frames a second lower it too, where
  they used to be left as they were.
- The room stops drawing once the boot screens cover it, so the boot no longer crawls on a
  slow machine.

### Changed

- The cat's fur has twelve layers on every screen, as on phones, is skipped when the cat is
  out of view, and is the first thing a slow machine thins out. It was most of what the
  GPU drew each frame.
- Only the light that is on redraws its shadow when a server moves.

## [0.9.1] - 2026-11-12

### Fixed

- The pointer reaches the room again: the hidden boot splash covered it and took every
  click, hover and drag.
- The floor lamp stands in the far right corner, out of the opening view, so it no longer
  glares at the visitor; it still lights the rack from the side.

## [0.9.0] - 2026-11-12

### Added

- j and k walk the rack, pulling out the next server down or up.
- After the boot screens, a splash with the desktop's mark and a progress bar, while the
  desktop loads.
- The Bozos' card shows the organisation's avatar.

### Changed

- The tiling desktop opens inside the room's page, in a frame, and `/desktop/` on its own
  leads back to the room.
- The floor lamp stands in the back corner, right of the rack, and glows a little less.

### Fixed

- The camera can no longer go under the floor or through the side wall, where everything
  seemed to float.
- On software WebGL the room drops shadows, bloom and fur, and frames keep to a budget,
  so the page stays responsive. The browser tests in CI failed on this.

## [0.8.0] - 2026-11-12

### Added

- The monitor on the desk shows the site as it was in 0.3.0, before the tiling desktop,
  until a server is pulled out.

### Changed

- The plant by the rack is a Chinese money plant in a terracotta pot, on a saucer, with
  round leaves on long stalks around a scarred stem.

### Fixed

- With reduced motion, a server's card shows its name and icon again.
- Shadows no longer stripe curved surfaces in the room.

## [0.7.0] - 2026-11-12

### Added

- The home page is a 42U rack in a living room, in 3D. Every server is a project: click one,
  or pick it in the list, and it slides out with its card, and the monitor on the desk
  shows it. A cat sleeps on top of the rack. The room follows the visitor's light or dark
  setting, and phones get their own framing and a lighter render.
- The Konami code dives into a server, runs its BIOS and boot screens, and lands on the
  tiling desktop.
- Without JavaScript or WebGL, the home page lists every server as a card.

### Changed

- The tiling desktop moved to `/desktop/`, and its logo leads back to the room.

## [0.6.0] - 2026-11-07

### Added

- Projects show their icon beside their name.
- Champions of Norrath among the PS2 ports, and a link to RecompWatcher.

### Changed

- The ps2 workspace presents The Bozos and BozoEngine, and the ports link to their
  repositories under The Bozos.

### Removed

- PS2Recomp from the friends' projects.

### Fixed

- The rack's panels stop the hover, so a server behind one no longer slides out.
- Contributions no longer lists MarcDownHQ and TheBozos repositories as upstream, and
  older contributions no longer fall off the list.
- Early years opens its introduction first, then the list, like the other workspaces.

## [0.5.0] - 2026-11-04

### Changed

- ouroboros's ring draws itself tier by tier, then a snake's head circles it, chasing its
  tail. A tier under the pointer lights its arc.
- Scrolling, or j and k, opens and closes a workspace's windows one by one, then carries on
  to the next workspace, on its main window. A notch of the wheel or a trackpad swipe opens
  one window, and dots in the bar count the windows open. A tabbed window's tabs come one
  step at a time too. The first view opens on the main window; a workspace reached
  directly opens whole. h and l still move the focus. On a phone and with reduced motion,
  every window shows at once.

## [0.4.1] - 2026-10-29

### Changed

- All three PS2 ports are playable: Smash Court Tennis Pro Tournament 2 and Fighting for
  One Piece left bring-up, and every port now draws with OpenGL.

## [0.4.0] - 2026-10-28

### Added

- New projects: Lumen, a home screen for Android TV, in self-hosting; smith and wyrmyon
  as tabs of the toolbox terminal; skills among the Claude Code tools; and a ps2
  workspace, on ctrl and 0, for three PlayStation 2 games recompiled to native Linux
  programs, a tab each.
- boubou's PS2Recomp fork among the friends' projects.
- The rack in self-hosting, in 3D: a server per service, coloured by role, to turn by
  dragging. A server under the pointer, or under its name in the list, slides out.
- Something happens on the Konami code.
- Terminal windows you can type in. Each program's name prints a sample of what it does,
  and the prompt is drawn after the owner's own.

### Changed

- The site is a tiling desktop instead of a rack. A bar holds one workspace per part of the
  work, switched with ctrl and 1 to 9 or 0, and each project is a window: a browser, a
  terminal, a file manager or a note. The focus follows the pointer, h, j, k and l move it
  from the keyboard, and m swaps a window into the main tile. The gauges, smith and wyrmyon
  share one terminal in the toolbox, a tab each, walked with tab and shift tab while the
  pointer is on it. On a phone, and without JavaScript, the windows stack in one column.
- The page is dark only.
- The friends' counts and the patches sent upstream come from GitHub, when the site is
  built and again in the visitor's browser, so a new pull request shows without a
  redeploy. The counts in `projects.ts` stand in when GitHub cannot be reached.
  rocket-vibe now shows 1,273 commits.

- ouroboros's line count comes from the `LOC:` line of its latest release notes, read at
  build time and again in the visitor's browser, so a new release shows without a
  redeploy. The build keeps a last known count for when GitHub cannot be reached.

## [0.3.0] - 2026-09-29

### Added

- A Claude Code server: c2c-conv, moved over from Apps, with resumove and t3cc.
- remuda in the Gauges section, threaded to TokenGauge, which meters its logins. It ships
  through selvedge too.
- BlosSom among the apps, with a link to its site.
- An Under wraps server, its LED dark, naming Magister and Rackmancy and nothing more.
- rocket-vibe among the friends' projects, counted in commits, and weeNetsoul upstream.

### Changed

- The early years show each project as a range, from first to last commit, sorted by the
  last one, without the star counts.
- Contributions list the projects, with the number of pull requests (or commits) and the
  years, and no longer describe the changes.

### Fixed

- The browser's back and forward buttons move between the servers visited. Switching
  server used to replace the history entry instead of adding one.

## [0.2.0] - 2026-09-24

### Added

- A favicon: the rack in miniature, three servers with their cable colours and lit LEDs,
  drawn on the 16 px grid. Also as an ICO, an Apple touch icon, 192 and 512 PNGs and a
  web manifest.

### Changed

- On load, the servers slide into the rack from the left instead of the right.

## [0.1.0] - 2026-09-24

### Added

- The page, laid out as a 42U rack. Each section is a server: Hello, Apps, Gauges,
  Workbench, ouroboros, Self-hosting, Contributions and Early years. Choosing one powers
  it up and shows its section. Every server is patched to a bar beside the rack, and the
  active cable carries traffic.
- J and K switch server from anywhere, the arrow keys move along the rack once a server
  has focus, and `#id` links open a section directly.
- On a phone the rack becomes a strip of servers across the top.
- Built with Astro. Copy lives in `src/data`, one component per section.
- Unit tests for the rack layout and an end-to-end suite that drives the built site in a
  desktop and a phone browser.
- `tools/deploy.sh` publishes `dist/` to arzaroth.com.

[Unreleased]: https://git.arzaroth.com/Arzaroth/portfolio/compare/v0.11.0...HEAD
[0.11.0]: https://git.arzaroth.com/Arzaroth/portfolio/compare/v0.10.1...v0.11.0
[0.10.1]: https://git.arzaroth.com/Arzaroth/portfolio/compare/v0.10.0...v0.10.1
[0.10.0]: https://git.arzaroth.com/Arzaroth/portfolio/compare/v0.9.1...v0.10.0
[0.9.1]: https://git.arzaroth.com/Arzaroth/portfolio/compare/v0.9.0...v0.9.1
[0.9.0]: https://git.arzaroth.com/Arzaroth/portfolio/compare/v0.8.0...v0.9.0
[0.8.0]: https://git.arzaroth.com/Arzaroth/portfolio/compare/v0.7.0...v0.8.0
[0.7.0]: https://git.arzaroth.com/Arzaroth/portfolio/compare/v0.6.0...v0.7.0
[0.6.0]: https://git.arzaroth.com/Arzaroth/portfolio/compare/v0.5.0...v0.6.0
[0.5.0]: https://git.arzaroth.com/Arzaroth/portfolio/compare/v0.4.1...v0.5.0
[0.4.1]: https://git.arzaroth.com/Arzaroth/portfolio/compare/v0.4.0...v0.4.1
[0.4.0]: https://git.arzaroth.com/Arzaroth/portfolio/compare/v0.3.0...v0.4.0
[0.3.0]: https://git.arzaroth.com/Arzaroth/portfolio/compare/v0.2.0...v0.3.0
[0.2.0]: https://git.arzaroth.com/Arzaroth/portfolio/compare/v0.1.0...v0.2.0
[0.1.0]: https://git.arzaroth.com/Arzaroth/portfolio/releases/tag/v0.1.0
