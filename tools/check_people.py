#!/usr/bin/env python3
"""Checks that data/people.json reads like a real contest: varied names, few returning artists, no repeated songs.

Run it after adding an edition. It lists problems and exits with 1 if there are any. The rules are in NOTES.md.
"""
import json, os, sys
from collections import Counter, defaultdict

people = json.load(open(os.path.join(os.path.dirname(__file__), '..', 'data', 'people.json'), encoding='utf-8'))
rows = [(int(n), c, x) for n, e in people['entries'].items() for c, x in e.items()]
problems = []


def is_act(x):
    """Groups, duos and stage names are not credited as a writer under that name, so go by the look of the name."""
    a = x['artist']
    return '&' in a or a.isupper() or a.split()[0] in ('The', 'Los', 'Las', 'Les', 'Os', 'I', 'Le', 'Die', 'De')


entries = defaultdict(list)
owners = defaultdict(set)
songs = defaultdict(list)
meanings = defaultdict(list)
for n, c, x in rows:
    entries[c, x['artist']].append(n)
    owners[x['artist']].add(c)
    songs[x['song'].lower()].append((n, c))
    if x.get('english'):
        meanings[x['english'].lower()].append((n, c))

for (c, a), eds in entries.items():
    if len(eds) > 2:
        problems.append(f'{a} ({c}) has taken part {len(eds)} times, in {sorted(eds)}')
for a, cs in owners.items():
    if len(cs) > 1:
        problems.append(f'{a} sings for {sorted(cs)}')
for s, w in songs.items():
    if len(w) > 1:
        problems.append(f'the title "{s}" is used in {w}')
for s, w in meanings.items():
    if len(w) > 4:
        problems.append(f'{len(w)} titles mean "{s}": {w}')

for n in sorted({r[0] for r in rows}):
    now = [x for m, c, x in rows if m == n]
    back = [x['artist'] for m, c, x in rows if m == n and min(entries[c, x['artist']]) < n]
    double = [x['artist'] for x in now if not is_act(x) and '-' in x['artist'].split()[-1]]
    one = [x['artist'] for x in now if ' ' not in x['artist']]
    if len(back) > max(2, len(now) * .08):
        problems.append(f'Edition {n} has {len(back)} returning artists: {back}')
    if len(double) > max(1, len(now) * .08):
        problems.append(f'Edition {n} has {len(double)} double surnames: {double}')
    if len(one) > len(now) * .3:
        problems.append(f'Edition {n} has {len(one)} one-word names: {one}')

sizes = Counter(len(x['writers']) for _, _, x in rows)
print(f'{len(rows)} entries, {len(entries)} artists, {sum(len(v) > 1 for v in entries.values())} of them returning')
print('writers per song:', dict(sorted(sizes.items())))
for p in problems:
    print('-', p)
print(f'{len(problems)} problems')
sys.exit(bool(problems))
