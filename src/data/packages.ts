// The packages on the home page. Each one has its pages in src/content/docs/<slug>/.
export interface PackageGuide {
  slug: string;
  /** Two to four letters shown on the card's tile. */
  short: string;
  name: string;
  /** One or two plain-English sentences: what the reader will build. */
  summary: string;
  /** Versions the guide is written for. */
  versions: string;
  /** How far the steps have been tested. */
  status: string;
  /** Who makes the package, for the "not affiliated" note. */
  maker: string;
}

export const packages: PackageGuide[] = [
  {
    slug: 'tde',
    short: 'TDE',
    name: 'TopDown Engine 3D',
    summary: 'Start with an empty Unity scene. Finish with a character that holds a weapon and does damage.',
    versions: 'TopDown Engine 5.1 · Unity 6',
    status: 'Partly tested in Unity',
    maker: 'More Mountains',
  },
];

/** The package a page belongs to, from its route id. The home page and the 404 page have none. */
export const packageFor = (id: string) => packages.find((p) => id === p.slug || id.startsWith(`${p.slug}/`));
