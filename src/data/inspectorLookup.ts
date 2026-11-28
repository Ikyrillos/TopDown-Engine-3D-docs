// Resolves the fields a page asks readers to change against what Unity's Inspector shows.
// src/data/inspector.json holds titles, labels, groups and starting values read from the
// TopDown Engine 5.1 scripts. A name that is not there stops the build, so a typo cannot ship.
import catalogue from './inspector.json';

export interface Change {
  /** Label exactly as the Inspector shows it. */
  name: string;
  /** Value the reader should end with. */
  to: string;
  /** Value before this step. Leave out when it is still the engine's starting value. */
  from?: string;
  /** Short reason, in simple words. */
  why?: string;
  /** Needed only when two groups use the same label. */
  group?: string;
}

export interface ComponentChanges {
  /** Engine class name, for components in the catalogue. */
  type?: string;
  /** Title for Unity's own components, which are not in the catalogue. */
  builtIn?: string;
  fields: Change[];
}

interface CatalogueField {
  label: string;
  from: string;
  group?: string;
  colour?: string;
  section?: string;
  shownWhen?: { field: string; is: string[]; hidden: boolean };
  readOnly?: boolean;
  checkbox?: boolean;
  options?: string[];
}

export interface Row extends Change {
  from: string;
  /** True when `from` is what a freshly added component shows. */
  isDefault: boolean;
  checkbox: boolean;
  /** Sentence to show when the field cannot be seen or edited yet. */
  unlock?: { field: string; value: string; hidden: boolean };
}

export interface Block {
  group?: string;
  colour?: string;
  section?: string;
  rows: Row[];
}

const components = catalogue as unknown as Record<string, { title: string; fields: CatalogueField[] }>;

export function resolve(component: ComponentChanges): { title: string; blocks: Block[] } {
  if (component.builtIn) {
    const rows = component.fields.map((f) => {
      if (f.from === undefined) throw new Error(`${component.builtIn} "${f.name}": give "from" for a Unity component`);
      return { ...f, from: f.from, isDefault: false, checkbox: f.to === 'On' || f.to === 'Off' };
    });
    return { title: component.builtIn, blocks: [{ rows }] };
  }

  const entry = components[component.type ?? ''];
  if (!entry) throw new Error(`Unknown component "${component.type}" in an Inspector snapshot`);

  const found = component.fields.map((change) => {
    const matches = entry.fields.filter(
      (f) => f.label === change.name && (!change.group || f.group === change.group),
    );
    if (matches.length !== 1) {
      throw new Error(`${component.type}: ${matches.length} fields are labelled "${change.name}"`);
    }
    const field = matches[0];
    if (field.readOnly) throw new Error(`${component.type}: "${change.name}" is read-only`);
    if (field.options) {
      const typed = change.to.split(/ or |, /);
      if (!typed.every((value) => field.options!.includes(value))) {
        throw new Error(`${component.type} "${change.name}": "${change.to}" is not one of ${field.options.join(', ')}`);
      }
    }
    if (field.checkbox && !['On', 'Off'].includes(change.to)) {
      throw new Error(`${component.type} "${change.name}" is a checkbox: write On or Off`);
    }
    return { change, field, order: entry.fields.indexOf(field) };
  });

  const blocks: Block[] = [];
  for (const { change, field } of found.sort((a, b) => a.order - b.order)) {
    let block = blocks.at(-1);
    if (!block || block.group !== field.group || block.section !== field.section) {
      block = { group: field.group, colour: field.colour, section: field.section, rows: [] };
      blocks.push(block);
    }
    const need = field.shownWhen;
    const controller = need && entry.fields.find((f) => f.label === need.field);
    block.rows.push({
      ...change,
      from: change.from ?? field.from,
      isDefault: change.from === undefined,
      checkbox: Boolean(field.checkbox),
      unlock:
        need && controller && !need.is.includes(controller.from)
          ? { field: need.field, value: need.is.join(' or '), hidden: need.hidden }
          : undefined,
    });
  }
  return { title: entry.title, blocks };
}
