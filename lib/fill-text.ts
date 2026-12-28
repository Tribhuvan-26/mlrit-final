/** Fills the {name} markers in copy an editor can reword; an unknown marker is left as typed. */
export const fillText = (text: string, values: Record<string, string | number>): string =>
  text.replace(/\{(\w+)\}/g, (marker, name) => String(values[name] ?? marker));
