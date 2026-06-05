/**
 * Canonical episode registry — single source of truth for slugs, titles,
 * and card copy. Homepage cards and EpisodeLayout prev/next both read this.
 * Episode pages live at /episode/<slug>.
 */
export interface EpisodeMeta {
  n: number;
  slug: string;
  title: string;
  topic: string;
  blurb: string;
}

export const EPISODES: EpisodeMeta[] = [
  { n: 1,  slug: '01-christian-zionism',      title: 'Sweet Christian Second Mom', topic: 'Christian Zionism',
    blurb: 'In which a very nice church lady has some extremely specific opinions about prophecy.' },
  { n: 2,  slug: '02-globe-flat-earth',       title: 'The Shape of Things', topic: 'Globe Earth vs. Flat Earth / NASA Moon Landings',
    blurb: 'The hosts purchase a spirit level and take it on a commercial flight. Science ensues.' },
  { n: 3,  slug: '03-federal-reserve',        title: 'Not Federal, Not a Reserve', topic: 'Jekyll Island / Fiat Currency',
    blurb: 'A duck hunt, a private island, and the world’s least relaxing offsite.' },
  { n: 4,  slug: '04-ww1-ww2',                title: 'The War Business', topic: 'WWI & WWII',
    blurb: 'Follow the money. Lose the plot. Repeat for two world wars.' },
  { n: 5,  slug: '05-911',          title: 'The New Pearl Harbor', topic: '9/11 / The Patriot Act',
    blurb: 'Jet fuel, steel beams, and other phrases guaranteed to ruin Thanksgiving.' },
  { n: 6,  slug: '06-jfk',          title: 'The Last True President', topic: 'JFK / Greenbacks',
    blurb: 'The executive order your uncle has memorized, recited from a grassy knoll.' },
  { n: 7,  slug: '07-october-7',    title: 'Stand Down', topic: 'October 7',
    blurb: 'Dale becomes a border-security expert in one weekend. The raccoon still has his shed.' },
  { n: 8,  slug: '08-epstein',      title: 'The Island', topic: 'Epstein / Blackmail Architecture',
    blurb: 'The one topic where everyone agrees with Dale, and he hates it.' },
  { n: 9,  slug: '09-nasa',         title: 'Never A Straight Answer', topic: 'Moon Landing / Artemis Deep Dive',
    blurb: 'Back to the moon — or rather, conspicuously not. A sequel deep-dive.' },
  { n: 10, slug: '10-contra-mlk',   title: 'State-Sanctioned', topic: 'Contra Wars / MLK',
    blurb: 'The episode where Dale hands Bryce a stack of paper and the paper is real.' },
  { n: 11, slug: '11-tunnels-dumbs', title: 'Underground', topic: 'Deep Underground Military Bases',
    blurb: 'What’s under the airport? Probably luggage. PROBABLY.' },
  { n: 12, slug: '12-tartaria',     title: 'The World Before', topic: 'Tartaria / Mud Floods / Tesla',
    blurb: 'The architectural style that launched a thousand YouTube channels.' },
  { n: 13, slug: '13-calendar',     title: 'Thirteen', topic: 'The 13-Month Calendar',
    blurb: 'Thirteen months, zero problems, claims man selling calendars.' },
];

export const episodeBySlug = (slug: string) => EPISODES.find((e) => e.slug === slug);
export const episodeByNumber = (n: number) => EPISODES.find((e) => e.n === n);
