// Factory function to create a new link object
export function createLink({ url, title, category, notes, thumbnail }) {
  return {
    id: crypto.randomUUID(),
    url,
    title,
    category,
    notes,
    thumbnail,
    createdAt: new Date().toISOString(),
  };
}
