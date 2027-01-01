import * as browser from '@sentry/browser';
import * as renderer from '../esm/renderer/index.js';
import * as utility from '../esm/utility/index.js';

import * as node from '@sentry/node';

// We need to shim electron to avoid errors when importing the main process code into plain-old-node that doesn't have
// the electron module built-in.
import './electron-shim.mjs';

const main = await import('../esm/main/index.js');

const browserExports = Object.keys(browser);
const rendererExports = Object.keys(renderer);
const nodeExports = Object.keys(node);
const mainExports = Object.keys(main);
const utilityExports = Object.keys(utility);

const ignoredBrowser = [
  'SDK_VERSION',
  'WINDOW',
  'Integrations',
  'close',
  'flush',
  'defaultStackLineParsers',
  // These wont ever be used
  'geckoStackLineParser',
  'opera10StackLineParser',
  'opera11StackLineParser',
  'winjsStackLineParser',
  // If you use the browser transports, just use the browser SDK
  'makeBrowserOfflineTransport',
  'makeFetchTransport',
  'makeMultiplexedTransport',
  'lazyLoadIntegration',
  // deprecated
  'captureUserFeedback',
  // Electron sends via main process
  'diagnoseSdkConnectivity',
  // Electron captures this from the main process
  'cultureContextIntegration',
];

const ignoredNode = [
  'NODE_VERSION',
  'SDK_VERSION',
  'makeNodeTransport',
  'getSentryRelease',
  // There's no way to use this in the main process
  'preloadOpenTelemetry',
  // We don't include these by default in the Electron SDK
  'getDefaultIntegrationsWithoutPerformance',
  'initWithoutDefaultIntegrations',
  // We can't call these from Electron
  'vercelAIIntegration',
  'anrIntegration',
  'disableAnrDetectionForCallback',
  // Electron has it's own session handling
  'processSessionIntegration',
  '_INTERNAL_normalizeCollectionInterval',
  '_INTERNAL_wrapMiddlewareWithNamedSpan',
];

const ignoredUtility = [...ignoredNode];

const missingRenderer = browserExports.filter((key) => !rendererExports.includes(key) && !ignoredBrowser.includes(key));
const missingMain = nodeExports.filter((key) => !mainExports.includes(key) && !ignoredNode.includes(key));
const missingUtility = nodeExports.filter((key) => !utilityExports.includes(key) && !ignoredUtility.includes(key));

if (missingRenderer.length || missingMain.length || missingUtility.length) {
  if (missingRenderer.length) {
    console.error('Missing renderer exports:', missingRenderer);
  }

  if (missingMain.length) {
    console.error('Missing main exports:', missingMain);
  }

  if (missingUtility.length) {
    console.error('Missing utility exports:', missingUtility);
  }

  process.exit(1);
}
