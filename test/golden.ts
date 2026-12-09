import {
  apps,
  archive,
  codegauge,
  elsewhere,
  friendHref,
  gauges,
  infrastructure,
  lumen,
  ouroboros,
  recomp,
  sealed,
  selvedge,
  services,
  skills,
  smith,
  tools,
  upstreamHref,
  workbench,
  wyrmyon,
  type Project,
} from '../src/data/projects';
import type { Live } from '../src/data/live';

export interface Vector {
  what: string;
  text?: string;
  href?: string;
}

const fmt = (n: number) => n.toLocaleString('en-US');

const project = (p: Project): Vector[] => [
  { what: `${p.name}: name`, text: p.name },
  ...(p.links ?? []).map((l) => ({ what: `${p.name}: ${l.label}`, href: l.href })),
];

export const vectors = (live: Live): Vector[] => [
  ...elsewhere.map((l) => ({ what: `elsewhere: ${l.label}`, href: l.href })),
  ...[...apps, ...tools, skills, ...gauges, codegauge, smith, wyrmyon, ...workbench, ...infrastructure, lumen].flatMap(project),
  { what: 'selvedge: source', href: selvedge.href },
  { what: 'selvedge: lines saved', text: selvedge.saved },
  ...sealed.map((name) => ({ what: `sealed: ${name}`, text: name })),
  { what: 'ouroboros: source', href: ouroboros.href },
  { what: 'ouroboros: lines today', text: fmt(live.lines) },
  ...ouroboros.tiers.map(([name]) => ({ what: `ouroboros tier: ${name}`, text: name })),
  { what: 'recomp: The Bozos', href: recomp.group.href },
  { what: 'recomp: BozoEngine', href: recomp.engine.href },
  { what: 'recomp: RecompWatcher', href: recomp.watcher.href },
  ...recomp.ports.flatMap((p) => [
    { what: `recomp: ${p.name}`, text: p.name },
    { what: `recomp: ${p.name} source`, href: p.href },
  ]),
  ...services.map(([name]) => ({ what: `service: ${name}`, text: name })),
  ...live.friends.flatMap((f) => [
    { what: `friend: ${f.name}`, href: friendHref(f) },
    { what: `friend: ${f.name} count`, text: fmt(f.count) },
  ]),
  ...live.upstream.map((u) => ({ what: `upstream: ${u.name}`, href: upstreamHref(u) })),
  ...archive.flatMap((a) => [
    { what: `archive: ${a.name}`, text: a.name },
    ...(a.href ? [{ what: `archive: ${a.name} source`, href: a.href }] : []),
  ]),
];
