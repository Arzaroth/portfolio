import type { FriendSpec, Upstream } from '../scripts/github';
import { loadContributions } from '../scripts/contributions';
import { latestLines } from '../scripts/ouroboros';
import { friends, ouroboros, upstream } from './projects';

export interface Live {
  lines: number;
  friends: FriendSpec[];
  upstream: Upstream[];
}

export const fallback: Live = { lines: ouroboros.lastKnownLines, friends, upstream };

async function lines() {
  try {
    const n = await latestLines();
    if (n === undefined) throw new Error('no LOC line in the release notes');
    return n;
  } catch (err) {
    console.warn(`ouroboros: could not read the latest release (${err}), using ${fallback.lines}`);
    return fallback.lines;
  }
}

async function contributions() {
  try {
    const latest = await loadContributions();
    return { friends: latest.friends, upstream: latest.upstream.length ? latest.upstream : fallback.upstream };
  } catch (err) {
    console.warn(`contributions: could not reach GitHub (${err}), using the counts in projects.ts`);
    return { friends: fallback.friends, upstream: fallback.upstream };
  }
}

let pending: Promise<Live> | undefined;

export const live = () => (pending ??= Promise.all([lines(), contributions()]).then(([n, c]) => ({ lines: n, ...c })));
