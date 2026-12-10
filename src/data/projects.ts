import type { FriendSpec, Upstream } from '../scripts/github';

export interface Link {
  label: string;
  href: string;
}

export interface Part {
  name: string;
  icon?: string;
  href: string;
  note: string;
}

export interface Project {
  name: string;
  icon?: string;
  description: string;
  meta?: string;
  links?: Link[];
  parts?: Part[];
  wip?: boolean;
}

const gh = (repo: string) => `https://github.com/Arzaroth/${repo}`;
const bozos = (repo: string) => `https://github.com/TheBozos/${repo}`;
const md = (repo: string) => `https://github.com/MarcDownHQ/${repo}`;
const source = (repo: string): Link => ({ label: 'Source', href: gh(repo) });
const mdSource = (repo: string): Link => ({ label: 'Source', href: md(repo) });

export const elsewhere = [
  { label: 'GitHub', detail: '@Arzaroth', href: 'https://github.com/Arzaroth' },
  { label: 'Forgejo', detail: 'git.arzaroth.com', href: 'https://git.arzaroth.com/Arzaroth' },
  { label: 'APT repository', detail: 'deb.arzaroth.com', href: 'https://deb.arzaroth.com' },
  { label: 'MarcDown', detail: 'marcdown.dev', href: 'https://marcdown.dev' },
];

export const apps: Project[] = [
  {
    name: 'Nostragoalus',
    icon: '/icons/nostragoalus.svg',
    description:
      'A score-prediction game. Friends predict match scores, earn points for how close they get, and fight over per-competition and global leaderboards. Live crowd totals, bookmaker odds frozen at kickoff, one x2 joker per round, league chat. Football by default, and rugby union works too.',
    meta: 'TypeScript, Nuxt, Node or Bun',
    links: [{ label: 'Play', href: 'https://goal.arzaroth.com' }, mdSource('Nostragoalus')],
  },
  {
    name: 'La Coincherie',
    icon: '/icons/coincherie.svg',
    description: 'Play coinche with your friends when you live 800 km apart. Cameras on, your house rules.',
    meta: 'TypeScript, Svelte',
    links: [{ label: 'Sit at the table', href: 'https://coinche.arzaroth.com' }],
  },
  {
    name: 'Yaek',
    icon: '/icons/yaek.svg',
    description:
      'Pulls Thai text apart so you can read what someone wrote to you. Offline dictionary, tones derived from the spelling, and no network request you did not ask for.',
    meta: 'TypeScript, Expo, React Native',
    links: [{ label: 'Open Yaek', href: 'https://yaek.arzaroth.com' }],
  },
  {
    name: 'BlosSom',
    icon: '/icons/blossom.png',
    description:
      'Scan a document with your phone, then share, save or print it as one PDF or as photos. No account, and nothing leaves the phone unless you send it.',
    meta: 'TypeScript, Expo, React Native',
    links: [{ label: 'Get BlosSom', href: 'https://blossom.arzaroth.com' }],
  },
];

export const lumen: Project = {
  name: 'Lumen',
  icon: '/icons/lumen.svg',
  description:
    "Swaps the home screen of an Android TV or Google TV for one that looks like the Apple TV's, and debloats the TV on the way. Everything can be undone: apps are disabled, never uninstalled, and the TV is backed up first. Behind the apps, the night sky turns at the Earth's real rate.",
  meta: 'Java, Android TV',
  links: [mdSource('Lumen')],
};

export const wyrmyon: Project = {
  name: 'wyrmyon',
  icon: '/icons/wyrmyon.png',
  description:
    'Sends files, folders and text from one machine to another with a short code, like magic-wormhole, and to anyone who uses it. When both ends run wyrmyon, the transfer goes over iroh instead: direct whenever the network allows, checked piece by piece, and resumed if it drops. On the desktop and on Android.',
  meta: 'Rust, iroh, Flutter',
  links: [mdSource('wyrmyon')],
};

export const rocketVibe: Project = {
  name: 'Rocket Vibe',
  icon: '/icons/rocket-vibe.png',
  description:
    'A fast chat client for Rocket.Chat and Mattermost, with every account side by side in one rail and WhatsApp on the way. Native on each platform, GTK, SwiftUI and Android views, with its own Rust server for end-to-end encrypted rooms and voice.',
  meta: 'Rust, Linux, Windows, macOS, Android',
  links: [
    { label: 'Website', href: 'https://marcdownhq.github.io/rocket-vibe-website/' },
    mdSource('rocket-vibe'),
  ],
};

