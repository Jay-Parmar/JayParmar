import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { roles } from '../../src/data/experience';
import { areas } from '../../src/data/skills';

const html = readFileSync('dist/index.html', 'utf8');
const between = (from: string, to: string) => html.slice(html.indexOf(from), html.indexOf(to));

describe('experience', () => {
  it('links to each part of a role with several areas of work', () => {
    const experience = between('id="experience"', 'id="skills"');
    const destinations = roles
      .filter((role) => role.groups.length > 1)
      .flatMap((role) => role.groups.map((group) => `${role.id}-${group.area}`));
    const links = [...experience.matchAll(/href="#([^"]+)"/g)].map((match) => match[1]);
    expect(links).toEqual(destinations);
    for (const id of destinations) expect(experience).toContain(`id="${id}"`);
  });

  it('heads each group with its name, and labels the degree as education', () => {
    const experience = between('id="experience"', 'id="skills"');
    const names = new Map(areas.map((area) => [area.id, area.name]));
    const groups = roles.flatMap((role) => role.groups);
    const headings = [...experience.matchAll(/<h4[^>]*>([^<]*)<\/h4>/g)].map((m) => m[1].trim());
    expect(headings).toEqual([...groups.map((group) => names.get(group.area)), 'Education']);
  });
});
