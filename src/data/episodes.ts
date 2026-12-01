/**
 * Canonical episode registry — single source of truth for slugs, titles,
 * and card copy. Homepage cards and EpisodeLayout prev/next both read this.
 * Episode pages live at /episode/<slug>.
 *
 * This registry supports the Reverse the Inversion archive, a structured set
 * of alternative historical account entries.
 */
export interface EpisodeMeta {
  n: number;
  slug: string;
  title: string;
  topic: string;
  blurb: string;
}

export const EPISODES: EpisodeMeta[] = [
  { n: 1,  slug: '01-christian-zionism',      title: 'Christian Zionism and the Scofield Reference Bible', topic: 'Christian Zionism / Dispensationalism',
    blurb: 'An examination of how marginal annotations in a 1909 study Bible established an eschatological framework with lasting influence on American foreign policy orientations.' },
  { n: 2,  slug: '02-globe-flat-earth',       title: 'The Shape of the Earth and the Moon Landings', topic: 'Globe Model / Flat Earth / NASA',
    blurb: 'A presentation of the primary visual, geometric, and institutional evidence cited against the standard spherical Earth and lunar landing narratives.' },
  { n: 3,  slug: '03-federal-reserve',        title: 'The Federal Reserve and the Jekyll Island Meeting', topic: 'Jekyll Island / Central Banking / Fiat Currency',
    blurb: 'Documentation of the 1910 secret meeting that produced the framework for the Federal Reserve Act and the implications for monetary sovereignty.' },
  { n: 4,  slug: '04-ww1-ww2',                title: 'The Financing of the World Wars', topic: 'WWI & WWII / International Finance',
    blurb: 'An analysis of the documented financial networks and interests that preceded, funded, and profited from the two world wars.' },
  { n: 5,  slug: '05-911',          title: 'September 11 and the Patriot Act', topic: '9/11 / Structural Evidence / Surveillance Legislation',
    blurb: 'A review of the physical evidence regarding the World Trade Center collapses and the rapid passage of expansive domestic security legislation.' },
  { n: 6,  slug: '06-jfk',          title: 'The Assassination of President Kennedy', topic: 'JFK / Executive Order 11110 / Warren Commission',
    blurb: 'A reconstruction of the events in Dallas drawing on executive orders, ballistics disputes, and subsequent official reviews.' },
  { n: 7,  slug: '07-october-7',    title: 'October 7 and the Stand-Down Evidence', topic: 'October 7 / Border Security / Regional Funding',
    blurb: 'A timeline and documentary analysis of the October 7, 2023 events and the preceding intelligence and funding arrangements.' },
  { n: 8,  slug: '08-epstein',      title: 'The Epstein Network and Institutional Protection', topic: 'Epstein / Blackmail / Intelligence Connections',
    blurb: 'A compilation of the documented flight logs, facility failures, and absence of client accountability surrounding the Epstein operation.' },
  { n: 9,  slug: '09-nasa',         title: 'NASA, the Moon, and the Absence of Direct Evidence', topic: 'Moon Landings / Artemis / Visual and Technical Analysis',
    blurb: 'A forensic examination of publicly released imagery, telemetry, and engineering claims surrounding lunar missions and ongoing programs.' },
  { n: 10, slug: '10-contra-mlk',   title: 'State Operations: The Contras and the King Assassination', topic: 'Contra Wars / CIA Drug Networks / MLK Assassination',
    blurb: 'Primary government documents and civil court findings regarding Contra supply lines and the 1968 assassination of Dr. Martin Luther King Jr.' },
  { n: 11, slug: '11-tunnels-dumbs', title: 'Underground Infrastructure and Deep Facilities', topic: 'DUMBs / Tunnel Networks / Continuity of Government',
    blurb: 'A survey of documented and anomalous underground construction programs, seismic data, and major infrastructure projects beneath public facilities.' },
  { n: 12, slug: '12-tartaria',     title: 'Tartaria, Mud Floods, and Suppressed Technologies', topic: 'Tartaria / Architectural Anomalies / Free Energy / Tesla',
    blurb: 'An examination of 19th-century architectural records, urban elevation changes, and the documented career and suppression of advanced energy research.' },
  { n: 13, slug: '13-calendar',     title: 'The 13-Month Calendar and the Gregorian Reform', topic: 'Calendar Reform / Timekeeping / Institutional Control',
    blurb: 'The history of the International Fixed Calendar proposal, its actual implementation by major institutions, and the political economy of time measurement.' },
  { n: 14, slug: '14-mockingbird',  title: 'Operation Mockingbird and the Purchase of the Press', topic: 'Operation Mockingbird / Church Committee / Media Assets',
    blurb: 'The documented placement of intelligence assets inside major news organizations, the 1975 congressional record, and the structures that outlived the program.' },
  { n: 15, slug: '15-fluoride',     title: 'Fluoridation and the Aluminum Industry', topic: 'Water Fluoridation / Industrial Waste / Public Health Policy',
    blurb: 'The industrial origin of fluoride compounds, the funding behind the research that reclassified them, and the economics of disposal as public health.' },
  { n: 16, slug: '16-pearl-harbor', title: 'Pearl Harbor and the Foreknowledge Record', topic: 'Pearl Harbor / McCollum Memo / Signals Intelligence',
    blurb: 'The 1940 eight-point provocation memo, the state of Japanese code-breaking before December 7, and the disposition of the Pacific fleet that morning.' },
  { n: 17, slug: '17-weather',      title: 'Weather Modification as Declared Policy', topic: 'Operation Popeye / ENMOD / Cloud Seeding',
    blurb: 'The admitted military weather program over Southeast Asia, the treaty written in response to it, and the state-funded seeding operations running today.' },
  { n: 18, slug: '18-mkultra',      title: 'MKUltra and the Ownership of the Mind', topic: 'MKUltra / Human Experimentation / Destroyed Records',
    blurb: 'Two decades of unconsented experimentation across universities, hospitals, and prisons — and the 1973 order to destroy the files before review.' },
  { n: 19, slug: '19-paperclip',    title: 'Operation Paperclip and the Imported Architecture', topic: 'Operation Paperclip / Gehlen Organization / Postwar Science',
    blurb: 'The sanitized immigration of over 1,600 German scientists and intelligence officers, and their placement at the head of American aerospace and intelligence.' },
  { n: 20, slug: '20-tonkin',       title: 'The Gulf of Tonkin and the Second Attack', topic: 'Gulf of Tonkin / NSA Declassification / War Authorization',
    blurb: 'The August 1964 incident that did not occur, the NSA history conceding it, and the resolution that had been drafted months in advance.' },
];

export const episodeBySlug = (slug: string) => EPISODES.find((e) => e.slug === slug);
export const episodeByNumber = (n: number) => EPISODES.find((e) => e.n === n);