export const nightglass: Project = {
  name: 'Nightglass',
  icon: '/icons/nightglass.png',
  description:
    'An IPTV player for M3U playlists, Xtream Codes and Stalker portals: live TV with its guide, films, series and replay. Plugins bring sources of their own, as WebAssembly components.',
  meta: 'Rust, Tauri, Svelte, libmpv',
  links: [mdSource('nightglass')],
  parts: [
    {
      name: 'Antenne',
      icon: '/icons/antenne.svg',
      href: md('Antenne'),
      note: '107 French live channels, and the replays of France TV, arte.tv, TF1+, M6+ and more. No DRM.',
    },
    {
      name: 'Halcyon',
      icon: '/icons/halcyon.png',
      href: md('Halcyon'),
      note: 'YouTube channels, playlists and lives, with no yt-dlp. Not usable yet.',
    },
  ],
};

const app = (name: string) => {
  const p = apps.find((x) => x.name === name);
  if (!p) throw new Error(`no app named ${name}`);
  return p;
};

export const marcdown = {
  name: 'MarcDown',
  href: 'https://marcdown.dev',
  lede: 'My software company, in Lyon. The apps I first built for friends ship under its name now, on phones, desktops and the web, and it keeps looking after them.',
  apps: [app('Nostragoalus'), rocketVibe, nightglass, app('La Coincherie'), app('Yaek'), app('BlosSom'), wyrmyon, lumen],
  works: [
    { name: 'Donjon', icon: '/icons/donjon.png' },
    { name: 'Herse', icon: '/icons/herse.svg' },
    { name: 'Rackmancy', icon: '/icons/rackmancy.svg' },
    { name: 'Magister', icon: '/icons/magister.svg' },
    { name: 'Tacite', icon: '/icons/tacite.svg' },
  ],
};

export const tools: Project[] = [
  {
    name: 'c2c-conv',
    icon: '/icons/c2c-conv.svg',
    description:
      'Share one Claude Code session with a second person. They watch it live, and when you let them, they type into it as if they were you. The Cs in c2c could be Claude, Codex... or even clown. Ever heard of clown to clown conversation?',
    meta: 'Zig, TypeScript',
    links: [source('c2c-conv')],
  },
  {
    name: 'resumove',
    icon: '/icons/resumove.svg',
    description:
      'Moves a Claude Code conversation to another folder, so claude --resume finds it from there. It rewrites the recorded paths, and refuses to touch a conversation that is still open.',
    meta: 'Python',
    links: [source('resumove')],
  },
  {
    name: 't3cc',
    icon: '/icons/t3cc.svg',
    description:
      "Moves conversation history between Claude Code and T3 Code, both ways, without the limits of T3's own importer. An imported thread resumes the same Claude session, so the model keeps its context.",
    meta: 'Python',
    links: [source('t3cc')],
  },
];

export const skills: Project = {
  name: 'skills',
  icon: '/icons/skills.svg',
  description:
    'The agent skills I use every day with Claude Code, for anyone to install. They see a pull request through to the merge, work each round of review, merge stacked PRs, cut releases, keep the docs current, review code without mercy and rebuild timesheets.',
  meta: 'Claude Code, npx skills',
  links: [source('skills')],
};

export const gauges: Project[] = [
  {
    name: 'TokenGauge',
    icon: '/icons/tokengauge.svg',
    description:
      'Shows usage limits, costs and token counts for Claude, Codex, Kimi, Grok, GLM and a few more. It predicts where each limit will be at reset and totals spend across all your machines. With remuda, every stored login gets its own meter.',
    meta: 'Waybar, Plasma, GNOME, Quickshell, TUI',
    links: [source('TokenGauge')],
  },
  {
    name: 'remuda',
    icon: '/icons/remuda.svg',
    description:
      'A remuda is the herd of spare horses a rider picks a fresh mount from. This one holds Claude Code and Codex logins, and switches the one each CLI uses without logging out. History, settings and MCP logins stay shared, and a timer keeps the resting logins fresh. Its page shows the usage TokenGauge reads for the login in use.',
    meta: 'CLI, systemd timer',
    links: [source('remuda')],
  },
  {
    name: 'TailGauge',
    icon: '/icons/tailgauge.svg',
    description:
      "Puts Tailscale and NetBird in your panel, and switches between them when both are installed. Turn the VPN on and off, and copy any machine's address. Tailscale also gets exit nodes, Mullvad regions and Taildrop. On NetBird you can join and leave networks. There's no daemon, it calls each provider's CLI.",
    meta: 'Plasma, GNOME, Quickshell, TUI',
    links: [source('TailGauge')],
  },
];

