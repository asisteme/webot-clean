// IndexedDB polyfill implementation
import { createScopedLogger } from '~/utils/logger';

const logger = createScopedLogger('IndexedDBPolyfill');

// Mock DOMStringList
class MockDOMStringList {
  private items: string[] = [];

  add(value: string) {
    this.items.push(value);
  }

  contains(value: string): boolean {
    return this.items.includes(value);
  }

  item(index: number): string | null {
    return this.items[index] || null;
  }

  get length(): number {
    return this.items.length;
  }
}

// In-memory storage to replace IndexedDB
class InMemoryDB {
  private stores: Map<string, Map<string, any>> = new Map();
  private objectStoreNames = new MockDOMStringList();

  constructor(public name: string, public version: number) {
    logger.info(`Creating in-memory database: ${name}, version: ${version}`);
  }

  createObjectStore(name: string, options: { keyPath?: string } = {}) {
    logger.info(`Creating object store: ${name}`);
    if (!this.stores.has(name)) {
      this.stores.set(name, new Map());
      // Add to objectStoreNames
      this.objectStoreNames.add(name);
    }
    
    return {
      createIndex: (indexName: string, keyPath: string, options: { unique: boolean }) => {
        logger.info(`Creating index: ${indexName} for store ${name}`);
        return {};
      },
      name
    };
  }

  transaction(storeNames: string | string[], mode: 'readonly' | 'readwrite' = 'readonly') {
    const storeNamesArray = typeof storeNames === 'string' ? [storeNames] : storeNames;
    
    const transactionObj = {
      objectStore: (name: string) => {
        if (!this.stores.has(name)) {
          logger.error(`Object store ${name} does not exist`);
          throw new Error(`Object store ${name} does not exist`);
        }
        
        const store = this.stores.get(name)!;
        
        return {
          add: (value: any, key?: string) => {
            const actualKey = key || (value as any).id || Date.now().toString();
            logger.debug(`Adding item to store ${name} with key ${actualKey}`);
            store.set(actualKey, value);
            
            return {
              onsuccess: null as ((event: Event) => void) | null,
              onerror: null as ((event: Event) => void) | null
            };
          },
          put: (value: any, key?: string) => {
            const actualKey = key || (value as any).id || Date.now().toString();
            logger.debug(`Putting item to store ${name} with key ${actualKey}`);
            store.set(actualKey, value);
            
            return {
              onsuccess: null as ((event: Event) => void) | null,
              onerror: null as ((event: Event) => void) | null
            };
          },
          delete: (key: string) => {
            logger.debug(`Deleting item from store ${name} with key ${key}`);
            store.delete(key);
            
            return {
              onsuccess: null as ((event: Event) => void) | null,
              onerror: null as ((event: Event) => void) | null
            };
          },
          clear: () => {
            logger.debug(`Clearing store ${name}`);
            store.clear();
            
            return {
              onsuccess: null as ((event: Event) => void) | null,
              onerror: null as ((event: Event) => void) | null
            };
          },
          get: (key: string) => {
            logger.debug(`Getting item from store ${name} with key ${key}`);
            const request = {
              result: store.get(key),
              onsuccess: null as ((event: Event) => void) | null,
              onerror: null as ((event: Event) => void) | null
            };
            
            setTimeout(() => {
              if (request.onsuccess) {
                request.onsuccess(new Event('success'));
              }
            }, 0);
            
            return request;
          },
          getAll: () => {
            logger.debug(`Getting all items from store ${name}`);
            const result = Array.from(store.values());
            const request = {
              result,
              onsuccess: null as ((event: Event) => void) | null,
              onerror: null as ((event: Event) => void) | null
            };
            
            setTimeout(() => {
              if (request.onsuccess) {
                request.onsuccess(new Event('success'));
              }
            }, 0);
            
            return request;
          }
        };
      },
      oncomplete: null as ((event: Event) => void) | null,
      onerror: null as ((event: Event) => void) | null,
      commit: () => {
        logger.debug(`Transaction committed for stores: ${storeNamesArray.join(', ')}`);
        if (transactionObj.oncomplete) {
          setTimeout(() => {
            if (transactionObj.oncomplete) {
              transactionObj.oncomplete(new Event('complete'));
            }
          }, 0);
        }
      }
    };
    
    return transactionObj;
  }
}

// In-memory database instances
const databases = new Map<string, InMemoryDB>();

// Mock IndexedDB API
export const mockIndexedDB = {
  open: (name: string, version: number) => {
    logger.info(`Opening database: ${name}, version: ${version}`);
    
    const request = {
      result: null as InMemoryDB | null,
      onupgradeneeded: null as ((event: any) => void) | null,
      onsuccess: null as ((event: any) => void) | null,
      onerror: null as ((event: any) => void) | null
    };
    
    setTimeout(() => {
      let db: InMemoryDB;
      const isNewDB = !databases.has(name);
      
      if (isNewDB) {
        db = new InMemoryDB(name, version);
        databases.set(name, db);
        
        if (request.onupgradeneeded) {
          const event = {
            target: { result: db },
            oldVersion: 0
          };
          request.onupgradeneeded(event);
        }
      } else {
        db = databases.get(name)!;
      }
      
      request.result = db;
      
      if (request.onsuccess) {
        const event = { target: { result: db } };
        request.onsuccess(event);
      }
    }, 0);
    
    return request;
  },
  deleteDatabase: (name: string) => {
    logger.info(`Deleting database: ${name}`);
    databases.delete(name);
    
    const request = {
      onsuccess: null as ((event: any) => void) | null,
      onerror: null as ((event: any) => void) | null
    };
    
    setTimeout(() => {
      if (request.onsuccess) {
        request.onsuccess(new Event('success'));
      }
    }, 0);
    
    return request;
  }
};

// Export the polyfill setup function
export function setupIndexedDBPolyfill() {
  if (typeof indexedDB === 'undefined') {
    logger.info('Setting up IndexedDB polyfill');
    
    // Apply the polyfill globally
    (globalThis as any).indexedDB = mockIndexedDB;
    logger.info('IndexedDB polyfill installed successfully');
    return true;
  }
  
  logger.info('IndexedDB is already available, no need for polyfill');
  return false;
}
