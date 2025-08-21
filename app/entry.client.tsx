import { RemixBrowser } from '@remix-run/react';
import { startTransition } from 'react';
import { hydrateRoot } from 'react-dom/client';
import { setupPolyfills } from './lib/polyfills';

// Initialize polyfills before application starts
const polyfillStatus = setupPolyfills();
if (polyfillStatus.indexedDBPolyfilled) {
  console.log('IndexedDB polyfill has been applied successfully');
}

startTransition(() => {
  hydrateRoot(document.getElementById('root')!, <RemixBrowser />);
});
