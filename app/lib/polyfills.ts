import { setupIndexedDBPolyfill } from './persistence/indexeddb-polyfill';

// Check if indexedDB needs polyfilling and setup if needed
export function setupPolyfills() {
  const polyfillEnabled = setupIndexedDBPolyfill();
  
  return {
    indexedDBPolyfilled: polyfillEnabled
  };
}
