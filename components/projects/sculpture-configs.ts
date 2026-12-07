import type {ProjectId} from '@/lib/projects';
import {portfolioProjects} from '@/lib/projects';

export type MaterialTone = 'gold' | 'plum' | 'champagne' | 'dark' | 'rose';

/** Radius of the circular project ring. */
export const RING_RADIUS = 4.15;

export function projectIndex(id: ProjectId) {
  return portfolioProjects.findIndex((project) => project.id === id);
}

export const toneHex = {
  light: {
    gold: '#C4892E',
    plum: '#7A2F9E',
    champagne: '#E0B15A',
    dark: '#4A2468',
    rose: '#B45FE0',
  },
  dark: {
    gold: '#E3BF91',
    plum: '#B889A8',
    champagne: '#EED4A8',
    dark: '#3A2A42',
    rose: '#D4B4C8',
  },
} as const;