export const selvedge = {
description:
  'A selvedge is the woven edge that stops cloth from unravelling. This crate stops a binary and the QML and JavaScript it feeds from drifting apart. Both ship in one archive and update together.',
  duties: [
    'Fetches the latest release from GitHub',
    'Replaces the running binary in place',
    'Reinstalls every desktop frontend from the same archive',
    'Keeps old command names alive as symlinks',
  ],
  saved: '1,400 lines',
  href: gh('selvedge'),
};

export const codegauge: Project = {
  name: 'CodeGauge',
  icon: '/icons/codegauge.svg',
  description:
    "Same family name, different job. It walks a repository's git history, counts every line once per day, and charts production code against test code over time. The dashboard is built into one static binary, and git doesn't need to be installed.",
  meta: 'Rust, gitoxide',
  links: [{ label: 'Source on Forgejo', href: 'https://git.arzaroth.com/Arzaroth/CodeGauge' }],
};

export const workbench: Project[] = [
  {
    name: 'Pouce Vert',
    icon: '/icons/poucevert.svg',
    description:
      'A plant care app for the phone. Care sheets for common houseplants, pet toxicity with sources, watering reminders, and a diagnosis from a photo of the sad leaf.',
    meta: 'Expo, React Native',
    wip: true,
  },
  {
    name: 'Sheaf',
    description:
      "An open-source Android client for paperless-ngx, built against the v3 API so a server update does not break it. Document scanner with auto-crop, upload from any app's share sheet, offline-first with a draft queue, bulk inbox triage, and a real UI for server-side mail rules. Works behind reverse proxies, with self-signed certificates, mTLS, OIDC and several servers.",
    meta: 'Android first, iOS in development',
    wip: true,
  },
];

export const ouroboros = {
  lede: 'What happens when a script that draws one small figure never gets told to stop. The first commit draws a lattice glyph in eight lines of Python. The latest one draws the same glyph.',
  firstLines: 8,
  lastKnownLines: 27759,
  tiers: [
    ['Reference', 'One digest per order. Every other tier is tested against it.'],
    ['A language for the glyph', 'A program computes the figure, through nineteen layers that include monads, a pass manager and an event-sourced rasteriser.'],
    ['LLVM', 'Lowers the bytecode to LLVM IR, JIT-compiles it and links a native ELF.'],
    ['A second language', 'General enough to write a compiler in. Its compiler is written in itself, and a three-generation fixpoint proves the build.'],
    ['The closed loop', 'The first front end, rewritten in the second language. Both emit the same bytes for any program.'],
    ['Machine code', 'Hand-encoded x86-64, aarch64 and riscv64 in a static ELF of about a kilobyte. No assembler, linker or libc.'],
    ['WebAssembly', 'The same module as a wasm reactor that imports nothing.'],
    ['No kernel', 'One boot sector walks the machine from 16-bit real mode to 64-bit and runs the glyph with nothing underneath.'],
  ],
  href: gh('ouroboros'),
};

export type Role = 'plumbing' | 'watch' | 'app';

export const services: [string, Role][] = [
  ['Git forge', 'plumbing'],
  ['CI runners', 'plumbing'],
  ['Single sign-on', 'plumbing'],
  ['Mesh VPN', 'plumbing'],
  ['Password vault', 'plumbing'],
  ['Photo library', 'plumbing'],
  ['Document archive', 'plumbing'],
  ['Notes sync', 'plumbing'],
  ['Video calls', 'plumbing'],
  ['Team chat', 'plumbing'],
  ['Media server', 'plumbing'],
  ['Local LLM chat', 'plumbing'],
  ['SIEM', 'watch'],
  ['Uptime checks', 'watch'],
  ['Metrics', 'watch'],
  ['Backups', 'watch'],
  ['Update watcher', 'watch'],
  ['Nostragoalus', 'app'],
  ['La Coincherie', 'app'],
  ['Yaek', 'app'],
  ['APT mirror', 'plumbing'],
];

