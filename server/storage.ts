// This is a placeholder storage interface
// The e-Rocks app doesn't need backend persistence as it uses embedded data

export interface IStorage {
  // Add any CRUD methods if needed in the future
}

export class MemStorage implements IStorage {
  constructor() {
    // Placeholder storage
  }
}

export const storage = new MemStorage();
