import { captureLogEvent } from '@sentry/core';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { createSentryElectronLogTransport } from '../../src/main/electron-log.js';

vi.mock('@sentry/core', () => ({ captureLogEvent: vi.fn() }));

describe('createSentryElectronLogTransport', () => {
  beforeEach(() => vi.clearAllMocks());

  it.each([
    ['error', 'error'],
    ['warn', 'warn'],
    ['info', 'info'],
    ['custom', 'info'],
    ['verbose', 'debug'],
    ['debug', 'debug'],
    ['silly', 'trace'],
  ] as const)('captures %s logs with severity %s', (level, expected) => {
    createSentryElectronLogTransport()({ level, data: ['Loaded %d files', 3], scope: 'indexer' });

    expect(captureLogEvent).toHaveBeenCalledWith({
      level: expected,
      message: 'Loaded 3 files',
      attributes: { 'sentry.origin': 'auto.log.electron-log', 'electron-log.scope': 'indexer' },
    });
  });

  it('formats non-string arguments without a scope', () => {
    createSentryElectronLogTransport()({ level: 'info', data: [{ count: 2 }, true] });

    expect(captureLogEvent).toHaveBeenCalledWith({
      level: 'info',
      message: '{ count: 2 } true',
      attributes: { 'sentry.origin': 'auto.log.electron-log' },
    });
  });

  it('preserves the error message and stack when logging an Error', () => {
    const error = new Error('sync failed');
    createSentryElectronLogTransport()({ level: 'error', data: [error] });

    expect(captureLogEvent).toHaveBeenCalledWith(expect.objectContaining({ message: error.stack }));
  });

  it('exposes the threshold used by electron-log to filter messages', () => {
    expect(createSentryElectronLogTransport().level).toBe('silly');
    expect(createSentryElectronLogTransport('warn').level).toBe('warn');
    expect(createSentryElectronLogTransport(false).level).toBe(false);
  });
});