export const infrastructure: Project[] = [
  {
    name: 'DEB Party',
    icon: '/icons/deb-party.svg',
    description:
      'Turns a short list of GitHub projects into a tidy .deb mini-mirror. Picks the right release asset, repackages bare binaries, prunes old versions and publishes through Aptly. The gauges ship through it.',
    meta: 'Python, Aptly',
    links: [{ label: 'deb.arzaroth.com', href: 'https://deb.arzaroth.com' }, source('deb.arzaroth.com')],
  },
  {
    name: 'Code lives at home too',
    description:
      'Every repository here lives on a Forgejo instance on the rack. Server-side mirrors push it to GitHub, which is only the shop window.',
    meta: 'Forgejo, Forgejo Actions',
    links: [{ label: 'git.arzaroth.com', href: 'https://git.arzaroth.com/Arzaroth' }],
  },
  {
    name: 'dotfiles',
    icon: '/icons/dotfiles.svg',
    description: 'Zsh, Emacs, tmux and prompt configuration as GNU Stow packages. Arch on the desk, Debian on the servers.',
    meta: 'Emacs Lisp, shell',
    links: [source('dotfiles')],
  },
];

export const veil: Project = {
  name: 'Veil',
  icon: '/icons/veil.svg',
  description:
    "A calm lock screen for Omarchy. Your windows blur into the wallpaper as the screen locks, a clock, your name and your battery wait on the other side, and unlocking plays the same fade in reverse. The password and fingerprint checks stay Omarchy's own.",
  meta: 'QML, Quickshell, Omarchy',
  links: [source('Veil')],
};

export const token0: Project = {
  name: 'token0',
  icon: '/icons/token0.svg',
  description:
    'An operating system in x86-64 assembly that boots straight into a language model. Power on, and a few milliseconds later Qwen3 waits for your first message, on every core and bit-exact with the reference. No Linux, no libc, no C, no drivers beyond a serial port, a screen and a keyboard.',
  meta: 'x86-64 assembly, BIOS, UEFI',
  links: [source('token0')],
};

export const smith: Project = {
  name: 'smith',
  icon: '/icons/smith.png',
  description:
    "A command-line client for Forgejo with gh's commands, so smith pr checkout 42 does what your fingers expect. It does everything gh does that Forgejo's API allows. Written in Zig, mostly because why not.",
  meta: 'Zig',
  links: [source('smith')],
};

export const recomp = {
  lede: "Native PC ports of PlayStation 2 games. Not emulators: each one turns the game's own code into C++ and runs it as a real program. No game files included, you need your own disc.",
  group: { name: 'The Bozos', href: 'https://github.com/TheBozos' },
  engine: { name: 'BozoEngine', href: bozos('BozoEngine') },
  watcher: { name: 'RecompWatcher', href: 'https://thebozos.github.io/RecompWatcher/' },
  ports: [
    {
      name: 'Soulcalibur III',
      tab: 'Soulcalibur III',
      disc: 'SLUS-21216',
      status: 'Playable',
      description:
        'Every mode runs at 60 frames a second, with its movies, music and voices, from the American, European or Korean disc, and from the Arcade Edition fan mod too. Windows and Linux downloads, with a launcher that builds the game from your disc.',
      href: bozos('SoulCaliburIII_Recomp'),
      tags: ['C++', 'BozoEngine', 'Linux', 'Windows'],
    },
    {
      name: 'Smash Court Tennis Pro Tournament 2',
      tab: 'Smash Court Tennis 2',
      disc: 'SLUS-20933',
      status: 'Playable',
      description:
        'Every mode plays at 60 frames a second, from Exhibition to Pro Tour with its player saved to the memory card, with the intro movie, music and sound effects. Windows and Linux downloads.',
      href: bozos('SmashCourtTennisProTournament2_Recomp'),
      tags: ['C++', 'BozoEngine', 'Linux', 'Windows'],
    },
    {
      name: 'Fighting for One Piece',
      tab: 'One Piece',
      disc: 'SLPS-25545',
      status: 'Playable',
      description:
        'Every mode plays at 60 frames a second on all eight stages: fights against the CPU or a second pad, Training, Gamble and its ending, Recording and Replay, with the movies, music, voices and memory card saves. Windows and Linux downloads.',
      href: bozos('FightingForOnePiece_Recomp'),
      tags: ['C++', 'BozoEngine', 'Linux', 'Windows'],
    },
    {
      name: 'Champions of Norrath',
      tab: 'Champions of Norrath',
      disc: 'SLUS-20565',
      status: 'Bring-up',
      description:
        "Runs in a window at 60 frames a second through character creation, the cutscenes and the town of Kelethin: lit levels, characters in their gear, fire and glows, the menus and the automap. Nobody has played it by hand yet, and the Windows build isn't there yet.",
      href: bozos('ChampionsOfNorrath_Recomp'),
      tags: ['C++', 'BozoEngine', 'Linux'],
    },
  ],
};

