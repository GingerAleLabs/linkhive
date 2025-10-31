import { v4 as uuidv4 } from 'uuid';

// Factory function to create a new link object
export function createLink(url, notes, thumbnail) {
  return {
    id: uuidv4(),
    url,
    notes,
    thumbnail,
    createdAt: new Date().toISOString(),
  };
}
