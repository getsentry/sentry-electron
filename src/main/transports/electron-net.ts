import type {
  BaseTransportOptions,
  Transport,
  TransportMakeRequestResponse,
  TransportRequest,
  TransportRequestExecutor,
} from '@sentry/core';
import { createTransport } from '@sentry/core';
import { app, net } from 'electron';
import type { Transform, Writable } from 'stream';
import { Readable } from 'stream';
import { URL } from 'url';
import * as zlib from 'zlib';

export interface ElectronNetTransportOptions extends BaseTransportOptions {
  /** Define custom headers */
  headers?: Record<string, string>;
}

// Node 22.15+ (Electron 37+) has zstd. Not in the `@types/node` version we build against yet.
const createZstdCompress = (zlib as { createZstdCompress?: () => Transform }).createZstdCompress;

// Self-hosted Relay before 24.10.0 answers zstd bodies with 415. Once that happens, send gzip
// for the rest of the process.
let zstdRejected = false;

/**
 * Gets a stream from a Buffer or string
 * We don't have Readable.from in earlier versions of node
 */
function streamFromBody(body: string | Uint8Array): Readable {
  return new Readable({
    read() {
      this.push(body);
      this.push(null);
    },
  });
}

function getRequestOptions(url: string): Electron.ClientRequestConstructorOptions {
  const { hostname, pathname, port, protocol, search } = new URL(url);

  return {
    method: 'POST',
    hostname,
    path: `${pathname}${search}`,
    port: parseInt(port, 10),
    protocol: protocol as 'http:' | 'https:',
    // Use a non-persistent in-memory session to avoid triggering a macOS keychain
    // prompt during Chromium's cookie-store initialization of the default session.
    partition: 'sentry-electron',
  };
}

/**
 * Creates a Transport that uses Electrons net module to send events to Sentry.
 */
export function makeElectronTransport(options: ElectronNetTransportOptions): Transport {
  return createTransport(options, createElectronNetRequestExecutor(options.url, options.headers || {}));
}

/**
 * Creates a RequestExecutor to be used with `createTransport`.
 */
export function createElectronNetRequestExecutor(
  url: string,
  baseHeaders: Record<string, string>,
): TransportRequestExecutor {
  baseHeaders['Content-Type'] = 'application/x-sentry-envelope';

  return function makeRequest(request: TransportRequest): Promise<TransportMakeRequestResponse> {
    return app.whenReady().then(async () => {
      if (createZstdCompress && !zstdRejected) {
        const response = await sendRequest(url, baseHeaders, request.body, 'zstd', createZstdCompress);
        if (response.statusCode !== 415) {
          return response;
        }
        zstdRejected = true;
      }
      return sendRequest(url, baseHeaders, request.body, 'gzip', zlib.createGzip);
    });
  };
}

/** Sends `body` compressed with `encoding`. */
function sendRequest(
  url: string,
  baseHeaders: Record<string, string>,
  body: string | Uint8Array,
  encoding: 'zstd' | 'gzip',
  createCompressor: () => Transform,
): Promise<TransportMakeRequestResponse> {
  return new Promise((resolve, reject) => {
    const bodyStream = streamFromBody(body).pipe(createCompressor());

    const headers = { ...baseHeaders, 'content-encoding': encoding };

    const req = net.request(getRequestOptions(url));

    for (const [header, value] of Object.entries(headers)) {
      req.setHeader(header, value);
    }

    req.on('response', (res) => {
      res.on('error', reject);

      res.on('data', () => {
        // Drain socket
      });

      res.on('end', () => {
        // Drain socket
      });

      // "Key-value pairs of header names and values. Header names are lower-cased."
      // https://nodejs.org/api/http.html#http_message_headers
      const retryAfterHeader = res.headers['retry-after'] ?? null;
      const rateLimitsHeader = res.headers['x-sentry-rate-limits'] ?? null;

      resolve({
        statusCode: res.statusCode,
        headers: {
          'retry-after': Array.isArray(retryAfterHeader) ? retryAfterHeader[0] || null : retryAfterHeader,
          'x-sentry-rate-limits': Array.isArray(rateLimitsHeader) ? rateLimitsHeader[0] || null : rateLimitsHeader,
        },
      });
    });

    req.on('error', reject);

    // The docs say that ClientRequest is Writable but the types don't match exactly
    bodyStream.pipe(req as unknown as Writable);
  });
}
