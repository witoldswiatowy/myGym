export type KeyValueStore = {
  getItem(key: string): Promise<string | null>;
  setItem(key: string, value: string): Promise<void>;
  removeItem(key: string): Promise<void>;
  multiSet(keyValuePairs: [string, string][]): Promise<void>;
};

export type RepositoryLogger = Pick<Console, "error" | "log">;
