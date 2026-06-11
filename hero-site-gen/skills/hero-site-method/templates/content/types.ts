// Example content interfaces. Adapt the set to the chosen persona (see presets/). The pattern:
// a closed facet enum drives filter chips; every displayed fact is typed here.

export const AREAS = ["Area One", "Area Two", "Area Three"] as const;
export type Area = (typeof AREAS)[number];

export interface Publication {
  title: string;
  authors: string[];
  venue: string;
  year?: number; // optional → render "Year TBD" until confirmed
  areas: Area[]; // [] = shows only under "All"
  doi?: string;
  url?: string;
}

export interface PatentMember {
  number: string;
  year?: number;
}

export interface Patent {
  title: string;
  inventors?: string[];
  assignee?: string;
  year?: number; // representative year, for sort/decade
  areas: Area[];
  members: PatentMember[]; // full filing list, most recent first
}

export interface Project {
  title: string;
  year?: number;
  role?: string;
  tags: string[];
  cover?: string;
  description?: string;
  url?: string;
}

export interface Talk {
  title: string;
  event: string;
  location?: string;
  date: string; // "2025" or "2025-03-14"
  videoUrl?: string;
  description?: string;
  featured?: boolean;
}

export interface Award {
  title: string;
  org?: string;
  year?: number | string;
}

export interface ExperienceItem {
  role: string;
  company: string;
  location?: string;
  start: string;
  end: string;
  bullets?: string[];
}

export interface EducationItem {
  degree: string;
  field: string;
  school: string;
  years: string;
}

export interface Specialization {
  area: Area;
  blurb: string;
}
