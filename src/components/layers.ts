// Stacking order of the front page (same list as in the Web Builder).

/** Parts of the page that can be stacked above or below each other, bottom → top by default. */
export const LAYERS = ['circle', 'photo', 'intro', 'cards', 'socials', 'email'];

/** Full stacking order, bottom → top: the saved one, with any missing layer put back where it normally goes. */
export function layerOrder(order: string[] | undefined, addedIds: string[]) {
  const valid = new Set([...LAYERS, ...addedIds]);
  const out = [...new Set((order ?? []).filter((id) => valid.has(id)))];
  LAYERS.forEach((id, i) => {
    if (!out.includes(id)) out.splice(Math.min(i, out.length), 0, id);
  });
  addedIds.forEach((id) => !out.includes(id) && out.push(id));
  return out;
}
