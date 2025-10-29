// Factory function to create a new link object
export function createLink(url, notes, thumbnail) {
  return {
    id: crypto.randomUUID(),
    url,
    notes,
    thumbnail,
    createdAt: new Date().toISOString(),
  };
}
