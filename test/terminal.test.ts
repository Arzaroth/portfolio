import { describe, expect, it } from 'vitest';
import { complete, run } from '../src/scripts/terminal';

const programs = ['tokengauge', 'tailgauge'];

describe('the terminal', () => {
  it('runs a program it knows', () => {
    expect(run('tokengauge', programs)).toMatchObject({ kind: 'out', ok: true, known: 'tokengauge' });
  });

  it('ignores the arguments when it picks a program', () => {
    expect(run('  tailgauge --status ', programs)).toMatchObject({ cmd: 'tailgauge --status', known: 'tailgauge' });
  });

  it('says so, like zsh, for a program it does not know', () => {
    expect(run('rm -rf /', programs)).toEqual({ kind: 'out', cmd: 'rm -rf /', html: 'zsh: command not found: rm', ok: false });
  });

  it('escapes what was typed', () => {
    const res = run('<img>', programs);
    expect(res.kind === 'out' && res.html).toBe('zsh: command not found: &lt;img&gt;');
  });

  it('lists what it knows on help', () => {
    const res = run('help', programs);
    expect(res.kind === 'out' && res.html).toContain('tokengauge, tailgauge');
  });

  it('names git on help', () => {
    const res = run('help', programs);
    expect(res.kind === 'out' && res.html).toContain('git');
  });

  it('lists the tag it kept', () => {
    const res = run('git tag', programs);
    expect(res.kind === 'out' && res.html).toContain('v0.3.0');
  });

  it('checks out v0.3.0, and only that', () => {
    const res = run('git checkout v0.3.0', programs);
    expect(res.kind === 'out' && res.checkout).toBe('v0.3.0');
    expect(res.kind === 'out' && res.html).toContain('HEAD is now at 3481f61');
    const other = run('git checkout <v0.4.0>', programs);
    expect(other.kind === 'out' && other).toMatchObject({ ok: false, html: "error: pathspec '&lt;v0.4.0&gt;' did not match any file(s) known to git" });
    expect(other.kind === 'out' && other.checkout).toBeUndefined();
  });

  it('switches to v0.3.0 like it checks it out', () => {
    for (const line of ['git switch v0.3.0', 'git switch --detach v0.3.0', 'git checkout -d v0.3.0'])
      expect(run(line, programs)).toMatchObject({ ok: true, checkout: 'v0.3.0' });
  });

  it('stays on master when asked for the way home', () => {
    for (const line of ['git checkout master', 'git switch -', 'git switch main', 'git checkout HEAD'])
      expect(run(line, programs)).toEqual({ kind: 'out', cmd: line, ok: true, html: "Already on 'master'" });
  });

  it('points at git tag for anything else git', () => {
    const res = run('git status', programs);
    expect(res.kind === 'out' && res).toMatchObject({ ok: true, html: expect.stringContaining('git tag') });
  });

  it('clears', () => {
    expect(run('clear', programs)).toEqual({ kind: 'clear' });
  });

  it('completes a name only when one program matches', () => {
    expect(complete('tok', programs)).toBe('tokengauge');
    expect(complete('t', programs)).toBeUndefined();
    expect(complete('', programs)).toBeUndefined();
  });
});