const myPulls = (repo: string) => `https://github.com/${repo}/pulls?q=is%3Apr+author%3AArzaroth`;

export const friends: FriendSpec[] = [
  { name: 'doot', repo: 'boubou666/doot', by: 'pulls', count: 23, when: '2026' },
  { name: 'butbutbut', repo: 'boubou666/butbutbut', by: 'pulls', count: 4, when: '2026' },
];

export const friendHref = (f: FriendSpec) =>
  f.by === 'pulls' ? myPulls(f.repo) : `https://github.com/${f.repo}/commits?author=Arzaroth`;

export const friendUnit = (f: FriendSpec) => {
  const unit = f.by === 'pulls' ? 'pull request' : 'commit';
  return f.count === 1 ? unit : `${unit}s`;
};

export const notUpstream = ['hyprwm/hyprsunset', 'boubou666/desktop-overlay'];

export const upstreamNames: Record<string, string> = {
  'laravel/framework': 'laravel/framework',
  'hfig/MAPI': 'hfig/MAPI',
  'php-gettext/Gettext': 'php-gettext',
};

export const upstream: Upstream[] = [
  { name: 'ente', repo: 'ente/ente', when: '1 PR, 2026' },
  { name: 'Grayjay.Desktop', repo: 'futo-org/Grayjay.Desktop', when: '1 PR, 2026' },
  { name: 'Grayjay.Engine', repo: 'futo-org/Grayjay.Engine', when: '1 PR, 2026' },
  { name: 'authentik', repo: 'goauthentik/authentik', when: '1 PR, 2026' },
  { name: 'acme2certifier', repo: 'grindsa/acme2certifier', when: '2 PRs, 2026' },
  { name: 'hfig/MAPI', repo: 'hfig/MAPI', when: '3 PRs, 2020-24' },
  { name: 'laravel/framework', repo: 'laravel/framework', when: '2 PRs, 2022-23' },
  { name: 'phpbench', repo: 'phpbench/phpbench', when: '1 PR, 2022' },
  { name: 'sendria', repo: 'msztolcman/sendria', when: '1 PR, 2021' },
  { name: 'php-gettext', repo: 'php-gettext/Gettext', when: '1 PR, 2020' },
  { name: 'spot2', repo: 'spotorm/spot2', when: '3 PRs, 2017-20' },
  { name: 'php-shellcommand', repo: 'mikehaertl/php-shellcommand', when: '2 PRs, 2018' },
  { name: 'weeNetsoul', repo: 'godric7/weeNetsoul', when: '2 PRs, 2014' },
];

export const upstreamHref = (u: Upstream) => myPulls(u.repo);

export const archive = [
  { from: 2014, to: 2014, name: 'virtualnetwork', description: 'A small tool for understanding how networks work.', lang: 'Python' },
  { from: 2014, to: 2014, name: 'simple_flooder', description: 'A tiny TCP flooder in C.', lang: 'C' },
  { from: 2014, to: 2015, name: 'RODeco', description: 'Override any function inside a Python module at run time, when you do not like how it works.', lang: 'Python' },
  { from: 2015, to: 2015, name: 'Pon3Ark', description: 'Extracts the ark data files of the mobile game My Little Pony.', lang: 'Python' },
  {
    from: 2014,
    to: 2016,
    name: 'CelestiaSunrise',
    description: 'Savegame editor for the same pony game. The most starred thing I ever wrote. In every sense of the term.',
    lang: 'Python',
  },
  { from: 2016, to: 2017, name: 'HearthPacks', description: 'Automated pack opening on HearthPwn.', lang: 'Python' },
  { from: 2018, to: 2026, name: 'Skynet', description: 'A Slack bot with a lot of opinions and very little restraint.', lang: 'JavaScript, private', private: true },
  { from: 2015, to: 2026, name: 'python_rapidxml', description: 'Python bindings for RapidXml, a fast C++ XML parser. Old, and still maintained.', lang: 'C++' },
].map((a) => ({
  ...a,
  years: a.from === a.to ? `${a.from}` : `${a.from}-${String(a.to).slice(2)}`,
  href: a.private ? undefined : gh(a.name),
}));
