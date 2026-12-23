export interface Project {
  /** image files are public/projects/{slug}-1.webp … {slug}-{shots}.webp */
  slug: string;
  /** number of images in the project gallery (the first one is the cover) */
  shots: number;
  title: string;
  tags: string;
  year: string;
  /** one factual line shown in the viewer */
  note?: { en: string; fr: string };
  /** full project page */
  link?: string;
  /** featured projects get the large editorial layout */
  featured?: boolean;
}

const AS = 'https://www.artstation.com/artwork/';

/**
 * Single source of truth for the portfolio pieces, strongest first.
 * Titles are proper nouns — identical in FR and EN.
 */
export const projects: Project[] = [
  {
    slug: 'sanctum', shots: 3, title: 'Sanctum of the Fallen', tags: 'UE5 · LUMEN · SUBSTANCE', year: '2025', featured: true, link: `${AS}gRQALE`,
    note: { en: 'Cathedral interior, real-time lighting with Lumen.', fr: 'Intérieur de cathédrale, éclairage temps réel avec Lumen.' },
  },
  {
    slug: 'plague', shots: 3, title: 'A Plague Tale Inspiration', tags: 'UE5 · SUBSTANCE · SPEEDTREE', year: '2023', featured: true, link: `${AS}m8ewXv`,
    note: { en: 'Medieval village, daylight exterior.', fr: 'Village médiéval, extérieur jour.' },
  },
  {
    slug: 'pcg', shots: 5, title: 'PCG Modular Blueprint', tags: 'UE5 · PCG · BLUEPRINT', year: '2023', featured: true, link: `${AS}YByOEP`,
    note: { en: 'Modular building driven by a Blueprint, ground and vegetation scattered with PCG. Graphs included. The Last of Us fan art.', fr: 'Bâtiment modulaire piloté par Blueprint, sol et végétation générés en PCG. Graphs inclus. Fan art The Last of Us.' },
  },
  {
    slug: 'temple', shots: 5, title: 'Lost Temple', tags: 'UE5 · MEGASCANS · SUBSTANCE', year: '2022', featured: true, link: `${AS}lR6nO5`,
    note: { en: 'One environment, two lighting setups: day and night.', fr: 'Un environnement, deux éclairages : jour et nuit.' },
  },
  {
    slug: 'aristocrat', shots: 3, title: 'The Cursed Legacy of the Aristocrat', tags: 'UE5 · LUMEN · SUBSTANCE', year: '2025', featured: true, link: `${AS}K3ov1y`,
    note: { en: 'Manor interior: great hall and corridor.', fr: 'Intérieur de manoir : grand salon et couloir.' },
  },
  {
    slug: 'deadline', shots: 4, title: 'Dead Line', tags: 'UE5 · SUBSTANCE · MEGASCANS', year: '2024', featured: true, link: `${AS}98aqZN`,
    note: { en: 'Professional project for Dekogon Studios.', fr: 'Projet professionnel pour Dekogon Studios.' },
  },
  {
    slug: 'glimmers', shots: 5, title: 'The Glimmers of Twilight', tags: 'UE5 · LUMEN · PCG · MEGASCANS', year: '2025', featured: true, link: `${AS}nJVWQr`,
    note: { en: 'Village and cemetery at nightfall. PCG graph included.', fr: 'Village et cimetière à la tombée de la nuit. Graph PCG inclus.' },
  },
  {
    slug: 'cubemaps', shots: 4, title: 'Exploration of Cubemaps for Level Art', tags: 'UE5 · TRIMSHEETS · SUBSTANCE', year: '2023', link: `${AS}Jv5Z0m`,
    note: { en: 'French bakery facade with trim sheets and interior mapping. Wireframe and shader included. Thanks to Marko Margeta.', fr: 'Façade de boulangerie en trim sheets et interior mapping. Wireframe et shader inclus. Merci à Marko Margeta.' },
  },
  { slug: 'tunnel', shots: 2, title: 'The Beast of the Forgotten Tunnel', tags: 'UE5 · SUBSTANCE · MEGASCANS', year: '2024', link: `${AS}lGdwkJ` },
  { slug: 'jet', shots: 1, title: 'Jet Engine', tags: '3DS MAX · SUBSTANCE · MARMOSET', year: '2022' },
  { slug: 'colt', shots: 1, title: 'Colt M1911', tags: 'SUBSTANCE PAINTER · MARMOSET', year: '2023' },
  { slug: 'scar', shots: 1, title: 'FN Scar-L', tags: 'SUBSTANCE PAINTER · MARMOSET', year: '2023' },
  { slug: 'piano', shots: 1, title: 'Old Piano 1875 · Infiltrators', tags: 'SUBSTANCE PAINTER · UNITY', year: '2023' },
  { slug: 'jukebox', shots: 1, title: 'Jukebox Wurlitzer 1015 · Infiltrators', tags: 'SUBSTANCE PAINTER · UNITY', year: '2023' },
];

export const projectShots = (p: Project) =>
  Array.from({ length: p.shots }, (_, i) => `${import.meta.env.BASE_URL}projects/${p.slug}-${i + 1}.webp`);

export const projectSrc = (p: Project) => projectShots(p)[0];
